import type { Metadata } from "next";
import { Oswald, Hanken_Grotesk } from "next/font/google";
import "./globals.css";

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const hankenGrotesk = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Smart GTA Painting Inc | Professional Painters in Brampton & GTA",
  description:
    "Smart GTA Painting Inc — Brampton, ON. Professional interior and exterior painting for condos, homes, and commercial spaces across the GTA. Led by Sharan. 4.7 stars across 43 Google reviews. Available 7am–10pm daily.",
  openGraph: {
    title: "Smart GTA Painting Inc | Brampton & GTA Painters",
    description:
      "Punctual, professional, and quality-driven. Serving Brampton, Mississauga, Toronto and the wider GTA for all residential and commercial painting needs.",
    url: "https://smart-gta-painting-inc.vercel.app",
    siteName: "Smart GTA Painting Inc",
    locale: "en_CA",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${oswald.variable} ${hankenGrotesk.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
