import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  COVER_SRC,
  ebookCopy,
  isLaunchPrice,
  LAUNCH_ENDS_AT,
  LAUNCH_NOTE,
  LAUNCH_PRICE,
  checkoutLink,
  MP_LINK,
  MP_LINK_REGULAR,
  priceDisplay,
  REGULAR_PRICE,
} from "../lib/ebook-mesa.mjs";
import { ebookCoverImage, INSTAGRAM_URL, sitemapEntries } from "../lib/seo.mjs";

const pageSource = readFileSync(new URL("../components/EbookMesaPage.js", import.meta.url), "utf8");
const frameSource = readFileSync(new URL("../components/EbookFrame.js", import.meta.url), "utf8");
const routeSource = readFileSync(new URL("../app/ebook-mesa/page.js", import.meta.url), "utf8");

test("the sales page keeps the approved copy and a single placeholder checkout link", () => {
  assert.equal(ebookCopy.title, "La mesa de las fiestas");
  assert.equal(ebookCopy.subtitle, "Lo que vuelve cuando volvemos a la familia");
  assert.equal(ebookCopy.author, "Juliana Nuñez Laya · Psico en Raíz");
  assert.equal(ebookCopy.intro.length, 2);
  assert.equal(ebookCopy.chapters.length, 10);
  assert.equal(ebookCopy.chapters[0], "Antes de sentarse a la mesa");
  assert.equal(ebookCopy.chapters[9], "Para cerrar");
  assert.equal(ebookCopy.specs, "Ebook en PDF, formato A5, 55 páginas, 10 capítulos con espacio para escribir.");
  assert.equal(ebookCopy.delivery, "Cuando pagues, completá un formulario corto con tu nombre, tu mail y el comprobante, y te mando el PDF.");
  assert.equal(ebookCopy.receiptCta, "Ya pagué, enviar comprobante");
  assert.equal(`${ebookCopy.doubtsBefore}${ebookCopy.doubtsLink}`, "¿Dudas? Escribime por Instagram.");
  assert.equal(ebookCopy.note, "Este cuaderno no es una terapia ni la reemplaza.");
  assert.equal(ebookCopy.thanks, "Gracias por tu compra. Completá estos datos y adjuntá el comprobante; te mando el PDF a tu mail.");
  assert.equal(ebookCopy.confirmation, "Listo, me llegó. En breve te mando el PDF a tu mail.");
  assert.equal(MP_LINK, "https://mpago.la/1h9zq5x");
  assert.equal(MP_LINK_REGULAR, "");
  assert.equal(COVER_SRC, "/ebook-mesa/tapa.jpg");
  assert.equal(ebookCoverImage.url, "https://www.psicoenraiz.com/ebook-mesa/tapa.jpg");
  assert.equal(INSTAGRAM_URL, "https://instagram.com/psico.enraiz");
  assert.doesNotMatch(JSON.stringify(ebookCopy), /oferta|últimos días|no te lo pierdas/i);
  assert.doesNotMatch(JSON.stringify(ebookCopy), /whatsapp|wa\.me|provisoria/i);
  assert.equal(sitemapEntries().some((entry) => entry.url.endsWith("/ebook-mesa/gracias")), false);
});

test("the launch price switches off after 23:59:59 Argentina time on 23/12/2026", () => {
  const during = priceDisplay("2026-12-14T12:00:00-03:00");
  assert.equal(during.launch, true);
  assert.equal(during.previous, REGULAR_PRICE);
  assert.equal(during.current, LAUNCH_PRICE);
  assert.equal(during.note, LAUNCH_NOTE);
  assert.equal(during.previous, "$18.000");
  assert.equal(during.current, "$16.000");

  assert.equal(isLaunchPrice(new Date(LAUNCH_ENDS_AT)), true);
  assert.equal(isLaunchPrice(new Date("2026-12-23T23:59:59-03:00")), true);
  assert.equal(isLaunchPrice(new Date("2026-12-24T02:59:59Z")), true);
  assert.equal(isLaunchPrice(new Date("2026-12-23T23:59:59.001-03:00")), false);
  assert.equal(isLaunchPrice(new Date("2026-12-24T00:00:00-03:00")), false);
  assert.equal(isLaunchPrice(new Date("2026-12-24T03:00:00Z")), false);

  const after = priceDisplay("2026-12-24T00:00:00-03:00");
  assert.equal(after.launch, false);
  assert.equal(after.current, "$18.000");
  assert.equal(after.previous, null);
  assert.equal(after.note, null);
  assert.doesNotMatch(JSON.stringify(after), /16\.000|lanzamiento/);
});

test("both buy buttons follow the price and keep the launch link until the regular one exists", () => {
  const during = "2026-12-14T12:00:00-03:00";
  const after = "2026-12-24T00:00:00-03:00";
  assert.equal(checkoutLink(during), MP_LINK);
  assert.equal(checkoutLink(during, "https://mpago.la/regular"), MP_LINK);
  assert.equal(checkoutLink(after), MP_LINK);
  assert.equal(checkoutLink(after, ""), MP_LINK);
  assert.equal(checkoutLink(after, "   "), MP_LINK);
  assert.equal(checkoutLink(after, null), MP_LINK);
  assert.equal(checkoutLink(after, "https://mpago.la/regular"), "https://mpago.la/regular");
  assert.equal(checkoutLink(LAUNCH_ENDS_AT, "https://mpago.la/regular"), MP_LINK);
  assert.match(pageSource, /checkoutLink/);
  assert.equal(pageSource.match(/<BuyLink href=\{buyHref\} \/>/g).length, 2);
});

test("the page uses the real cover, the dated price and the receipt form", () => {
  assert.match(pageSource, /COVER_SRC/);
  assert.match(pageSource, /COVER_WEBP/);
  assert.match(pageSource, /checkoutLink/);
  assert.match(pageSource, /initialLaunch/);
  assert.match(pageSource, /isLaunchPrice/);
  assert.match(pageSource, /href="\/ebook-mesa\/gracias"/);
  assert.match(routeSource, /revalidate = 3600/);
  assert.match(routeSource, /ebookCoverImage/);
  assert.doesNotMatch(pageSource, /Tapa provisoria|tapa-placeholder/);
  assert.doesNotMatch(frameSource, /ebook-mesa/);
  assert.doesNotMatch(pageSource, /oferta|últimos días|no te lo pierdas/i);
});
