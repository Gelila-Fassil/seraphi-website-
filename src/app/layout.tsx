import type { Metadata } from "next";
import { Montserrat, Noto_Serif_Display } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["300", "400", "500", "600"],
});

const notoSerifDisplay = Noto_Serif_Display({
  subsets: ["latin"],
  variable: "--font-noto-serif-display",
  style: ["normal", "italic"],
  axes: ["wdth"],
});

export const metadata: Metadata = {
  title: {
    default: "Seraphia Kitema — Sustainable impactful systems",
    template: "%s — Seraphia Kitema",
  },
  description:
    "Financial leadership, governance, risk, compliance, and partnership systems for organisations navigating complexity. Seraphia Kitema.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${notoSerifDisplay.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-canvas text-charcoal">
        <SiteHeader />
        <div className="flex-1">{children}</div>
        <SiteFooter />
      </body>
    </html>
  );
}
