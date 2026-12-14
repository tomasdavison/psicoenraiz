import EbookMesaPage from "@/components/EbookMesaPage";
import { isLaunchPrice } from "@/lib/ebook-mesa.mjs";
import { ebookCoverImage, ebookMeta, openGraph } from "@/lib/seo.mjs";

// The launch price also flips in the browser, so a cached page corrects itself
// after 23/12 23:59 (hora de Argentina) without waiting for the next rebuild.
export const revalidate = 3600;

export const metadata = {
  title: ebookMeta.title,
  description: ebookMeta.description,
  alternates: { canonical: ebookMeta.canonical },
  openGraph: openGraph({ ...ebookMeta, image: ebookCoverImage }),
};

export default function EbookMesa() {
  return <EbookMesaPage initialLaunch={isLaunchPrice(new Date())} />;
}
