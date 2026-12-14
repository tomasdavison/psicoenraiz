import { CONTACT_ENDPOINT, UNCONFIRMED_DELIVERY } from "./send-contact.mjs";

export const RECEIPT_ENDPOINT = CONTACT_ENDPOINT;
export const RECEIPT_NEXT = "https://www.psicoenraiz.com/ebook-mesa/gracias?enviado=1";
export const RECEIPT_MAX_BYTES = 8 * 1024 * 1024;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function receiptSubject(name) {
  return `Compra ebook La mesa de las fiestas — ${name}`;
}

function isReceiptFile(file) {
  if (!file || typeof file.size !== "number" || typeof file.arrayBuffer !== "function") return false;
  const type = String(file.type || "").toLowerCase();
  const name = String(file.name || "").toLowerCase();
  if (type.startsWith("image/")) return true;
  if (type === "application/pdf" || type === "application/x-pdf") return true;
  if (name.endsWith(".pdf") && (type === "" || type === "application/octet-stream")) return true;
  return false;
}

export function validateReceipt(input) {
  if (!input || typeof input !== "object") return { error: "Revisá los datos antes de enviar." };
  const name = String(input.name || "").trim();
  const email = String(input.email || "").trim();
  const website = String(input.website || "").trim();
  if (website) return { error: "No pudimos enviar el comprobante. Escribime por email." };
  if (/[\r\n]/.test(name) || /[\r\n]/.test(email)) return { error: "Revisá los datos antes de enviar." };
  if (!name || name.length > 100) return { error: "Completá tu nombre y el mail donde querés recibir el PDF." };
  if (!email || email.length > 254 || !EMAIL.test(email)) return { error: "Ingresá un mail válido para que pueda enviarte el PDF." };
  const file = input.file;
  if (!isReceiptFile(file) || file.size <= 0) return { error: "Adjuntá el comprobante de pago: una imagen o un PDF." };
  if (file.size > RECEIPT_MAX_BYTES) return { error: "El archivo es muy pesado. Probá con una imagen o un PDF de hasta 8 MB." };
  return { data: { name, email, file } };
}

export function receiptFormData({ name, email, file }) {
  const body = new FormData();
  body.set("name", name);
  body.set("email", email);
  body.set("_replyto", email);
  body.set("_subject", receiptSubject(name));
  body.set("_template", "table");
  body.set("_captcha", "false");
  body.set("_next", RECEIPT_NEXT);
  body.set("_url", "https://www.psicoenraiz.com/ebook-mesa/gracias");
  body.set("Cuaderno", "La mesa de las fiestas");
  body.set("attachment", file, file.name || "comprobante");
  return body;
}

export async function sendReceipt(input, { fetcher = globalThis.fetch, timeoutMs = 30000 } = {}) {
  const result = validateReceipt(input);
  if (result.error) throw new Error(result.error);

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const delivery = await fetcher(RECEIPT_ENDPOINT, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: receiptFormData(result.data),
      signal: controller.signal,
      credentials: "omit",
      referrerPolicy: "strict-origin-when-cross-origin",
    });
    let payload;
    try {
      payload = await delivery.json();
    } catch {
      throw new Error(UNCONFIRMED_DELIVERY);
    }
    if (/activat|confirm.*email/i.test(payload?.message || "")) {
      throw new Error("El formulario está pendiente de habilitación. Tus datos siguen acá; por ahora, podés escribirme por email.");
    }
    if (!delivery.ok || ![true, "true"].includes(payload?.success)) {
      throw new Error(UNCONFIRMED_DELIVERY);
    }
  } catch (failure) {
    if (failure?.message === UNCONFIRMED_DELIVERY || failure?.message?.startsWith("El formulario está pendiente")) throw failure;
    throw new Error(UNCONFIRMED_DELIVERY);
  } finally {
    clearTimeout(timer);
  }
}
