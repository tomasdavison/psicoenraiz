"use client";

import { useEffect, useState } from "react";
import EbookFrame from "./EbookFrame";
import { COVER_SRC, COVER_WEBP, ebookCopy, isLaunchPrice, LAUNCH_ENDS_AT, MP_LINK, priceDisplay } from "@/lib/ebook-mesa.mjs";
import { INSTAGRAM_URL } from "@/lib/seo.mjs";

function BuyLink() {
  return (
    <a className="h-dark pill ebook-buy" href={MP_LINK} target="_blank" rel="noopener">
      {ebookCopy.buy} <span aria-hidden="true">→</span>
    </a>
  );
}

function EbookPrice({ initialLaunch }) {
  const [launch, setLaunch] = useState(initialLaunch);

  useEffect(() => {
    setLaunch(isLaunchPrice(new Date()));
  }, []);

  const price = priceDisplay(launch ? LAUNCH_ENDS_AT : "2026-12-24T00:00:00-03:00");

  return (
    <>
      <p className="ebook-price-line">
        {price.previous ? <s className="ebook-price-was">{price.previous}</s> : null}
        <span className="ebook-price-now">{price.current}</span>
      </p>
      {price.note ? <p className="ebook-price-note">{price.note}</p> : null}
    </>
  );
}

export default function EbookMesaPage({ initialLaunch }) {
  return (
    <EbookFrame>
      <header className="ebook-hero">
        <div className="ebook-hero-copy">
          <p className="ebook-author"><span aria-hidden="true" />{ebookCopy.author}</p>
          <h1>
            La mesa
            <br />
            de las <em>fiestas</em>
          </h1>
          <p className="ebook-subtitle">{ebookCopy.subtitle}</p>
          <div className="hero-actions">
            <BuyLink />
          </div>
        </div>
        <figure className="ebook-cover">
          <picture>
            <source srcSet={COVER_WEBP} type="image/webp" />
            <img src={COVER_SRC} alt="Tapa de La mesa de las fiestas" width={1200} height={1703} />
          </picture>
        </figure>
      </header>

      <section className="ebook-section ebook-intro" aria-label="Sobre el cuaderno">
        <div className="ebook-wrap">
          <p className="ebook-scene">{ebookCopy.intro[0]}</p>
          <p className="ebook-body">{ebookCopy.intro[1]}</p>
        </div>
      </section>

      <section className="ebook-section ebook-chapters-section" aria-labelledby="adentro-heading">
        <div className="ebook-wrap">
          <h2 id="adentro-heading">Qué hay <em>adentro</em></h2>
          <ol className="ebook-chapters" start={0}>
            {ebookCopy.chapters.map((title, index) => (
              <li key={title}>
                <span aria-hidden="true">{index}.</span>
                <span>{title}</span>
              </li>
            ))}
          </ol>
          <p className="ebook-chapters-note">{ebookCopy.chaptersNote}</p>
          <p className="ebook-specs">{ebookCopy.specs}</p>
        </div>
      </section>

      <section className="ebook-section ebook-price" aria-labelledby="precio-heading">
        <div className="ebook-wrap">
          <h2 id="precio-heading">{ebookCopy.priceHeading}</h2>
          <EbookPrice initialLaunch={initialLaunch} />
          <div className="ebook-price-actions">
            <BuyLink />
          </div>
        </div>
      </section>

      <section className="ebook-section ebook-delivery" aria-labelledby="llega-heading">
        <div className="ebook-wrap">
          <h2 id="llega-heading">Cómo te <em>llega</em></h2>
          <p>{ebookCopy.delivery}</p>
          <div className="ebook-delivery-actions">
            <a className="h-dark pill ebook-buy" href="/ebook-mesa/gracias">
              {ebookCopy.receiptCta} <span aria-hidden="true">→</span>
            </a>
          </div>
          <p className="ebook-doubts">
            {ebookCopy.doubtsBefore}
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener">{ebookCopy.doubtsLink}</a>
          </p>
        </div>
      </section>

      <div className="ebook-note">
        <p>{ebookCopy.note}</p>
      </div>
    </EbookFrame>
  );
}
