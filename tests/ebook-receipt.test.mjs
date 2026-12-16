import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { RECEIPT_ACTION, RECEIPT_MAX_BYTES, RECEIPT_NEXT, validateReceipt } from "../lib/ebook-receipt.mjs";

function file(name, type, bytes = 32) {
  return new File([new Uint8Array(bytes)], name, { type });
}

const valid = {
  name: "Ana Pérez",
  email: "ana@example.com",
  file: file("comprobante.pdf", "application/pdf"),
};

const formSource = readFileSync(new URL("../components/EbookReceiptForm.js", import.meta.url), "utf8");

test("the receipt form posts the file as a normal multipart form", () => {
  assert.equal(RECEIPT_ACTION, "https://formsubmit.co/lic.juliana.nl@gmail.com");
  assert.equal(RECEIPT_NEXT, "https://www.psicoenraiz.com/ebook-mesa/gracias?enviado=1");
  assert.match(formSource, /action=\{RECEIPT_ACTION\}/);
  assert.match(formSource, /method="POST"/);
  assert.match(formSource, /encType="multipart\/form-data"/);
  assert.match(formSource, /name="attachment"/);
  assert.match(formSource, /type="file"/);
  assert.match(formSource, /accept="image\/\*,\.pdf,application\/pdf"/);
  assert.match(formSource, /name="_next" value=\{RECEIPT_NEXT\}/);
  assert.match(formSource, /name="_subject"/);
  assert.match(formSource, /name="_captcha"/);
  assert.match(formSource, /name="_template"/);
  assert.match(formSource, /name="Cuaderno"/);
  assert.match(formSource, /name="website"/);
  assert.match(formSource, /validateReceipt/);
  assert.match(formSource, /ebookCopy\.confirmation/);
  assert.doesNotMatch(formSource, /sendReceipt|formsubmit\.co\/ajax|fetch\(/);
});

test("an image or pdf is accepted; a honeypot, a text file or a huge file is not", () => {
  assert.equal(validateReceipt(valid).data.file.name, "comprobante.pdf");
  assert.ok(validateReceipt({ ...valid, file: file("pago.jpg", "image/jpeg") }).data);
  assert.ok(validateReceipt({ ...valid, file: file("pago.pdf", "application/octet-stream") }).data);
  assert.equal(validateReceipt({ ...valid, file: file("justo.pdf", "application/pdf", RECEIPT_MAX_BYTES) }).data.file.size, RECEIPT_MAX_BYTES);

  const huge = validateReceipt({ ...valid, file: file("grande.pdf", "application/pdf", RECEIPT_MAX_BYTES + 1) });
  assert.match(huge.error, /El archivo es muy pesado/);
  assert.match(huge.error, /8 MB/);

  for (const change of [
    { website: "https://spam.example" },
    { file: file("notas.txt", "text/plain") },
    { file: file("grande.pdf", "application/pdf", RECEIPT_MAX_BYTES + 1) },
    { file: null },
    { email: "no-es-un-mail" },
    { name: "" },
  ]) {
    assert.ok(validateReceipt({ ...valid, ...change }).error);
  }
});
