export const SITE_URL = "https://www.psicoenraiz.com";

export const INSTAGRAM_URL = "https://instagram.com/psico.enraiz";

export const homeMeta = {
  title: "Psicóloga argentina online · Terapia online en español | Lic. Juliana Núñez Laya",
  description:
    "Psicóloga argentina online. Terapia online en español para adolescentes, adultos, parejas y familias, en Argentina y para argentinos y latinos que viven en otros países.",
  canonical: `${SITE_URL}/`,
};

export const exteriorMeta = {
  title: "Psicóloga argentina online · Terapia online en español para argentinos y latinos | Juliana Núñez Laya",
  description:
    "Psicóloga argentina online (M.N. 71604). Terapia online en español para argentinos y latinos que viven en otros países, hace poco o desde siempre. Atiendo desde Argentina.",
  canonical: `${SITE_URL}/terapia-online-exterior`,
};

export const ebookMeta = {
  title: "La mesa de las fiestas · Ebook de Juliana Nuñez Laya | Psico en Raíz",
  description:
    "La mesa ya está puesta. Un cuaderno para mirar eso que vuelve en diciembre cuando volvemos a la familia.",
  canonical: `${SITE_URL}/ebook-mesa`,
};

export const OG_IMAGE = {
  url: `${SITE_URL}/og.png`,
  width: 1200,
  height: 630,
  alt: "psico.enraiz · Lic. Juliana Núñez Laya",
};

export const ebookCoverImage = {
  url: `${SITE_URL}/ebook-mesa/tapa.jpg`,
  width: 1200,
  height: 1703,
  alt: "Tapa de La mesa de las fiestas",
};

export function sitemapEntries() {
  return [
    { url: `${SITE_URL}/` },
    { url: `${SITE_URL}/terapia-online-exterior` },
    { url: `${SITE_URL}/ebook-mesa` },
  ];
}

export function robotsPolicy() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}

export function openGraph({ title, description, canonical, includeUrl = true, image = OG_IMAGE }) {
  return {
    title,
    description,
    // The homepage URL is injected directly. Next strips a root trailing slash.
    ...(includeUrl ? { url: canonical } : {}),
    locale: "es_AR",
    type: "website",
    siteName: "psico.enraiz",
    images: [image],
  };
}

export const EXTERIOR_FAQS = [
  {
    question: "¿Puedo atenderme con vos si vivo en otro país?",
    answer: "Sí. Atiendo online a argentinos y latinos que viven en distintos países, y las sesiones son en español.",
  },
  {
    question: "¿Cómo hacemos con la diferencia horaria?",
    answer: "El horario lo coordinamos juntos, para que te quede cómodo donde vivís.",
  },
  {
    question: "¿Cómo pago desde el exterior?",
    answer: "El pago se coordina de forma simple desde cualquier país. Te paso los detalles cuando arrancamos.",
  },
  {
    question: "¿Atendés parejas que viven en países distintos?",
    answer: "Sí. Trabajo con parejas que viven afuera y con parejas en las que cada uno está en un país diferente. Cada uno puede conectarse desde donde esté.",
  },
  {
    question: "¿Sirve la terapia online?",
    answer: "Sí. Para muchas personas la videollamada es un espacio tan íntimo como un consultorio, y a veces más cómodo. Lo importante es tener un lugar donde puedas hablar con tranquilidad.",
  },
  {
    question: "¿Qué pasa si estoy en una urgencia?",
    answer: "Este espacio no es de atención de urgencias. Si estás en una situación de riesgo, comunicate con el servicio de emergencias de tu país o acercate a la guardia más cercana.",
  },
];

function person() {
  return {
    "@type": "Person",
    "@id": `${SITE_URL}/#juliana`,
    name: "Juliana Núñez Laya",
    honorificPrefix: "Lic.",
    jobTitle: "Psicóloga clínica",
    knowsLanguage: "es",
    email: "mailto:lic.juliana.nl@gmail.com",
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      name: "Licenciatura en Psicología · Matrícula Nacional 71604",
      credentialCategory: "license",
    },
    sameAs: [
      INSTAGRAM_URL,
      "https://www.linkedin.com/in/juliana-nu%C3%B1ez-laya-8b7451181/",
    ],
  };
}

function professionalService() {
  return {
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}/#servicio`,
    name: "Psico en Raíz · Lic. Juliana Núñez Laya",
    url: `${SITE_URL}/`,
    description: "Terapia online en español para adolescentes, adultos, parejas y familias, en Argentina y en el exterior.",
    founder: { "@id": `${SITE_URL}/#juliana` },
    availableLanguage: "es",
    areaServed: "Worldwide",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Ciudad Autónoma de Buenos Aires",
      addressCountry: "AR",
    },
    serviceType: [
      "Terapia individual online",
      "Terapia de pareja online",
      "Psicoterapia para adolescentes",
      "Orientación a familias",
    ],
  };
}

export function homeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [person(), professionalService()],
  };
}

export function exteriorJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      person(),
      professionalService(),
      {
        "@type": "FAQPage",
        mainEntity: EXTERIOR_FAQS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };
}
