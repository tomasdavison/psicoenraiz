"use client";

import { useEffect, useRef, useState } from "react";
import { ebookCopy } from "@/lib/ebook-mesa.mjs";
import { RECEIPT_NEXT, sendReceipt } from "@/lib/ebook-receipt.mjs";

export default function EbookReceiptForm({ initialSent = false }) {
  const [sent, setSent] = useState(initialSent);
  const [state, setState] = useState("idle");
  const [error, setError] = useState("");
  const [fileName, setFileName] = useState("");
  const statusRef = useRef(null);

  useEffect(() => {
    if (sent) statusRef.current?.focus();
  }, [sent]);

  async function submit(event) {
    event.preventDefault();
    if (state === "sending") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    setError("");
    setState("sending");
    try {
      await sendReceipt({
        name: data.get("name"),
        email: data.get("email"),
        website: data.get("website"),
        file: data.get("attachment"),
      });
      setSent(true);
    } catch (failure) {
      setState("error");
      setError(failure.message);
    }
  }

  if (sent) {
    return (
      <div className="ebook-thanks-status" role="status" tabIndex={-1} ref={statusRef}>
        <h1>{ebookCopy.confirmation}</h1>
        <p className="ebook-back"><a href="/ebook-mesa">Volver al cuaderno</a></p>
      </div>
    );
  }

  return (
    <>
      <h1>{ebookCopy.thanks}</h1>
      <form className="contact-form ebook-receipt-form" action="https://formsubmit.co/lic.juliana.nl@gmail.com" method="POST" encType="multipart/form-data" onSubmit={submit} aria-label="Comprobante de pago" aria-busy={state === "sending"}>
        <input type="hidden" name="_next" value={RECEIPT_NEXT} />
        <input type="hidden" name="_captcha" value="false" />
        <input type="hidden" name="_template" value="table" />
        <input type="hidden" name="_subject" value="Compra ebook La mesa de las fiestas" />
        <input type="hidden" name="Cuaderno" value="La mesa de las fiestas" />
        <p className="contact-required">Los campos con * son obligatorios.</p>
        <fieldset disabled={state === "sending"}>
          <div className="contact-fields">
            <div className="contact-field contact-wide">
              <label htmlFor="receipt-name">Nombre *</label>
              <input id="receipt-name" name="name" autoComplete="name" maxLength={100} required />
            </div>
            <div className="contact-field contact-wide">
              <label htmlFor="receipt-email">Mail donde querés recibir el PDF *</label>
              <input id="receipt-email" name="email" type="email" autoComplete="email" maxLength={254} required />
            </div>
            <div className="contact-field contact-wide">
              <label htmlFor="receipt-file">Comprobante de pago *</label>
              <label className="ebook-file" htmlFor="receipt-file">
                <span>Adjuntar imagen o PDF</span>
                <span>{fileName || "Ningún archivo elegido"}</span>
              </label>
              <input id="receipt-file" className="ebook-file-input" name="attachment" type="file" accept="image/*,.pdf,application/pdf" required onChange={(event) => setFileName(event.target.files?.[0]?.name || "")} />
              <p className="contact-help">Una imagen o un PDF.</p>
            </div>
            <div className="contact-honey" aria-hidden="true">
              <label htmlFor="receipt-website">Sitio web</label>
              <input id="receipt-website" name="website" tabIndex={-1} autoComplete="off" />
            </div>
          </div>
          <details className="contact-privacy">
            <summary>Cómo se envían tus datos</summary>
            <p>El formulario usa FormSubmit para mandarme tu nombre, tu mail y el comprobante. No hace falta que escribas nada más. Podés pedir que borre ese correo escribiendo a <a href="mailto:lic.juliana.nl@gmail.com">lic.juliana.nl@gmail.com</a>.</p>
          </details>
          <button className="contact-submit" type="submit" disabled={state === "sending"}>
            {state === "sending" ? "Enviando…" : "Enviar comprobante"}
            <span aria-hidden="true">→</span>
          </button>
        </fieldset>
        {error && <p className="contact-error" role="alert">{error} <a href="mailto:lic.juliana.nl@gmail.com">Escribirme por email</a></p>}
      </form>
      <p className="ebook-back"><a href="/ebook-mesa">Volver al cuaderno</a></p>
    </>
  );
}
