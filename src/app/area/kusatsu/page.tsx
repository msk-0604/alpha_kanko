import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServicePageView } from "@/components/seo/ServicePageView";
import { getAreaBySlug } from "@/data/areas";

const page = getAreaBySlug("area/kusatsu");

export const metadata: Metadata = {
  title: "草津市の水道屋｜水道工事・水漏れ修理・排水つまり｜株式会社アルファ管工",
  description: page?.description,
  alternates: { canonical: "/area/kusatsu" },
  openGraph: {
    title: "草津市の水道工事・水道修理｜株式会社アルファ管工",
    description: page?.description,
    url: "/area/kusatsu",
    images: [{ url: "/ogp.png", width: 1200, height: 630 }],
  },
};

export default function Page() {
  if (!page) notFound();
  return <ServicePageView page={page} parent={{ label: "対応エリア" }} />;
}
