import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { COVER_SRC, ebookCopy, MP_LINK } from "../lib/ebook-mesa.mjs";
import { INSTAGRAM_URL } from "../lib/seo.mjs";

const pageSource = readFileSync(new URL("../components/EbookMesaPage.js", import.meta.url), "utf8");

test("the sales page keeps the approved copy and a single placeholder checkout link", () => {
  assert.equal(ebookCopy.title, "La mesa de las fiestas");
  assert.equal(ebookCopy.subtitle, "Lo que vuelve cuando volvemos a la familia");
  assert.equal(ebookCopy.author, "Juliana Nuñez Laya · Psico en Raíz");
  assert.deepEqual(ebookCopy.intro, [
    "La mesa ya está puesta. Alguien pregunta por qué llegaste tarde, otro saca el tema de siempre, hay una silla que este año queda vacía. Y en medio del brindis, sin darte cuenta, volvés a tener quince años.",
    "La mesa de las fiestas es un cuaderno para mirar eso que vuelve en diciembre cuando volvemos a la familia: los lugares de siempre, las discusiones que se repiten, los silencios, las ausencias. No trae recetas para sobrevivir a las fiestas. Trae escenas, preguntas para escribir y propuestas breves con el cuerpo, para que lo que te pasa lo vayas armando vos.",
  ]);
  assert.deepEqual(ebookCopy.chapters, [
    "Antes de sentarse a la mesa",
    "¿Por qué diciembre pesa tanto?",
    "Volver a casa y volver a tener 15 años",
    "La misma discusión de siempre",
    "Lo que no se dice",
    "La silla vacía",
    "Lejos de casa",
    "¿Y si este año no voy?",
    "Antes, durante y después",
    "Para cerrar",
  ]);
  assert.equal(
    ebookCopy.chaptersNote,
    "Cada capítulo arranca con una escena, sigue con algunas ideas para mirarla y cierra con preguntas y una propuesta con el cuerpo. Podés leerlo en orden o saltar al que te llame, antes, durante o después de las fiestas."
  );
  assert.equal(ebookCopy.price, "$16.000 — precio de lanzamiento hasta el 23/12. Desde el 24/12, $18.000.");
  assert.equal(
    ebookCopy.deliveryBefore + ebookCopy.deliveryLink + ebookCopy.deliveryAfter,
    "Cuando pagues, mandame el comprobante por mensaje y te llega el PDF."
  );
  assert.equal(ebookCopy.note, "Este cuaderno no es una terapia ni la reemplaza.");
  assert.equal(ebookCopy.buy, "Comprar");
  assert.equal(MP_LINK, "https://REEMPLAZAR-LINK-DE-MERCADO-PAGO");
  assert.equal(COVER_SRC, "/ebook-mesa/tapa-placeholder.svg");
  assert.doesNotMatch(JSON.stringify(ebookCopy), /oferta|últimos días|no te lo pierdas/i);
  assert.doesNotMatch(JSON.stringify(ebookCopy), /whatsapp|wa\.me/i);
  assert.equal(INSTAGRAM_URL, "https://instagram.com/psico.enraiz");
});

test("the page renders the placeholder cover, the checkout link and the existing Instagram profile", () => {
  assert.match(pageSource, /TODO: reemplazar por la tapa final/);
  assert.match(pageSource, /COVER_SRC/);
  assert.match(pageSource, /MP_LINK/);
  assert.match(pageSource, /INSTAGRAM_URL/);
  assert.match(pageSource, /target="_blank"/);
  assert.doesNotMatch(pageSource, /href:\s*"\/ebook-mesa"/);
  assert.doesNotMatch(pageSource, /oferta|últimos días|no te lo pierdas/i);
  assert.doesNotMatch(pageSource, /whatsapp|wa\.me/i);
});
