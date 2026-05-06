import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono, Spectral } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { LangProvider } from "@/i18n/LangProvider";

const display = Space_Grotesk({ variable: "--font-display", subsets: ["latin"], weight: ["300","400","500","600","700"] });
const mono = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin"], weight: ["400","500"] });
const serif = Spectral({ variable: "--font-serif", subsets: ["latin"], weight: ["400","500"], style: ["normal","italic"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://strategy-os.psyverse.fun"),
  title: "Strategy OS | 战略操作系统",
  description: "A system for competitive thinking, game theory, and long-horizon planning. Game theory, strategic positioning, moat analysis, horizon scanning, and move sequencing. 博弈论、战略定位、护城河分析、时间跨度规划与行动排序的交互系统。",
  keywords: ["strategy","game theory","competitive advantage","moat","positioning","strategic planning","战略","博弈论","竞争优势","护城河"],
  authors: [{ name: "Gewenbo", url: "https://psyverse.fun" }],
  alternates: { canonical: "/", languages: { en: "/", "zh-CN": "/", "x-default": "/" } },
  openGraph: {
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Strategy OS · 战略操作系统" }], title: "Strategy OS", description: "Competitive thinking, game theory, and long-horizon planning.", url: "https://strategy-os.psyverse.fun/", siteName: "Psyverse", type: "website" },
  twitter: {
    images: ["/twitter-image.png"], card: "summary_large_image", title: "Strategy OS", description: "A system for competitive thinking." },
  robots: { index: true, follow: true },
  other: { "theme-color": "#0a0c0e" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${mono.variable} ${serif.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Script src="https://analytics-dashboard-two-blue.vercel.app/tracker.js" strategy="afterInteractive" />
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
