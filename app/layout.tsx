import type { Metadata } from "next";
import { Noto_Sans_JP, Noto_Serif_JP } from "next/font/google";
import { siteUrl } from "@/lib/site-url";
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

const siteTitle = "大阪・関目高殿の増毛エクステ｜分け目・つむじのボリューム相談｜smily";
const siteDescription =
  "大阪市旭区、関目高殿駅徒歩1分の増毛エクステ専門サロンsmily。分け目・つむじ・前髪の気になる部分に必要な本数をご提案。初回400本8,000円から。完全予約制、1席のプライベート空間。";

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
      <body className="font-sans">{children}</body>
    </html>
  );
}
