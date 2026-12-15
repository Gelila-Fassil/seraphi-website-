import type { Metadata } from "next";
import { Gallery } from "@/components/Gallery";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Work-life moments from Seraphia Kitema's professional travel and field engagements.",
};

export default function GalleryPage() {
  return (
    <main className="pt-20">
      <Gallery />
    </main>
  );
}
