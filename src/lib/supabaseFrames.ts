import { createClient } from "@supabase/supabase-js";
import { cacheLife } from "next/cache";

export const SUPABASE_PROJECT_REF = "rzjwylvwyiexzbhmojsi";
export const SUPABASE_BUCKET = "seraphi";

const DEFAULT_SUPABASE_URL = `https://${SUPABASE_PROJECT_REF}.supabase.co`;
const DEFAULT_SUPABASE_PUBLISHABLE_KEY =
  "sb_publishable_KSVn49OKKu6bKkXOqT203g_ttSj7t7V";

const DEFAULT_FIRST_FRAME = 0;
const DEFAULT_LAST_FRAME = 69;
const MAX_PROBE_FRAME = 400;
const FRAME_PATTERN = /^frame_(\d+)(?:_delay-[^.]+\.webp|\.webp)$/i;
const SIMPLE_FRAME_PATTERN = /^frame_(\d+)\.webp$/i;

export const HERO_FRAME_DIMENSIONS = {
  width: 800,
  height: 450,
} as const;

export function getSupabaseConfig() {
  const url =
    process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() || DEFAULT_SUPABASE_URL;
  const key =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim() ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() ||
    DEFAULT_SUPABASE_PUBLISHABLE_KEY;

  let hostname = "";
  try {
    hostname = new URL(url).hostname;
  } catch {
    throw new Error(`Invalid NEXT_PUBLIC_SUPABASE_URL configured: "${url}"`);
  }

  const configuredRef = hostname.split(".")[0];
  if (configuredRef !== SUPABASE_PROJECT_REF) {
    throw new Error(
      `Supabase project mismatch: configured ref "${configuredRef}" does not match expected "${SUPABASE_PROJECT_REF}".`
    );
  }

  return { url, key };
}

export function extractFrameNumber(filename: string): number | null {
  const match = FRAME_PATTERN.exec(filename);
  if (!match) return null;
  const parsed = Number.parseInt(match[1], 10);
  return Number.isFinite(parsed) ? parsed : null;
}

function createSupabasePublicClient() {
  const { url, key } = getSupabaseConfig();
  return createClient(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
    global: {
      fetch: (input, init) =>
        fetch(input, {
          ...init,
          signal: init?.signal ?? AbortSignal.timeout(2000),
        }),
    },
  });
}

interface ProbeInfo {
  ok: boolean;
  lastModifiedMs: number;
  versionToken?: string;
}

