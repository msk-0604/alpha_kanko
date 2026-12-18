import type { Metadata } from "next";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { OrganizationJsonLd } from "@/components/seo/OrganizationJsonLd";
import { RecruitFloatingButton } from "@/components/ui/RecruitFloatingButton";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://alphakanko.jp"),
  title: "大津市の水道屋｜水道工事・水漏れ修理・配管工事｜株式会社アルファ管工",
  description:
    "大津市坂本の水道工事店、株式会社アルファ管工。水漏れ修理・排水のつまり・水道工事・配管工事・給排水設備工事・トイレやキッチンの水廻りリフォーム・漏水調査に対応。大津市・草津市の指定給水装置工事事業者・指定排水設備工事事業者です。",
  keywords: [
    "大津市 水道屋",
    "大津市 水道工事",
    "大津市 水道修理",
    "大津市 水漏れ修理",
    "草津市 水道屋",
    "草津市 水道工事",
    "管工事 滋賀",
    "滋賀 配管工事",
    "滋賀 給排水設備",
    "大津市 管工事",
    "大津市 配管工事",
    "大津市 水道工事",
    "滋賀 水廻りリフォーム",
    "滋賀県 漏水調査",
    "大津市 漏水調査",
    "水素式漏水調査",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "ja_JP",
    url: "/",
    siteName: "株式会社アルファ管工",
    title: "大津市の水道屋｜水道工事・水漏れ修理・配管工事｜株式会社アルファ管工",
    description:
      "大津市坂本の水道工事店。水漏れ修理・排水のつまり・水道工事・配管工事・水廻りリフォーム・漏水調査に対応。大津市・草津市の指定工事店です。",
    images: [{ url: "/ogp.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "大津市の水道屋｜水道工事・水漏れ修理・配管工事｜株式会社アルファ管工",
    description:
      "大津市坂本の水道工事店。水漏れ修理・排水のつまり・水道工事・配管工事・水廻りリフォーム・漏水調査に対応。",
    images: ["/ogp.png"],
  },
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <OrganizationJsonLd />
        <GoogleAnalytics />
        {children}
        <RecruitFloatingButton />
      </body>
    </html>
  );
}
