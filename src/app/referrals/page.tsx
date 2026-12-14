import type { Metadata } from "next";
import { Networks } from "@/components/Closing";

export const metadata: Metadata = {
  title: "Referrals & Networks",
  description:
    "Partners, memberships, and professional referrals for Seraphia Kitema.",
};

export default function ReferralsPage() {
  return (
    <main className="pt-20">
      <Networks />
    </main>
  );
}
