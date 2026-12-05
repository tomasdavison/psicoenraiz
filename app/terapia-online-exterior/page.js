import ExteriorPage from "@/components/ExteriorPage";
import JsonLd from "@/components/JsonLd";
import { exteriorJsonLd, exteriorMeta, openGraph } from "@/lib/seo.mjs";

export const metadata = {
  title: exteriorMeta.title,
  description: exteriorMeta.description,
  alternates: { canonical: exteriorMeta.canonical },
  openGraph: openGraph(exteriorMeta),
};

export default function TerapiaOnlineExterior() {
  return (
    <>
      <JsonLd data={exteriorJsonLd()} />
      <ExteriorPage />
    </>
  );
}
