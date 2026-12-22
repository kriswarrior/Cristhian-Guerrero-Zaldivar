import { content } from "./content.js";

export const site = {
  name: "Cristhian Guerrero Zaldivar",
  altNames: [
    "Cristian Guerrero Zaldivar",
    "Kristian Guerrero Zaldivar",
  ],
  basedIn: "Austin, Texas",
  coords: { lat: "30.2672° N", lon: "97.7431° W" },
  email: "criszaldivar03@gmail.com",
  origin: "https://kriswarrior.github.io",
  basePath: "/Cristhian-Guerrero-Zaldivar",
  links: {
    flowmind: "https://flowmindstudio.com/",
    linkedin: "https://www.linkedin.com/in/cristhian-guerrero-z",
    github: "https://github.com/kriswarrior",
  },
  assets: {
    heroPortrait: "assets/profile/hero-portrait",
    faceId: "assets/profile/face-id",
    fullBody: "assets/profile/tracking-fullbody",
    flowmindPreview: "assets/portfolio/flowmind-live",
    og: "assets/og/og-cover.jpg",
    cv: {
      en: "assets/cv/Cristhian-Guerrero-Zaldivar-CV-EN.pdf",
      es: "assets/cv/Cristhian-Guerrero-Zaldivar-CV-ES.pdf",
    },
  },
};

// Absolute URL of a page: path like "", "es/", "resume/", "es/resume/".
export const pageUrl = (path = "") =>
  `${site.origin}${site.basePath}/${path}`;

export const buildStructuredData = (lang) => {
  const c = content[lang];
  const home = pageUrl(lang === "es" ? "es/" : "");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${pageUrl()}#person`,
        name: site.name,
        alternateName: site.altNames,
        description: c.meta.description,
        url: home,
        image: `${site.origin}${site.basePath}/${site.assets.og}`,
        email: site.email,
        jobTitle:
          lang === "es"
            ? "Ingeniero en Ciberseguridad y Desarrollador Full-Stack"
            : "Cybersecurity Engineer & Full-Stack Developer",
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name:
            lang === "es"
              ? "Universidad de las Ciencias Informáticas (UCI)"
              : "University of Informatics Sciences (UCI)",
          address: { "@type": "PostalAddress", addressLocality: "Havana", addressCountry: "CU" },
        },
        worksFor: {
          "@type": "Organization",
          name: "FlowMind Studio",
          url: site.links.flowmind,
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Austin",
          addressRegion: "Texas",
          addressCountry: "US",
        },
        sameAs: [site.links.linkedin, site.links.github, site.links.flowmind],
        knowsAbout: [
          "Cybersecurity",
          "Offensive security",
          "Defensive security",
          "Secure software design",
          "Cloud security",
          "Software development",
        ],
      },
      {
        "@type": "WebSite",
        name: site.name,
        url: home,
        inLanguage: lang,
      },
    ],
  };
};
