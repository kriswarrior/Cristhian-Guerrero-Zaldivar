// Bilingual content.
// Client sites are listed with each client's permission.

export const content = {
  en: {
    htmlLang: "en",
    ogLocale: "en_US",
    meta: {
      title: "Cristhian Guerrero Zaldivar | Cybersecurity Engineer & Full-Stack Developer",
      description:
        "Portfolio of Cristhian Guerrero Zaldivar, cybersecurity engineer graduated from the University of Informatics Sciences (UCI), Havana. Secure design, defense, offensive security, cloud and software development. Co-founder of FlowMind Studio.",
      keywords: [
        "Cristhian Guerrero Zaldivar",
        "Cristian Guerrero Zaldivar",
        "Kristian Guerrero Zaldivar",
        "cybersecurity engineer",
        "offensive security",
        "penetration testing",
        "cloud security",
        "secure software development",
        "UCI Havana cybersecurity",
        "FlowMind Studio co-founder",
        "Austin Texas",
      ],
    },
    ui: {
      skip: "Skip to content",
      nav: {
        about: "About",
        fronts: "Fronts",
        credentials: "Credentials",
        project: "Projects",
        contact: "Contact",
      },
      menu: "Menu",
      langName: "English",
      switchTo: "Español",
      switchLabel: "Cambiar a español",
      palette: {
        hint: "Ctrl K",
        placeholder: "Type a command or section...",
        empty: "No matches",
        groups: { go: "Navigate", act: "Actions", link: "Links" },
        copyEmail: "Copy email",
        copied: "Email copied",
        downloadCv: "Download CV (PDF)",
        openResume: "Open resume dossier",
        switchLang: "Switch to Español",
        close: "Close",
      },
    },
    hero: {
      eyebrow: "CYBERSECURITY ENGINEER & FULL-STACK DEVELOPER | APPLICATION SECURITY · DEVSECOPS",
      intro: "I design, attack, defend and ship secure systems.",
      body:
        "Cybersecurity engineer graduated from the University of Informatics Sciences (UCI) in Havana, trained across secure design, defense, offensive security and cloud. I build software with an attacker's mindset, and I lead engineering at FlowMind Studio, the studio I co-founded.",
      ctas: {
        primary: "Explore credentials",
        secondary: "Flagship project",
        tertiary: "Contact",
      },
      facts: [
        { value: "UCI", label: "Engineering degree · Havana" },
        { value: "4 fronts", label: "Design · Defense · Offense · Cloud" },
        { value: "Austin, TX", label: "Based in" },
      ],
      figureAlt: "Black and white portrait of Cristhian Guerrero Zaldivar in a leather jacket",
      hud: {
        cam: "CAM 01",
        camSub: "PERSONAL PROFILE",
        online: "ONLINE",
        tracking: "TRACKING...",
        analysis: "ANALYSIS",
        checks: ["SECURE DESIGN", "DEFENSIVE SEC", "OFFENSIVE SEC", "CLOUD SEC"],
        faceTitle: "PROFILE",
        faceRows: [
          ["SUBJECT", "C. GUERRERO Z."],
          ["ROLE", "CYBERSEC ENG."],
          ["ALMA MATER", "UCI HAVANA"],
          ["BASE", "AUSTIN, TX"],
        ],
        locked: "TARGET LOCKED",
      },
    },
    about: {
      kicker: "About",
      title: "Built to think like both sides.",
      paragraphs: [
        "I am a cybersecurity engineer and developer based in Austin, Texas. My degree at UCI covered the full security lifecycle: designing secure systems, defending them, attacking them to find what breaks, and protecting them in the cloud.",
        "I also write software every day, which keeps my security work practical. FlowMind Studio, the studio I co-founded, is where it all comes together: real websites in production, with me leading how they are built and secured.",
      ],
      terminal: [
        { cmd: "whoami", out: "cristhian-guerrero-zaldivar" },
        { cmd: "cat role.txt", out: "cybersecurity engineer | developer | co-founder" },
        { cmd: "ls fronts/", out: "design  defense  offense  cloud" },
        { cmd: "cat location.txt", out: "Austin, Texas | US" },
        { cmd: "echo $MODE", out: "building. breaking. securing." },
      ],
    },
    fronts: {
      kicker: "Fronts",
      title: "Four fronts of security, one engineer.",
      intro:
        "The UCI program trains across the whole attack surface. These are the four branches I carry into every project.",
      items: [
        {
          id: "01",
          name: "Design",
          headline: "Security from the first line.",
          body:
            "Secure architecture, threat modeling and security requirements, so systems are built right instead of patched later.",
          tags: ["Threat modeling", "Secure architecture", "Risk analysis"],
        },
        {
          id: "02",
          name: "Defense",
          headline: "Detect, harden, respond.",
          body:
            "Endpoint security, hardening, monitoring and incident-response thinking to keep real environments resilient.",
          tags: ["Endpoint security", "Hardening", "Incident response"],
        },
        {
          id: "03",
          name: "Offense",
          headline: "Think like the attacker.",
          body:
            "Reconnaissance, vulnerability analysis, exploitation methodology and clear reporting, to find weaknesses before someone else does.",
          tags: ["Recon", "Vulnerability analysis", "Exploitation", "Reporting"],
        },
        {
          id: "04",
          name: "Cloud",
          headline: "Secure the platform.",
          body:
            "Cloud security fundamentals, identity and access, and secure deployment pipelines for modern infrastructure.",
          tags: ["Identity & access", "Secure deployment", "CI/CD"],
        },
      ],
    },
    credentials: {
      kicker: "Credentials",
      title: "Formal training in security, end to end.",
      degreeLabel: "DEGREE",
      stamp: "GRADUATE",
      main: {
        title: "Engineer in Cybersecurity",
        school: "University of Informatics Sciences (UCI)",
        place: "Havana, Cuba (remote)",
        period: "August 2022 - August 2026",
        body:
          "Engineering degree with training across the main branches of cybersecurity:",
        branches: ["Design", "Defense", "Offense", "Cloud"],
      },
      other: [
        {
          school: "Edutin Academy",
          degree:
            "Diploma, Computer and Information Sciences and Support Services",
          period: "January 2023 - February 2024",
        },
      ],
    },
    arsenal: {
      kicker: "Stack",
      title: "Engineering range.",
      groups: [
        {
          title: "Development",
          items: ["Python", "JavaScript", "TypeScript", "Kotlin", "React", "Astro", "FastAPI", "Android", "SQLite"],
        },
        {
          title: "Computer vision",
          items: ["OpenCV", "YOLOv8", "ONNX Runtime"],
        },
        {
          title: "Delivery",
          items: ["Git", "GitHub Actions", "CI/CD", "Automated testing", "Linux"],
        },
        {
          title: "Security",
          items: ["Secure design", "Threat modeling", "Applied encryption", "Security headers"],
        },
      ],
    },
    experience: {
      kicker: "Experience",
      title: "Where I have applied it.",
      items: [
        {
          title: "Co-Founder & Lead Engineer",
          company: "FlowMind Studio",
          period: "January 2026 - Present",
          location: "Texas, United States | Remote",
          body:
            "Co-founder of FlowMind Studio, a web studio I started with two friends. I lead architecture, delivery and quality end to end.",
          highlights: [
            "Full-stack delivery from concept to production",
            "Performance, search and security-aware structure",
            "Websites built for 8 businesses to date, including private projects",
          ],
        },
        {
          title: "Stocking 2 Team Lead",
          company: "Walmart",
          period: "November 2023 - December 2026",
          location: "Austin, Texas | On-site",
          body: "Started as an associate and was promoted to team lead in February 2025.",
          highlights: [],
        },
        {
          title: "Deputy Team Lead & Cybersecurity Analyst",
          company: "NovaSec Solutions",
          period: "November 2021 - July 2022",
          location: "Havana, Cuba | Hybrid",
          body:
            "Co-led the technical team with its manager, coordinating the work and planning project deliveries.",
          highlights: [
            "Coordinated the setup of a student center: computers, servers and server security",
            "Rolled out software that gave each user internet access through a personal login",
            "Endpoint security and day-to-day security support",
          ],
        },
      ],
    },
    project: {
      kicker: "Flagship project",
      caseId: "CASE_001",
      title: "FlowMind Studio",
      subtitle: "The studio I co-founded, and a live sample of my work.",
      body:
        "A web studio I started with two friends, where I lead engineering end to end. It is public, in production, and shows how I build: structure, performance, search presence and security-aware delivery.",
      shows: [
        "Full-stack delivery from concept to production",
        "Performance and technical SEO as first-class requirements",
        "Security-aware structure and operational hygiene",
      ],
      tags: ["Full-stack", "Performance", "Technical SEO", "Security-aware"],
      live: "LIVE",
      cta: "Visit flowmindstudio.com",
      imageAlt: "Preview of the FlowMind Studio website",
      code: {
        title: "Open source",
        cta: "View code",
        items: [
          {
            id: "CASE_002",
            title: "SMS-C",
            body:
              "Android SMS app with optional end-to-end encryption. It never requests internet permission, and its README states what it does and doesn't protect.",
            tags: ["Kotlin", "Jetpack Compose", "AES-256-GCM"],
            url: "https://github.com/kriswarrior/SMS-C",
          },
          {
            id: "CASE_003",
            title: "Face Registry",
            body:
              "Face recognition and live expression detection that runs entirely on your machine, with 86 automated tests and a strict content security policy.",
            tags: ["Python", "FastAPI", "ONNX Runtime", "SQLite"],
            url: "https://github.com/kriswarrior/face-recognition-emotion-detection",
          },
          {
            id: "CASE_004",
            title: "Traffic Light Detection",
            body:
              "Training and real-time detection on the Traffic Lights of New York dataset.",
            tags: ["Python", "YOLOv8", "OpenCV"],
            url: "https://github.com/kriswarrior/TrafficLight-Classification-Model",
          },
        ],
      },
      clients: {
        title: "Selected client websites",
        items: [
          { title: "ZC Cleaning Services", url: "https://www.zcleaningservices.com/", body: "Bilingual cleaning-service website" },
          { title: "Fox Agence", url: "https://www.foxagence.com/", body: "Bilingual employment-agency website" },
          { title: "Brilliant Cleaning Services", url: "https://www.brilliantcleaningservicesllc.com/", body: "Cleaning-service website" },
          { title: "UltraShine Inc.", url: "https://www.ultrashineca.com/", body: "Cleaning & painting website" },
        ],
      },
    },
    contact: {
      kicker: "Contact",
      title: "Let's talk.",
      body:
        "Open to security roles, collaborations and technical projects. The fastest way is email.",
      rows: [
        { key: "email", label: "Email" },
        { key: "linkedin", label: "LinkedIn" },
        { key: "github", label: "GitHub" },
        { key: "flowmind", label: "FlowMind" },
      ],
      copy: "copy",
      copied: "copied",
      cv: "Download CV (PDF)",
      resume: "Resume dossier",
    },
    footer: "Personal portfolio of Cristhian Guerrero Zaldivar. Cybersecurity engineer, UCI Havana.",
    resume: {
      title: "Cristhian Guerrero Zaldivar | Resume",
      description:
        "Resume of Cristhian Guerrero Zaldivar, cybersecurity engineer and developer.",
      back: "Back to portfolio",
      print: "Print / Save as PDF",
      download: "Download PDF",
      file: "Personnel file",
      stamp: "GRADUATE",
      headline: "Cybersecurity Engineer & Full-Stack Developer | Application Security · DevSecOps",
      profileTitle: "Profile",
      profile:
        "Cybersecurity engineer graduated from the University of Informatics Sciences (UCI), Havana, trained across secure design, defense, offensive security and cloud. Developer and co-founder of FlowMind Studio, building and securing real products in production from Austin, Texas.",
      frontsTitle: "Security fronts",
      projectTitle: "Projects",
      experienceTitle: "Experience",
      educationTitle: "Education",
      stackTitle: "Technical range",
      links: "Links",
    },
    notFound: {
      title: "Page not found",
      heading: "404 | Target not found.",
      body: "The path is broken or moved. Head back to the main profile.",
      cta: "Return to the profile",
    },
  },

  es: {
    htmlLang: "es",
    ogLocale: "es_ES",
    meta: {
      title: "Cristhian Guerrero Zaldivar | Ingeniero en Ciberseguridad y Desarrollador Full-Stack",
      description:
        "Portafolio de Cristhian Guerrero Zaldivar, ingeniero en Ciberseguridad graduado de la Universidad de las Ciencias Informáticas (UCI), La Habana. Diseño seguro, defensa, seguridad ofensiva, nube y desarrollo de software. Cofundador de FlowMind Studio.",
      keywords: [
        "Cristhian Guerrero Zaldivar",
        "Cristian Guerrero Zaldivar",
        "Kristian Guerrero Zaldivar",
        "ingeniero en ciberseguridad",
        "seguridad ofensiva",
        "pruebas de penetración",
        "seguridad en la nube",
        "desarrollo seguro de software",
        "UCI La Habana ciberseguridad",
        "cofundador FlowMind Studio",
        "Austin Texas",
      ],
    },
    ui: {
      skip: "Saltar al contenido",
      nav: {
        about: "Sobre mí",
        fronts: "Frentes",
        credentials: "Credenciales",
        project: "Proyectos",
        contact: "Contacto",
      },
      menu: "Menú",
      langName: "Español",
      switchTo: "English",
      switchLabel: "Switch to English",
      palette: {
        hint: "Ctrl K",
        placeholder: "Escribe un comando o sección...",
        empty: "Sin resultados",
        groups: { go: "Navegar", act: "Acciones", link: "Enlaces" },
        copyEmail: "Copiar correo",
        copied: "Correo copiado",
        downloadCv: "Descargar CV (PDF)",
        openResume: "Abrir expediente del currículum",
        switchLang: "Cambiar a English",
        close: "Cerrar",
      },
    },
    hero: {
      eyebrow: "INGENIERO EN CIBERSEGURIDAD Y DESARROLLADOR FULL-STACK | SEGURIDAD DE APLICACIONES · DEVSECOPS",
      intro: "Diseño, defiendo y pongo a prueba sistemas seguros.",
      body:
        "Ingeniero en Ciberseguridad graduado de la Universidad de las Ciencias Informáticas (UCI) en La Habana, con formación en diseño seguro, defensa, seguridad ofensiva y nube. Construyo software con mentalidad de atacante y lidero la parte técnica de FlowMind Studio, el estudio que cofundé.",
      ctas: {
        primary: "Ver credenciales",
        secondary: "Proyecto principal",
        tertiary: "Contacto",
      },
      facts: [
        { value: "UCI", label: "Título de ingeniería · La Habana" },
        { value: "4 frentes", label: "Diseño · Defensa · Ofensiva · Nube" },
        { value: "Austin, TX", label: "Radicado en" },
      ],
      figureAlt: "Retrato en blanco y negro de Cristhian Guerrero Zaldivar con chaqueta de cuero",
      hud: {
        cam: "CAM 01",
        camSub: "PERFIL PERSONAL",
        online: "EN LÍNEA",
        tracking: "RASTREANDO...",
        analysis: "ANÁLISIS",
        checks: ["DISEÑO SEGURO", "SEG. DEFENSIVA", "SEG. OFENSIVA", "SEG. EN NUBE"],
        faceTitle: "PERFIL",
        faceRows: [
          ["SUJETO", "C. GUERRERO Z."],
          ["ROL", "ING. CIBERSEG."],
          ["ALMA MATER", "UCI LA HABANA"],
          ["BASE", "AUSTIN, TX"],
        ],
        locked: "OBJETIVO FIJADO",
      },
    },
    about: {
      kicker: "Sobre mí",
      title: "Hecho para pensar como ambos bandos.",
      paragraphs: [
        "Soy ingeniero en Ciberseguridad y desarrollador radicado en Austin, Texas. Mi carrera en la UCI cubrió todo el ciclo de la seguridad: diseñar sistemas seguros, defenderlos, atacarlos para encontrar lo que falla y protegerlos en la nube.",
        "Además escribo software a diario, y eso mantiene mi trabajo de seguridad aterrizado. FlowMind Studio, el estudio que cofundé, es donde todo se junta: webs reales en producción, donde lidero cómo se construyen y se aseguran.",
      ],
      terminal: [
        { cmd: "whoami", out: "cristhian-guerrero-zaldivar" },
        { cmd: "cat rol.txt", out: "ingeniero en ciberseguridad | desarrollador | cofundador" },
        { cmd: "ls frentes/", out: "diseno  defensa  ofensiva  nube" },
        { cmd: "cat ubicacion.txt", out: "Austin, Texas | EE. UU." },
        { cmd: "echo $MODO", out: "construyendo. rompiendo. asegurando." },
      ],
    },
    fronts: {
      kicker: "Frentes",
      title: "Cuatro frentes de la seguridad, un solo ingeniero.",
      intro:
        "El programa de la UCI forma sobre toda la superficie de ataque. Estas son las cuatro ramas que llevo a cada proyecto.",
      items: [
        {
          id: "01",
          name: "Diseño",
          headline: "Seguridad desde la primera línea.",
          body:
            "Arquitectura segura, modelado de amenazas y requisitos de seguridad, para construir bien desde el inicio en lugar de parchear después.",
          tags: ["Modelado de amenazas", "Arquitectura segura", "Análisis de riesgos"],
        },
        {
          id: "02",
          name: "Defensa",
          headline: "Detectar, endurecer, responder.",
          body:
            "Seguridad de endpoints, hardening, monitoreo y pensamiento de respuesta a incidentes para mantener entornos reales resistentes.",
          tags: ["Seguridad de endpoints", "Hardening", "Respuesta a incidentes"],
        },
        {
          id: "03",
          name: "Ofensiva",
          headline: "Pensar como el atacante.",
          body:
            "Reconocimiento, análisis de vulnerabilidades, metodología de explotación e informes claros, para encontrar debilidades antes que alguien más.",
          tags: ["Reconocimiento", "Análisis de vulnerabilidades", "Explotación", "Informes"],
        },
        {
          id: "04",
          name: "Nube",
          headline: "Asegurar la plataforma.",
          body:
            "Fundamentos de seguridad en la nube, identidad y accesos, y pipelines de despliegue seguros para infraestructura moderna.",
          tags: ["Identidad y accesos", "Despliegue seguro", "CI/CD"],
        },
      ],
    },
    credentials: {
      kicker: "Credenciales",
      title: "Formación formal en seguridad, de punta a punta.",
      degreeLabel: "TÍTULO",
      stamp: "GRADUADO",
      main: {
        title: "Ingeniero en Ciberseguridad",
        school: "Universidad de las Ciencias Informáticas (UCI)",
        place: "La Habana, Cuba (a distancia)",
        period: "agosto 2022 - agosto 2026",
        body:
          "Título de ingeniería con formación en las principales ramas de la ciberseguridad:",
        branches: ["Diseño", "Defensa", "Ofensiva", "Nube"],
      },
      other: [
        {
          school: "Edutin Academy",
          degree:
            "Diploma, Ciencias de la Computación y Servicios de Soporte de Información",
          period: "enero 2023 - febrero 2024",
        },
      ],
    },
    arsenal: {
      kicker: "Stack",
      title: "Rango de ingeniería.",
      groups: [
        {
          title: "Desarrollo",
          items: ["Python", "JavaScript", "TypeScript", "Kotlin", "React", "Astro", "FastAPI", "Android", "SQLite"],
        },
        {
          title: "Visión por computadora",
          items: ["OpenCV", "YOLOv8", "ONNX Runtime"],
        },
        {
          title: "Entrega",
          items: ["Git", "GitHub Actions", "CI/CD", "Pruebas automáticas", "Linux"],
        },
        {
          title: "Seguridad",
          items: ["Diseño seguro", "Modelado de amenazas", "Cifrado aplicado", "Cabeceras de seguridad"],
        },
      ],
    },
    experience: {
      kicker: "Experiencia",
      title: "Dónde lo he aplicado.",
      items: [
        {
          title: "Cofundador e Ingeniero Principal",
          company: "FlowMind Studio",
          period: "enero 2026 - Presente",
          location: "Texas, Estados Unidos | Remoto",
          body:
            "Cofundador de FlowMind Studio, un estudio web que empecé con dos amigos. Dirijo arquitectura, entrega y calidad de principio a fin.",
          highlights: [
            "Entrega full-stack desde el concepto hasta producción",
            "Estructura orientada a rendimiento, búsqueda y seguridad",
            "Webs creadas para 8 negocios hasta hoy, incluidos proyectos particulares",
          ],
        },
        {
          title: "Líder de equipo (Stocking 2)",
          company: "Walmart",
          period: "noviembre 2023 - diciembre 2026",
          location: "Austin, Texas | Presencial",
          body: "Empecé como asociado y pasé a líder de equipo en febrero de 2025.",
          highlights: [],
        },
        {
          title: "Subjefe de equipo y Analista de Ciberseguridad",
          company: "NovaSec Solutions",
          period: "noviembre 2021 - julio 2022",
          location: "La Habana, Cuba | Híbrido",
          body:
            "Codirigí el equipo técnico junto a su jefe, coordinando el trabajo y planificando las entregas.",
          highlights: [
            "Coordiné el montaje de un centro estudiantil: equipos, servidores y su seguridad",
            "Implantamos un software que daba internet a cada usuario con su cuenta personal",
            "Seguridad de los equipos y soporte de seguridad diario",
          ],
        },
      ],
    },
    project: {
      kicker: "Proyecto principal",
      caseId: "CASO_001",
      title: "FlowMind Studio",
      subtitle: "El estudio que cofundé, y una muestra directa de mi trabajo.",
      body:
        "Un estudio web que empecé con dos amigos, donde lidero la parte técnica de principio a fin. Es público, está en producción y muestra cómo construyo: estructura, rendimiento, presencia en buscadores y entrega consciente de la seguridad.",
      shows: [
        "Entrega full-stack desde el concepto hasta producción",
        "Rendimiento y SEO técnico como requisitos de primer nivel",
        "Estructura consciente de la seguridad e higiene operativa",
      ],
      tags: ["Full-stack", "Rendimiento", "SEO técnico", "Seguridad"],
      live: "EN VIVO",
      cta: "Visitar flowmindstudio.com",
      imageAlt: "Vista previa del sitio web de FlowMind Studio",
      code: {
        title: "Código abierto",
        cta: "Ver código",
        items: [
          {
            id: "CASO_002",
            title: "SMS-C",
            body:
              "App de SMS para Android con cifrado de extremo a extremo opcional. Nunca pide permiso de internet, y su README explica qué protege y qué no.",
            tags: ["Kotlin", "Jetpack Compose", "AES-256-GCM"],
            url: "https://github.com/kriswarrior/SMS-C",
          },
          {
            id: "CASO_003",
            title: "Face Registry",
            body:
              "Reconocimiento facial y detección de expresiones en vivo que funciona por completo en tu equipo, con 86 pruebas automáticas y una política de contenido estricta.",
            tags: ["Python", "FastAPI", "ONNX Runtime", "SQLite"],
            url: "https://github.com/kriswarrior/face-recognition-emotion-detection",
          },
          {
            id: "CASO_004",
            title: "Detección de semáforos",
            body:
              "Entrenamiento y detección en tiempo real con el conjunto de datos Traffic Lights of New York.",
            tags: ["Python", "YOLOv8", "OpenCV"],
            url: "https://github.com/kriswarrior/TrafficLight-Classification-Model",
          },
        ],
      },
      clients: {
        title: "Selección de webs de clientes",
        items: [
          { title: "ZC Cleaning Services", url: "https://www.zcleaningservices.com/", body: "Web bilingüe de servicios de limpieza" },
          { title: "Fox Agence", url: "https://www.foxagence.com/", body: "Web bilingüe de agencia de empleo" },
          { title: "Brilliant Cleaning Services", url: "https://www.brilliantcleaningservicesllc.com/", body: "Web de servicios de limpieza" },
          { title: "UltraShine Inc.", url: "https://www.ultrashineca.com/", body: "Web de limpieza y pintura" },
        ],
      },
    },
    contact: {
      kicker: "Contacto",
      title: "Hablemos.",
      body:
        "Abierto a roles de seguridad, colaboraciones y proyectos técnicos. Lo más rápido es el correo.",
      rows: [
        { key: "email", label: "Correo" },
        { key: "linkedin", label: "LinkedIn" },
        { key: "github", label: "GitHub" },
        { key: "flowmind", label: "FlowMind" },
      ],
      copy: "copiar",
      copied: "copiado",
      cv: "Descargar CV (PDF)",
      resume: "Expediente del currículum",
    },
    footer:
      "Portafolio personal de Cristhian Guerrero Zaldivar. Ingeniero en Ciberseguridad, UCI La Habana.",
    resume: {
      title: "Cristhian Guerrero Zaldivar | Currículum",
      description:
        "Currículum de Cristhian Guerrero Zaldivar, ingeniero en Ciberseguridad y desarrollador.",
      back: "Volver al portafolio",
      print: "Imprimir / Guardar como PDF",
      download: "Descargar PDF",
      file: "Expediente personal",
      stamp: "GRADUADO",
      headline: "Ingeniero en Ciberseguridad y Desarrollador Full-Stack | Seguridad de Aplicaciones · DevSecOps",
      profileTitle: "Perfil",
      profile:
        "Ingeniero en Ciberseguridad graduado de la Universidad de las Ciencias Informáticas (UCI), La Habana, con formación en diseño seguro, defensa, seguridad ofensiva y nube. Desarrollador y cofundador de FlowMind Studio, construyendo y asegurando productos reales en producción desde Austin, Texas.",
      frontsTitle: "Frentes de seguridad",
      projectTitle: "Proyectos",
      experienceTitle: "Experiencia",
      educationTitle: "Educación",
      stackTitle: "Rango técnico",
      links: "Enlaces",
    },
    notFound: {
      title: "Página no encontrada",
      heading: "404 | Objetivo no encontrado.",
      body: "La ruta está rota o se movió. Vuelve al perfil principal.",
      cta: "Volver al perfil",
    },
  },
};