async function probePublicObject(
  publicUrl: string,
  timeoutMs = 2000
): Promise<ProbeInfo> {
  try {
    const res = await fetch(publicUrl, {
      method: "HEAD",
      cache: "no-store",
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (!res.ok) return { ok: false, lastModifiedMs: 0 };

    const etag = res.headers.get("etag")?.replace(/["']/g, "");
    const lastModified = res.headers.get("last-modified");
    const lastModifiedMs = lastModified ? Date.parse(lastModified) || 0 : 0;
    const raw = etag || lastModified;

    return {
      ok: true,
      lastModifiedMs,
      versionToken: raw ? raw.replace(/[^a-zA-Z0-9_-]/g, "") : undefined,
    };
  } catch {
    return { ok: false, lastModifiedMs: 0 };
  }
}

async function detectFrameSequence(
  supabase: ReturnType<typeof createSupabasePublicClient>
): Promise<{
  formatName: (index: number) => string;
  firstFrame: number;
  lastFrame: number;
  versionToken?: string;
}> {
  const simpleFormat = (index: number) =>
    `frame_${String(index).padStart(3, "0")}.webp`;
  const delayFormat = (index: number) =>
    `frame_${String(index).padStart(3, "0")}_delay-0.033s.webp`;

  const urlFor = (name: string) =>
    supabase.storage.from(SUPABASE_BUCKET).getPublicUrl(name).data.publicUrl;

  const [simpleProbe, lastKnownProbe, pastKnownProbe, delayProbe] =
    await Promise.all([
      probePublicObject(urlFor(simpleFormat(0))),
      probePublicObject(urlFor(simpleFormat(DEFAULT_LAST_FRAME))),
      probePublicObject(urlFor(simpleFormat(DEFAULT_LAST_FRAME + 1))),
      probePublicObject(urlFor(delayFormat(0))),
    ]);

  // Fast path: verified `frame_000.webp`..`frame_069.webp` sequence in one roundtrip
  if (simpleProbe.ok && lastKnownProbe.ok && !pastKnownProbe.ok) {
    return {
      formatName: simpleFormat,
      firstFrame: DEFAULT_FIRST_FRAME,
      lastFrame: DEFAULT_LAST_FRAME,
      versionToken: simpleProbe.versionToken,
    };
  }

  const useSimple =
    simpleProbe.ok &&
    (!delayProbe.ok || simpleProbe.lastModifiedMs >= delayProbe.lastModifiedMs);

  const formatName = useSimple ? simpleFormat : delayFormat;
  const baseVersion = useSimple ? simpleProbe.versionToken : delayProbe.versionToken;

  if (!simpleProbe.ok && !delayProbe.ok) {
    return {
      formatName: simpleFormat,
      firstFrame: DEFAULT_FIRST_FRAME,
      lastFrame: DEFAULT_LAST_FRAME,
    };
  }

  // Only binary search when frame count changed from the verified 70-frame range
  let lo = useSimple && pastKnownProbe.ok ? DEFAULT_LAST_FRAME + 1 : 0;
  let hi = MAX_PROBE_FRAME;
  while (lo < hi) {
    const mid = Math.floor((lo + hi + 1) / 2);
    const probe = await probePublicObject(urlFor(formatName(mid)), 1500);
    if (probe.ok) {
      lo = mid;
    } else {
      hi = mid - 1;
    }
  }

  return {
    formatName,
    firstFrame: DEFAULT_FIRST_FRAME,
    lastFrame: lo > 0 ? lo : DEFAULT_LAST_FRAME,
    versionToken: baseVersion,
  };
}

/**
 * Lists and numerically sorts all hero animation frames from the public `seraphi` bucket.
 * Supports both `frame_XXX.webp` (current sequence) and `frame_XXX_delay-0.033s.webp`,
 * appending a live version token so updated Supabase assets bypass stale caches.
 */
export async function getHeroFrames(): Promise<string[]> {
  "use cache";
  cacheLife("minutes");

  const supabase = createSupabasePublicClient();
  const limit = 100;
  let offset = 0;
  const filenames: string[] = [];
  const versionMap = new Map<string, string>();

  try {
    while (true) {
      const { data, error } = await supabase.storage
        .from(SUPABASE_BUCKET)
        .list("", {
          limit,
          offset,
          sortBy: { column: "name", order: "asc" },
        });

      if (error || !data || data.length === 0) {
        break;
      }

      for (const entry of data) {
        if (entry.id !== null && extractFrameNumber(entry.name) !== null) {
          filenames.push(entry.name);
          const version = entry.updated_at || entry.id;
          if (version) {
            versionMap.set(entry.name, version.replace(/[^a-zA-Z0-9_-]/g, ""));
          }
        }
      }

      if (data.length < limit) {
        break;
      }
      offset += limit;
    }
  } catch {
    // Gracefully fall back to HEAD probing below when RLS blocks object listing.
  }

  if (filenames.length > 0) {
    const simpleFiles = filenames.filter((name) => SIMPLE_FRAME_PATTERN.test(name));
    const activeFiles = simpleFiles.length > 0 ? simpleFiles : filenames;

    const uniqueSorted = Array.from(new Set(activeFiles)).sort((a, b) => {
      const na = extractFrameNumber(a) ?? Number.MAX_SAFE_INTEGER;
      const nb = extractFrameNumber(b) ?? Number.MAX_SAFE_INTEGER;
      return na - nb;
    });

    return uniqueSorted.map((name) => {
      const base = supabase.storage.from(SUPABASE_BUCKET).getPublicUrl(name)
        .data.publicUrl;
      const version = versionMap.get(name);
      return version ? `${base}?v=${encodeURIComponent(version)}` : base;
    });
  }

  const detected = await detectFrameSequence(supabase);
  const suffix = detected.versionToken
    ? `?v=${encodeURIComponent(detected.versionToken)}`
    : "";

  const urls: string[] = [];
  for (let index = detected.firstFrame; index <= detected.lastFrame; index++) {
    const filename = detected.formatName(index);
    const { data } = supabase.storage
      .from(SUPABASE_BUCKET)
      .getPublicUrl(filename);
    urls.push(`${data.publicUrl}${suffix}`);
  }
  return urls;
}
