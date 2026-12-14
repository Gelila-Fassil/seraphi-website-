import { createClient } from "@supabase/supabase-js";
import { cacheLife } from "next/cache";

export const SUPABASE_PROJECT_REF = "rzjwylvwyiexzbhmojsi";
export const SUPABASE_BUCKET = "seraphi";

const DEFAULT_SUPABASE_URL = `https://${SUPABASE_PROJECT_REF}.supabase.co`;
const DEFAULT_SUPABASE_PUBLISHABLE_KEY =
  "sb_publishable_KSVn49OKKu6bKkXOqT203g_ttSj7t7V";

const VERIFIED_FIRST_FRAME = 0;
const VERIFIED_LAST_FRAME = 211;
const FRAME_PATTERN = /^frame_(\d+).*\.webp$/i;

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
  });
}

function buildVerifiedManifestUrls(
  supabase: ReturnType<typeof createSupabasePublicClient>
): string[] {
  const urls: string[] = [];
  for (let index = VERIFIED_FIRST_FRAME; index <= VERIFIED_LAST_FRAME; index++) {
    const padded = String(index).padStart(3, "0");
    const filename = `frame_${padded}_delay-0.033s.webp`;
    const { data } = supabase.storage
      .from(SUPABASE_BUCKET)
      .getPublicUrl(filename);
    urls.push(data.publicUrl);
  }
  return urls;
}

/**
 * Lists and numerically sorts all hero animation frames from the public `seraphi` bucket.
 * Falls back to the verified 212-frame manifest (`frame_000`–`frame_211`) when bucket
 * object listing is restricted by Storage RLS (`SELECT` on `storage.objects`).
 */
export async function getHeroFrames(): Promise<string[]> {
  "use cache";
  cacheLife("hours");

  const supabase = createSupabasePublicClient();
  const limit = 100;
  let offset = 0;
  const filenames: string[] = [];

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
        }
      }

      if (data.length < limit) {
        break;
      }
      offset += limit;
    }
  } catch {
    // Gracefully fall back to the verified public object sequence below.
  }

  if (filenames.length > 0) {
    const uniqueSorted = Array.from(new Set(filenames)).sort((a, b) => {
      const na = extractFrameNumber(a) ?? Number.MAX_SAFE_INTEGER;
      const nb = extractFrameNumber(b) ?? Number.MAX_SAFE_INTEGER;
      return na - nb;
    });

    return uniqueSorted.map(
      (name) =>
        supabase.storage.from(SUPABASE_BUCKET).getPublicUrl(name).data.publicUrl
    );
  }

  return buildVerifiedManifestUrls(supabase);
}
