"use client";

import { useEffect, useState } from "react";
import ContactForm from "./ContactForm";
import { EXTERIOR_FAQS } from "@/lib/seo.mjs";

const NAV_LINKS = [
  { href: "/#enfoque", label: "Enfoque" },
  { href: "/#especialidades", label: "Especialidades" },
  { href: "/#supervision", label: "Supervisión" },
  { href: "/#charlas", label: "Escuelas y empresas" },
  { href: "/#sesiones", label: "Sesiones" },
  { href: "/terapia-online-exterior", label: "Desde el exterior", current: true },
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

export default function ExteriorPage() {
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
    <div className="abroad">
      <div id="topSentinel" style={{ position: "absolute", top: 0, left: 0, width: 1, height: 50, pointerEvents: "none" }} />
      <div className="grain" aria-hidden="true" />

      <nav id="site-nav">
        <Logo />
        <div data-navlinks="" style={{ display: "flex", alignItems: "center", gap: "clamp(10px, 1.3vw, 18px)", fontSize: 13, letterSpacing: ".01em" }}>
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} aria-current={link.current ? "page" : undefined} style={{ color: link.current ? "var(--ink)" : "var(--ink-soft)" }}>
              {link.label}
            </a>
          ))}
          <a href="#contacto" className="h-dark" style={{ display: "inline-flex", alignItems: "center", gap: 7, padding: "9px 18px", borderRadius: 999, background: "var(--ink)", color: "var(--paper)" }}>Escribime</a>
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
        <a href="#contacto" onClick={() => setOpen(false)} style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 38, color: "var(--terra-deep)", padding: "8px 0" }}><em>Escribime</em></a>
      </div>

      <main className="abroad-main">
        <header className="abroad-hero" data-m="hero-a">
          <div className="abroad-hero-copy">
            <div className="eyebrow"><span />Psicóloga argentina · Online</div>
            <h1>
              {"Terapia online "}
              <br />
              {"en español, "}
              <br />
              <em>estés donde estés</em>
            </h1>
            <p>Soy Juliana Núñez Laya, psicóloga argentina. Acompaño online, en español, a argentinos y latinos que viven en otros países, hace poco o desde siempre.</p>
            <div className="hero-actions">
              <a href="#contacto" data-contact-service="individual" className="h-dark pill">Contame qué te pasa <span aria-hidden="true">→</span></a>
            </div>
          </div>
          <div className="abroad-hero-portrait">
            <div className="portrait-arch">
              <img src="/assets/juliana-inicio.jpg" alt="Lic. Juliana Núñez Laya" width="1367" height="2048" />
              <div className="portrait-fade" />
            </div>
          </div>
        </header>

        <section className="abroad-section abroad-lejos">
          <div className="abroad-wrap abroad-split" data-m="two">
            <h2 className="abroad-sticky" data-m="sticky">En español, <em>vivas donde vivas</em></h2>
            <div className="abroad-copy">
              <p className="abroad-lead">Acompaño online a personas que viven fuera de Argentina y quieren hacer terapia en su idioma: argentinos que se fueron a vivir a otro país y latinos que viven en España, Estados Unidos, Europa o donde sea, hace poco o desde siempre.</p>
              <p>A veces lo que trae a consulta es algo de la vida de ahora. Otras veces es algo que ya venía de antes y sigue apareciendo, aunque el lugar sea otro. En los dos casos, poder decirlo en tu idioma hace una diferencia.</p>
            </div>
          </div>
        </section>

        <section className="abroad-section abroad-couple">
          <div className="abroad-wrap abroad-split" data-m="two">
            <h2 className="abroad-sticky" data-m="sticky">Si te fuiste a <em>vivir afuera</em></h2>
            <div className="abroad-copy">
              <p>Si te fuiste a vivir afuera, también hay un espacio para pensar lo que implica la distancia y el desarraigo, atravesar el duelo migratorio y empezar de nuevo.</p>
            </div>
          </div>
        </section>

        <section className="abroad-section abroad-who">
          <div className="abroad-wrap">
            <h2>Con quién <em>trabajo</em></h2>
            <p className="who-intro">Personas que viven fuera de Argentina, se hayan ido o vivan ahí desde siempre.</p>
            <div className="who-list">
              <article className="who-row">
                <span>01</span>
                <div>
                  <h3>Adultos</h3>
                  <p>Crisis vitales, duelos, ansiedad, autoestima, vínculos. Comprender la raíz de lo que se repite.</p>
                </div>
              </article>
              <article className="who-row">
                <span>02</span>
                <div>
                  <h3>Parejas</h3>
                  <p>Comunicación, convivencia, deseos, distancias y la pregunta de si el vínculo puede sostenerse.</p>
                </div>
              </article>
              <article className="who-row">
                <span>03</span>
                <div>
                  <h3>Adolescentes y familias</h3>
                  <p>Un espacio para pensar los vínculos familiares y lo que cada etapa moviliza.</p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="abroad-section abroad-couple">
          <div className="abroad-wrap abroad-split" data-m="two">
            <h2 className="abroad-sticky" data-m="sticky">Terapia de pareja online, también <em>a la distancia</em></h2>
            <div className="abroad-copy">
              <p>Trabajo con parejas que viven juntas en otro país y con parejas en las que cada uno está en un lugar distinto. Pueden conectarse desde el mismo espacio o cada uno desde su casa.</p>
              <p>A veces la distancia es geográfica y otras se siente aunque estén en la misma habitación. La terapia ofrece un espacio para escuchar a ambos y trabajar sobre lo que sucede entre ustedes.</p>
              <div className="abroad-actions">
                <a href="#contacto" data-contact-service="pareja" className="h-dark pill">Consultar por terapia de pareja <span aria-hidden="true">→</span></a>
              </div>
            </div>
          </div>
        </section>

        <section className="abroad-section abroad-how">
          <div className="abroad-wrap">
            <h2>Cómo trabajamos <em>a distancia</em></h2>
            <div className="abroad-how-grid" data-m="two">
              <article className="how-card">
                <p><strong>Horarios.</strong> El horario lo coordinamos juntos.</p>
              </article>
              <article className="how-card">
                <p><strong>Pago simple.</strong> El pago se coordina de forma simple desde cualquier país. Te paso los detalles cuando arrancamos.</p>
              </article>
              <article className="how-card">
                <p><strong>Primer encuentro.</strong> Conversamos sobre qué motiva la consulta y cómo podemos trabajar. Hay lugar para conocernos y hacer preguntas.</p>
              </article>
              <article className="how-card">
                <p><strong>Solo necesitás</strong> conexión a internet y un lugar donde puedas hablar con tranquilidad.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="abroad-section abroad-countries">
          <div className="abroad-wrap abroad-split" data-m="two">
            <h2>Para argentinos y latinos en España, Estados Unidos, México y <em>otros países</em></h2>
            <p>Ya sea que vivas en Madrid, Barcelona, Miami, Nueva York, Ciudad de México o en cualquier otro lugar, hace poco o desde siempre, podemos trabajar online y en español. Soy psicóloga argentina y atiendo desde Argentina.</p>
          </div>
        </section>

        <section className="abroad-section" aria-labelledby="faq-heading">
          <div className="abroad-wrap">
            <h2 id="faq-heading">Preguntas frecuentes</h2>
            <div className="faq-list">
              {EXTERIOR_FAQS.map((item) => (
                <article key={item.question} className="faq-item">
                  <h3>{item.question}</h3>
                  <p>{item.answer}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="abroad-section abroad-quien">
          <div className="abroad-wrap abroad-split abroad-quien-grid" data-m="two">
            <div>
              <h2>Quién está detrás de la <em>escucha</em></h2>
              <p>Soy Juliana Núñez Laya, licenciada en Psicología (M.N. 71604). Trabajo desde una orientación psicoanalítica con una mirada integrativa, y tengo un posgrado en Terapia de Pareja y Familia. Concibo la terapia como un espacio de escucha, elaboración y encuentro con aquello que muchas veces se repite sin que podamos comprender por qué.</p>
            </div>
            <div className="quien-photo">
              <img src="/assets/juliana-sobre-mi.jpg" alt="Juliana Núñez Laya, sentada con una libreta" width="1366" height="2048" />
            </div>
          </div>
        </section>

        <section id="contacto" className="contact-section" aria-labelledby="contact-heading">
          <div className="contact-layout">
            <div className="contact-copy">
              <div className="contact-kicker"><span />Contacto</div>
              <h2 id="contact-heading">Cuando quieras,<br />estoy <em>del otro lado</em>.</h2>
              <p>No hace falta que tengas todo claro para dar el primer paso. Contame desde dónde me escribís y te respondo por email.</p>
              <p className="contact-aside">Este formulario es para consultas iniciales y propuestas de trabajo. No es un canal de atención de urgencias. Si estás fuera de Argentina y atravesás una urgencia, comunicate con el servicio de emergencias de tu país.</p>
              <div className="contact-alternatives">
                <a href="mailto:lic.juliana.nl@gmail.com">También podés escribirme por email</a>
                <div>
                  <a href="https://instagram.com/psico.enraiz" target="_blank" rel="noopener">Instagram</a>
                  <span aria-hidden="true">·</span>
                  <a href="https://www.linkedin.com/in/juliana-nu%C3%B1ez-laya-8b7451181/" target="_blank" rel="noopener">LinkedIn</a>
                </div>
              </div>
            </div>
            <ContactForm countryField="always" />
          </div>
        </section>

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
                <a href="#contacto">Formulario de contacto</a>
                <a href="https://instagram.com/psico.enraiz" target="_blank" rel="noopener">Instagram</a>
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
