import test from "node:test";
import assert from "node:assert/strict";
import { ebookMeta, EXTERIOR_FAQS, exteriorJsonLd, homeJsonLd, INSTAGRAM_URL, robotsPolicy, sitemapEntries } from "../lib/seo.mjs";

function keysOf(value, found = []) {
  if (Array.isArray(value)) value.forEach((item) => keysOf(item, found));
  else if (value && typeof value === "object") {
    for (const [key, child] of Object.entries(value)) {
      found.push(key);
      keysOf(child, found);
    }
  }
  return found;
}

test("structured data names the license and publishes no price, phone, street or hours", () => {
  for (const data of [homeJsonLd(), exteriorJsonLd()]) {
    const keys = keysOf(data);
    for (const key of ["telephone", "price", "priceRange", "openingHours", "streetAddress", "paymentAccepted"]) {
      assert.equal(keys.includes(key), false, key);
    }
    const serialized = JSON.stringify(data);
    assert.match(serialized, /71604/);
    assert.doesNotMatch(serialized, /alrededor de las 8|temprano a la mañana/);
    assert.doesNotMatch(serialized, /paypal|mercado pago|payoneer|western union|wise/i);
    assert.doesNotMatch(serialized, /\$\s?\d/);
  }
  const address = homeJsonLd()["@graph"][1].address;
  assert.deepEqual(Object.keys(address).sort(), ["@type", "addressCountry", "addressLocality"]);
});

test("the landing FAQ schema uses the approved questions", () => {
  const faq = exteriorJsonLd()["@graph"].find((node) => node["@type"] === "FAQPage");
  assert.equal(faq.mainEntity.length, EXTERIOR_FAQS.length);
  faq.mainEntity.forEach((entity, index) => {
    assert.equal(entity.name, EXTERIOR_FAQS[index].question);
    assert.equal(entity.acceptedAnswer.text, EXTERIOR_FAQS[index].answer);
  });
  assert.equal(homeJsonLd()["@graph"].some((node) => node["@type"] === "FAQPage"), false);
  const hours = EXTERIOR_FAQS.find((item) => item.question.includes("diferencia horaria"));
  assert.equal(hours.answer, "El horario lo coordinamos juntos, para que te quede cómodo donde vivís.");
  assert.doesNotMatch(hours.answer, /\d|mañana|temprano/);
});

test("sitemap and robots expose the public pages", () => {
  assert.deepEqual(sitemapEntries().map((entry) => entry.url), [
    "https://www.psicoenraiz.com/",
    "https://www.psicoenraiz.com/terapia-online-exterior",
    "https://www.psicoenraiz.com/ebook-mesa",
  ]);
  const policy = robotsPolicy();
  assert.equal(policy.rules.allow, "/");
  assert.equal(policy.sitemap, "https://www.psicoenraiz.com/sitemap.xml");
});

test("ebook page metadata names the book and stays within a search snippet", () => {
  assert.equal(ebookMeta.title, "La mesa de las fiestas · Ebook de Juliana Nuñez Laya | Psico en Raíz");
  assert.equal(ebookMeta.canonical, "https://www.psicoenraiz.com/ebook-mesa");
  assert.equal(
    ebookMeta.description,
    "La mesa ya está puesta. Un cuaderno para mirar eso que vuelve en diciembre cuando volvemos a la familia."
  );
  assert.ok(ebookMeta.description.length <= 155);
  assert.equal(INSTAGRAM_URL, "https://instagram.com/psico.enraiz");
  assert.ok(homeJsonLd()["@graph"][0].sameAs.includes(INSTAGRAM_URL));
  assert.doesNotMatch(`${ebookMeta.title} ${ebookMeta.description}`, /oferta|últimos días|no te lo pierdas/i);
});
