import EbookMesaPage from "@/components/EbookMesaPage";
import { ebookMeta, openGraph } from "@/lib/seo.mjs";

export const metadata = {
  title: ebookMeta.title,
  description: ebookMeta.description,
  alternates: { canonical: ebookMeta.canonical },
  openGraph: openGraph(ebookMeta),
};

export default function EbookMesa() {
  return <EbookMesaPage />;
}
