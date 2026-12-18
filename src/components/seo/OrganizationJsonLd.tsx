export function OrganizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Plumber",
    "@id": "https://alphakanko.jp/#organization",
    name: "株式会社アルファ管工",
    alternateName: ["アルファ管工", "Alpha Kanko"],
    url: "https://alphakanko.jp",
    telephone: "077-579-3507",
    email: "honsha@alpha-kanko.co.jp",
    image: "https://alphakanko.jp/ogp.png",
    address: {
      "@type": "PostalAddress",
      streetAddress: "坂本6丁目8-8",
      addressLocality: "大津市",
      addressRegion: "滋賀県",
      postalCode: "520-0113",
      addressCountry: "JP",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 35.0697,
      longitude: 135.8706,
    },
    areaServed: [
      "滋賀県",
      "大津市",
      "草津市",
      "守山市",
      "栗東市",
      "京都府南部",
      "大阪府北部",
    ],
    description:
      "滋賀県大津市坂本の水道工事店。水漏れ修理・排水つまり・管工事・給排水衛生設備工事・配管工事・漏水調査・水廻りリフォームに対応。大津市指定給水装置工事事業者・指定排水設備工事事業者（第192号）、大津市ガス指定工事店、草津市指定給水装置工事事業者・指定排水設備工事事業者。",
    knowsAbout: [
      "水道工事",
      "水道修理",
      "水漏れ修理",
      "排水つまり",
      "管工事",
      "配管工事",
      "給排水設備工事",
      "排水設備工事",
      "漏水調査",
      "水廻りリフォーム",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
