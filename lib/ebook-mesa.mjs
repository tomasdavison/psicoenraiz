// Link de Mercado Pago por $16.000. El retorno puede apuntar a https://psicoenraiz.com/ebook-mesa/gracias
export const MP_LINK = "https://mpago.la/1h9zq5x";

// TODO: link de Mercado Pago por $18.000. Mientras esté vacío, después del 23/12 se sigue usando MP_LINK.
export const MP_LINK_REGULAR = "";

export const COVER_SRC = "/ebook-mesa/tapa.jpg";
export const COVER_WEBP = "/ebook-mesa/tapa.webp";

// Last instant of the launch price, Argentina time (UTC−3).
export const LAUNCH_ENDS_AT = "2026-12-23T23:59:59-03:00";

export const LAUNCH_PRICE = "$16.000";
export const REGULAR_PRICE = "$18.000";
export const LAUNCH_NOTE = "Precio de lanzamiento hasta el 23/12 a las 23:59 (hora de Argentina).";

export function isLaunchPrice(now = new Date()) {
  const time = now instanceof Date ? now.getTime() : new Date(now).getTime();
  return time <= Date.parse(LAUNCH_ENDS_AT);
}

export function checkoutLink(now = new Date(), regular = MP_LINK_REGULAR) {
  if (isLaunchPrice(now)) return MP_LINK;
  const next = typeof regular === "string" ? regular.trim() : "";
  return next || MP_LINK;
}

export function priceDisplay(now = new Date()) {
  if (isLaunchPrice(now)) {
    return { launch: true, current: LAUNCH_PRICE, previous: REGULAR_PRICE, note: LAUNCH_NOTE };
  }
  return { launch: false, current: REGULAR_PRICE, previous: null, note: null };
}

export const ebookCopy = {
  title: "La mesa de las fiestas",
  subtitle: "Lo que vuelve cuando volvemos a la familia",
  author: "Juliana Nuñez Laya · Psico en Raíz",
  intro: [
    "La mesa ya está puesta. Alguien pregunta por qué llegaste tarde, otro saca el tema de siempre, hay una silla que este año queda vacía. Y en medio del brindis, sin darte cuenta, volvés a tener quince años.",
    "La mesa de las fiestas es un cuaderno para mirar eso que vuelve en diciembre cuando volvemos a la familia: los lugares de siempre, las discusiones que se repiten, los silencios, las ausencias. No trae recetas para sobrevivir a las fiestas. Trae escenas, preguntas para escribir y propuestas breves con el cuerpo, para que lo que te pasa lo vayas armando vos.",
  ],
  chaptersHeading: "Qué hay adentro",
  chapters: [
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
  ],
  chaptersNote:
    "Cada capítulo arranca con una escena, sigue con algunas ideas para mirarla y cierra con preguntas y una propuesta con el cuerpo. Podés leerlo en orden o saltar al que te llame, antes, durante o después de las fiestas.",
  specs: "Ebook en PDF, formato A5, 55 páginas, 10 capítulos con espacio para escribir.",
  priceHeading: "Precio",
  deliveryHeading: "Cómo te llega",
  delivery: "Cuando pagues, completá un formulario corto con tu nombre, tu mail y el comprobante, y te mando el PDF.",
  receiptCta: "Ya pagué, enviar comprobante",
  doubtsBefore: "¿Dudas? ",
  doubtsLink: "Escribime por Instagram.",
  note: "Este cuaderno no es una terapia ni la reemplaza.",
  buy: "Comprar",
  thanks: "Gracias por tu compra. Completá estos datos y adjuntá el comprobante; te mando el PDF a tu mail.",
  confirmation: "Listo, me llegó. En breve te mando el PDF a tu mail.",
};
