import type { Metadata } from "next";
import { About } from "@/components/About";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Seraphia Kitema — clarity, perspective, purpose, and paying it forward through resilient organisational systems.",
};

export default function AboutPage() {
  return (
    <main className="pt-20">
      <About />
    </main>
  );
}
