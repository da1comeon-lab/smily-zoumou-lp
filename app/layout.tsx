import type { Metadata } from "next";
import { Noto_Sans_JP, Noto_Serif_JP } from "next/font/google";
import { siteUrl } from "@/lib/site-url";
import { StickyCTA } from "@/components/StickyCTA";
import { SiteHeader } from "@/components/SiteHeader";
import { Analytics } from "@/components/Analytics";
import "./globals.css";

const notoSans = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-sans",
  display: "swap"
});

const notoSerif = Noto_Serif_JP({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-serif",
  display: "swap"
});

const siteTitle = "増毛エクステ 大阪｜分け目・つむじのボリューム相談は関目高殿のsmily";
const siteDescription =
  "大阪で増毛をお探しの方へ。大阪市旭区・関目高殿駅徒歩1分の増毛エクステ専門サロンsmily。分け目・つむじ・前髪に、今ある髪を活かす増毛エクステ。初回400本8,000円、800本13,000円。高額な契約・回数券なしの完全都度払い、完全個室・マンツーマン施術。";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  alternates: {
    canonical: "/"
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: siteUrl,
    siteName: "増毛エクステサロンsmily",
    type: "website",
    locale: "ja_JP",
    images: [
      {
        url: "/smily-main-hero-v2.png",
        width: 1536,
        height: 1024,
        alt: "大阪の増毛エクステ専門店smily"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true
    }
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className={`${notoSans.variable} ${notoSerif.variable}`}>
      <body className="font-sans"><SiteHeader />{children}<StickyCTA /><Analytics /></body>
    </html>
  );
}
