import test from "node:test";
import assert from "node:assert/strict";
import { CONTACT_ENDPOINT } from "../lib/send-contact.mjs";
import { RECEIPT_ENDPOINT, RECEIPT_NEXT, receiptSubject, sendReceipt } from "../lib/ebook-receipt.mjs";

function file(name, type, bytes = 32) {
  return new File([new Uint8Array(bytes)], name, { type });
}

const valid = {
  name: "Ana Pérez",
  email: "ana@example.com",
  file: file("comprobante.pdf", "application/pdf"),
};

test("a receipt email goes to the same FormSubmit address with the file attached", async () => {
  assert.equal(RECEIPT_ENDPOINT, CONTACT_ENDPOINT);
  assert.equal(RECEIPT_ENDPOINT, "https://formsubmit.co/ajax/lic.juliana.nl@gmail.com");
  let outgoing;
  const fetcher = async (url, options) => {
    outgoing = { url, options };
    return Response.json({ success: "true", message: "Email sent" });
  };
  await sendReceipt(valid, { fetcher });
  assert.equal(outgoing.url, CONTACT_ENDPOINT);
  assert.equal(outgoing.options.method, "POST");
  assert.equal(outgoing.options.credentials, "omit");
  assert.equal(outgoing.options.headers["Content-Type"], undefined);
  assert.equal(outgoing.options.headers.Accept, "application/json");
  const body = outgoing.options.body;
  assert.ok(body instanceof FormData);
  assert.equal(body.get("_subject"), "Compra ebook La mesa de las fiestas — Ana Pérez");
  assert.equal(body.get("_subject"), receiptSubject("Ana Pérez"));
  assert.equal(body.get("_next"), RECEIPT_NEXT);
  assert.equal(body.get("_replyto"), "ana@example.com");
  assert.equal(body.get("email"), "ana@example.com");
  assert.equal(body.get("name"), "Ana Pérez");
  assert.equal(body.get("website"), null);
  const attachment = body.get("attachment");
  assert.equal(attachment.name, "comprobante.pdf");
  assert.equal(attachment.type, "application/pdf");
});

test("an image is accepted and a honeypot, a text file or a huge file is not sent", async () => {
  let calls = 0;
  const fetcher = async () => {
    calls += 1;
    return Response.json({ success: true });
  };
  await sendReceipt({ ...valid, file: file("pago.jpg", "image/jpeg") }, { fetcher });
  assert.equal(calls, 1);

  for (const change of [
    { website: "https://spam.example" },
    { file: file("notas.txt", "text/plain") },
    { file: file("grande.pdf", "application/pdf", 8 * 1024 * 1024 + 1) },
    { file: null },
    { email: "no-es-un-mail" },
    { name: "" },
  ]) {
    await assert.rejects(sendReceipt({ ...valid, ...change }, { fetcher }));
  }
  assert.equal(calls, 1);
});

test("a failed delivery does not look like a sent receipt", async () => {
  await assert.rejects(
    sendReceipt(valid, { fetcher: async () => Response.json({ success: false, message: "no" }) }),
    /confirmar el envío/
  );
});
