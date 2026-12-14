import EbookGraciasPage from "@/components/EbookGraciasPage";

export const metadata = {
  title: "Enviar el comprobante · La mesa de las fiestas | Psico en Raíz",
  robots: { index: false, follow: false },
};

export default function EbookGracias({ searchParams }) {
  return <EbookGraciasPage initialSent={searchParams?.enviado === "1"} />;
}
