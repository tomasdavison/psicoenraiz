import JsonLd from "@/components/JsonLd";
import PsicoEnraiz from "@/components/PsicoEnraiz";
import { homeJsonLd, homeMeta, openGraph } from "@/lib/seo.mjs";

export const metadata = {
  title: homeMeta.title,
  description: homeMeta.description,
  openGraph: openGraph({ ...homeMeta, includeUrl: false }),
};

export default function Home() {
  return (
    <>
      <link rel="canonical" href="https://www.psicoenraiz.com/" />
      <meta property="og:url" content="https://www.psicoenraiz.com/" />
      <JsonLd data={homeJsonLd()} />
      <PsicoEnraiz />
    </>
  );
}
