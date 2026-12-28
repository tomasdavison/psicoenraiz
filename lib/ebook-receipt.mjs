// Native multipart POST. FormSubmit's /ajax/ endpoint drops file uploads.
export const RECEIPT_ACTION = "https://formsubmit.co/lic.juliana.nl@gmail.com";
export const RECEIPT_NEXT = "https://www.psicoenraiz.com/ebook-mesa/gracias?enviado=1";
// FormSubmit's attachment cap is 10 MB. Stay under it.
export const RECEIPT_MAX_BYTES = 8 * 1024 * 1024;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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
