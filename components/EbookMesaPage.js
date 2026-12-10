"use client";

import { useEffect, useState } from "react";
import { COVER_SRC, ebookCopy, MP_LINK } from "@/lib/ebook-mesa.mjs";
import { INSTAGRAM_URL } from "@/lib/seo.mjs";

const NAV_LINKS = [
  { href: "/#enfoque", label: "Enfoque" },
  { href: "/#especialidades", label: "Especialidades" },
  { href: "/#supervision", label: "Supervisión" },
  { href: "/#charlas", label: "Escuelas y empresas" },
  { href: "/#sesiones", label: "Sesiones" },
  { href: "/terapia-online-exterior", label: "Desde el exterior" },
];

function Logo() {
  return (
    <a href="/" style={{ display: "flex", alignItems: "center", gap: 10, color: "var(--ink)" }}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flex: "none" }}>
        <path d="M12 3c0 5 0 8 0 18M12 9c-2.4-1.8-4.2-1.6-6-3M12 12c2.6-1.6 4.4-1.2 6.5-3.2M12 16c-1.9-1.2-3.3-1-4.8-2.2" stroke="var(--sage-deep)" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
      <span style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: 20, letterSpacing: ".01em" }}>
        psico<span style={{ color: "var(--terra-deep)" }}>.</span>enraiz
      </span>
    </a>
  );
}

function BuyLink() {
  return (
    <a className="h-dark pill ebook-buy" href={MP_LINK} target="_blank" rel="noopener">
      {ebookCopy.buy} <span aria-hidden="true">→</span>
    </a>
  );
}

export default function EbookMesaPage() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const nav = document.getElementById("site-nav");
    const sentinel = document.getElementById("topSentinel");
    if (!nav || !sentinel) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => nav.classList.toggle("scrolled", !entry.isIntersecting),
      { threshold: 0 }
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="abroad ebook">
      <div id="topSentinel" style={{ position: "absolute", top: 0, left: 0, width: 1, height: 50, pointerEvents: "none" }} />
      <div className="grain" aria-hidden="true" />

      <nav id="site-nav">
        <Logo />
        <div data-navlinks="" style={{ display: "flex", alignItems: "center", gap: "clamp(10px, 1.3vw, 18px)", fontSize: 13, letterSpacing: ".01em" }}>
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} style={{ color: "var(--ink-soft)" }}>
              {link.label}
            </a>
          ))}
          <a href="/#contacto" className="h-dark" style={{ display: "inline-flex", alignItems: "center", gap: 7, padding: "9px 18px", borderRadius: 999, background: "var(--ink)", color: "var(--paper)" }}>Escribime</a>
        </div>
        <button type="button" data-burger="" aria-label="Abrir el menú" aria-expanded={open} onClick={() => setOpen(true)} style={{ display: "none", alignItems: "center", justifyContent: "center", width: 44, height: 44, border: "1px solid var(--line-strong)", borderRadius: 999, background: "rgba(248,243,233,.6)", color: "var(--ink)", cursor: "pointer" }}>
          <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h18M3 12h18M3 17h18" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg>
        </button>
      </nav>

      <div id="mobileMenu" style={{ display: open ? "flex" : "none", position: "fixed", inset: 0, zIndex: 55, background: "rgba(241,234,221,.97)", backdropFilter: "blur(6px)", flexDirection: "column", justifyContent: "center", gap: 6, padding: 40, overflowY: "auto" }}>
        <button type="button" aria-label="Cerrar el menú" onClick={() => setOpen(false)} style={{ position: "absolute", top: 24, right: 24, width: 44, height: 44, border: "1px solid var(--line-strong)", borderRadius: 999, background: "transparent", color: "var(--ink)", cursor: "pointer", fontSize: 20 }}>×</button>
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setOpen(false)} style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 38, color: "var(--ink)", padding: "8px 0" }}>{link.label}</a>
        ))}
        <a href="/#contacto" onClick={() => setOpen(false)} style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 38, color: "var(--terra-deep)", padding: "8px 0" }}><em>Escribime</em></a>
      </div>

      <main className="abroad-main">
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
            {/* TODO: reemplazar por la tapa final */}
            <img src={COVER_SRC} alt="Tapa provisoria de La mesa de las fiestas" width="800" height="1200" />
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
          </div>
        </section>

        <section className="ebook-section ebook-price" aria-labelledby="precio-heading">
          <div className="ebook-wrap">
            <h2 id="precio-heading">{ebookCopy.priceHeading}</h2>
            <p className="ebook-price-line">{ebookCopy.price}</p>
            <div className="ebook-price-actions">
              <BuyLink />
            </div>
          </div>
        </section>

        <section className="ebook-section ebook-delivery" aria-labelledby="llega-heading">
          <div className="ebook-wrap">
            <h2 id="llega-heading">Cómo te <em>llega</em></h2>
            <p>
              {ebookCopy.deliveryBefore}
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener">
                {ebookCopy.deliveryLink}
              </a>
              {ebookCopy.deliveryAfter}
            </p>
          </div>
        </section>

        <div className="ebook-note">
          <p>{ebookCopy.note}</p>
        </div>

        <footer className="abroad-footer">
          <div className="abroad-footer-top">
            <div className="abroad-footer-mark">Volver a la <em>raíz</em>.</div>
            <div className="abroad-footer-cols">
              <div>
                <span>Secciones</span>
                {NAV_LINKS.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
              </div>
              <div>
                <span>Encontrame</span>
                <a href="/#contacto">Formulario de contacto</a>
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener">Instagram</a>
                <a href="mailto:lic.juliana.nl@gmail.com">Email</a>
                <a href="https://www.linkedin.com/in/juliana-nu%C3%B1ez-laya-8b7451181/" target="_blank" rel="noopener">LinkedIn</a>
              </div>
            </div>
          </div>
          <div className="abroad-footer-base">
            <span>© 2026 Lic. Juliana Núñez Laya · Lic. en Psicología · M.N. 71604</span>
            <span>Psicología integrativa · Desde CABA, Argentina · Online para Argentina y el exterior</span>
          </div>
        </footer>
      </main>
    </div>
  );
}
