"use client";

import EbookFrame from "./EbookFrame";
import EbookReceiptForm from "./EbookReceiptForm";

export default function EbookGraciasPage({ initialSent = false }) {
  return (
    <EbookFrame>
      <div className="ebook-thanks">
        <p className="ebook-author"><span aria-hidden="true" />La mesa de las fiestas</p>
        <EbookReceiptForm initialSent={initialSent} />
      </div>
    </EbookFrame>
  );
}
