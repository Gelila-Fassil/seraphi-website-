import type { Metadata } from "next";
import { ServicesPage } from "@/components/ServicesPage";

export const metadata: Metadata = {
  title: "My Services",
  description:
    "Financial systems, partnership governance, risk management, policy, compliance, and donor stewardship.",
};

export default function Page() {
  return (
    <main className="pt-20">
      <ServicesPage />
    </main>
  );
}
