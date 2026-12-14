import type { Metadata } from "next";
import { Collaborate } from "@/components/Closing";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Connect with Seraphia Kitema to strengthen financial systems, governance, risk, and compliance.",
};

export default function ContactPage() {
  return (
    <main className="pt-20">
      <Collaborate />
    </main>
  );
}
