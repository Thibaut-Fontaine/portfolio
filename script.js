(() => {
  const root = document.documentElement;
  const storageKey = "tf-theme";
  const langKey = "tf-lang";

  /* ------------------------------------------------------------------ */
  /* Theme                                                               */
  /* ------------------------------------------------------------------ */

  let savedTheme = null;
  try {
    savedTheme = localStorage.getItem(storageKey);
  } catch (_) {
    /* storage disabled */
  }
  const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
  root.dataset.theme = savedTheme || (prefersLight ? "light" : "dark");

  const themeButton = document.getElementById("theme-toggle");
  if (themeButton) {
    themeButton.addEventListener("click", () => {
      const next = root.dataset.theme === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      try {
        localStorage.setItem(storageKey, next);
      } catch (_) {
        /* ignore */
      }
    });
  }

  /* ------------------------------------------------------------------ */
  /* Mobile navigation                                                   */
  /* ------------------------------------------------------------------ */

  const nav = document.querySelector(".nav");
  const menuButton = document.getElementById("menu-toggle");
  if (nav && menuButton) {
    menuButton.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(open));
      applyAria(currentLang);
    });
    nav.querySelectorAll(".nav-links a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ------------------------------------------------------------------ */
  /* Scroll reveal                                                       */
  /* ------------------------------------------------------------------ */

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealItems.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("visible"));
  }

  /* ------------------------------------------------------------------ */
  /* Translation + location                                              */
  /* ------------------------------------------------------------------ */

  const FR = {
    "About": "À propos",
    "Experience": "Expérience",
    "Skills": "Compétences",
    "Work": "Réalisations",
    "Contact": "Contact",
    "Eight years building APIs and the PostgreSQL-backed services behind them, with hands-on AWS and DevOps experience. TypeScript and Python, CI/CD, and cloud infrastructure. Currently building security APIs in banking, with a recent focus on RAG and vectorisation.":
      "Huit ans à développer des API et les services adossés à PostgreSQL qui les accompagnent, avec une expérience pratique d’AWS et du DevOps. TypeScript et Python, CI/CD et infrastructure cloud. Actuellement dans la sécurité bancaire, où je développe des API, avec un intérêt récent pour le RAG et la vectorisation.",
    "Start a conversation": "Discutons",
    "See selected work": "Voir une sélection",
    "Available after 3 months’ notice": "Disponible après 3 mois de préavis",
    "Currently": "Actuellement",
    "Most recently": "Dernière expérience",
    "Backend Engineer": "Ingénieur backend",
    "Software Engineer": "Ingénieur logiciel",
    "Python · Node.js · PostgreSQL": "Python · Node.js · PostgreSQL",
    "REST APIs · databases · data workflows": "API REST · bases de données · flux de données",
    "APIs · PostgreSQL · AWS": "API · PostgreSQL · AWS",
    "REST APIs · TypeScript · Python": "API REST · TypeScript · Python",
    "Core": "Stack",
    "years shipping software": "ans d’expérience en développement logiciel",
    "companies, two countries": "entreprises, deux pays",
    "cloud platforms in production": "plateformes cloud en production",
    "languages spoken": "langues parlées",
    "01 / About": "01 / À propos",
    "Where APIs, data, and security meet.": "Là où les API, les données et la sécurité se rejoignent.",
    "I build APIs and the PostgreSQL-backed services behind them. I care about systems that have to stay correct: APIs under load, migrations that cannot lose a row, and workflows that need to be explainable to the people auditing them. My current work is in banking security, which is a good place to learn that the unglamorous parts — validation, access control, tests, logs — are the product.":
      "Je développe des API et les services PostgreSQL qui les accompagnent. Je conçois des systèmes fiables : API capables de tenir la charge, migrations sans perte de données et processus explicables aux auditeurs. Je travaille actuellement dans la sécurité bancaire, un bon terrain pour comprendre que les aspects moins visibles — validation, contrôle d’accès, tests, logs — font partie du produit.",
    "Building internal APIs and security services, plus RAG workflows for threat investigation.":
      "Développement d’API internes et de services de sécurité, ainsi que de flux RAG pour l’analyse des menaces.",
    "02 / Experience": "02 / Expérience",
    "A decade of shipping, mostly close to the data.": "Une décennie à construire des produits, souvent au plus près de la donnée.",
    "Full-Stack Developer": "Développeur full-stack",
    "Full-Stack & Mobile Developer": "Développeur full-stack et mobile",
    "2023 — 2026": "2023 — 2026",
    "Internal APIs and security services, with encryption, RBAC, and data-integrity requirements.":
      "API internes et services de sécurité, avec chiffrement, RBAC et exigences d’intégrité des données.",
    "RAG and vectorisation workflows for AI-assisted threat investigation.":
      "Flux RAG et vectorisation pour l’analyse assistée par IA.",
    "Consolidated country sites into one multilingual platform.":
      "Consolidation des sites de chaque pays en une plateforme multilingue.",
    "Migrated disparate databases with format conversion and cross-entity mapping.":
      "Migration de bases de données hétérogènes, avec conversion des formats et correspondance entre entités.",
    "Backend architecture, APIs, and microservices with Node.js, React, and PostgreSQL.":
      "Architecture backend, API et microservices avec Node.js, React et PostgreSQL.",
    "Blockchain data certification with Solidity/Web3; Stripe billing; AWS and GitLab CI/CD.":
      "Certification de données sur blockchain avec Solidity/Web3 ; facturation Stripe ; AWS et GitLab CI/CD.",
    "Android app in Java connected to a REST API and SQL database.":
      "Application Android en Java connectée à une API REST et à une base de données SQL.",
    "RFID/NFC architecture and a smart-contract proof of concept for rail freight.":
      "Architecture RFID/NFC et preuve de concept de smart contract pour le fret ferroviaire.",
    "03 / Skills": "03 / Compétences",
    "APIs first, then the data and cloud.": "Les API d’abord, puis les données et le cloud.",
    "APIs & Backend": "API et backend",
    "Data": "Données",
    "Cloud & DevOps": "Cloud et DevOps",
    "Languages": "Langues",
    "Security & Quality": "Sécurité et qualité",
    "Automated testing": "Tests automatisés",
    "Code review": "Revue de code",
    "Frontend & other": "Frontend et autres",
    "Database architecture": "Architecture de bases de données",
    "Data migration": "Migration de données",
    "REST APIs": "API REST",
    "Backend architecture": "Architecture backend",
    "API testing": "Tests d’API",
    "Retrieval-augmented generation": "Génération augmentée par récupération (RAG)",
    "Application security": "Sécurité applicative",
    "04 / Selected work": "04 / Réalisations",
    "Three problems worth talking about.": "Trois projets dont je peux parler.",
    "BNP Paribas · 2023–2026": "BNP Paribas · 2023–2026",
    "Backend services and API integrations": "Services backend et intégration d’API",
    "Backend services and REST APIs backed by PostgreSQL, with security controls, data-integrity requirements, and Git-based CI/CD.":
      "Services backend et API REST reposant sur PostgreSQL, avec contrôles de sécurité, exigences d’intégrité des données et CI/CD basée sur Git.",
    "Digistre · 2019–2022": "Digistre · 2019–2022",
    "SaaS platform and billing workflows": "Plateforme SaaS et flux de facturation",
    "Application architecture for a SaaS platform, including data models, APIs, and Stripe billing workflows.":
      "Architecture applicative pour une plateforme SaaS : modèles de données, API et flux de facturation Stripe.",
    "WWOOF · 2022–2023": "WWOOF · 2022–2023",
    "One platform, many countries": "Une plateforme, plusieurs pays",
    "Consolidated country sites into a single multilingual platform, migrating data with format conversion and cross-entity mapping.":
      "Consolidation des sites de chaque pays en une plateforme multilingue unique, avec migration des données, conversion des formats et correspondance entre entités.",
    "05 / Education": "05 / Formation",
    "Software Development Programme — C": "Programme de développement logiciel — C",
    "University of Rouen": "Université de Rouen",
    "Mathematics Studies": "Études de mathématiques",
    "French": "Français",
    "Native": "Langue maternelle",
    "English": "Anglais",
    "Fluent": "Courant",
    "Spanish": "Espagnol",
    "School level": "Niveau scolaire",
    "06 / Contact": "06 / Contact",
    "Let’s build something that has to be correct.": "Construisons quelque chose de fiable.",
    "Copy email": "Copier l’e-mail",
    "Email copied": "E-mail copié",
    "Built with vanilla HTML, CSS, and JavaScript. No trackers.":
      "Conçu en HTML, CSS et JavaScript. Sans traceurs.",
    "Software Engineer · Paris → Vancouver Island":
      "Ingénieur logiciel · Paris → Vancouver Island",
    "Eight years building software across backend services, APIs, databases, and data workflows. Comfortable with Python, Node.js, PostgreSQL, REST APIs, AWS, Docker, and Git-based CI/CD. I adapt the emphasis to backend, data, cloud, or full-stack roles.":
      "Huit ans d’expérience en développement logiciel : services backend, API, bases de données et flux de données. Je maîtrise Python, Node.js, PostgreSQL, les API REST, AWS, Docker et la CI/CD basée sur Git. Je mets l’accent selon le poste : backend, données, cloud ou full-stack.",
    "Eight years building Node.js APIs and the PostgreSQL-backed services behind them, with role-based access control, RAG/LLM workflows, and AWS/DevOps delivery. TypeScript and Python, Git-based CI/CD, and cloud infrastructure. Currently a backend engineer in banking.":
      "Huit ans d’expérience dans le développement d’API Node.js et de services reposant sur PostgreSQL, avec contrôle d’accès basé sur les rôles, flux RAG/LLM et livraison AWS/DevOps. TypeScript et Python, CI/CD basée sur Git et infrastructure cloud. Actuellement ingénieur backend dans la banque.",
    "Node.js · PostgreSQL · APIs": "Node.js · PostgreSQL · API",
    "AWS · DevOps · Git CI/CD": "AWS · DevOps · CI/CD Git",
    "Node.js, PostgreSQL, and APIs first.": "Node.js, PostgreSQL et les API d’abord.",
    "I build Node.js APIs and the PostgreSQL-backed services behind them. I care about systems that have to stay correct: APIs under load, migrations that cannot lose a row, and workflows that need to be explainable to the people auditing them. My current work in banking adds role-based access control, RAG/LLM workflows, and Git-based CI/CD to that foundation.":
      "Je développe des API Node.js et les services PostgreSQL qui les accompagnent. Je conçois des API capables de tenir la charge, des migrations sans perte de données et des processus explicables aux auditeurs. Mon travail actuel dans la banque complète cette base avec le contrôle d’accès basé sur les rôles, des flux RAG/LLM et une CI/CD basée sur Git.",
    "Building Node.js/TypeScript APIs backed by PostgreSQL, with role-based access control, RAG/LLM workflows, and AWS/Git CI/CD.":
      "Développement d’API Node.js/TypeScript reposant sur PostgreSQL, avec contrôle d’accès basé sur les rôles, flux RAG/LLM et CI/CD AWS/Git.",
    "Build and maintain backend services and REST APIs for internal systems, backed by PostgreSQL data models and clear API contracts.":
      "Conception et maintenance de services backend et d’API REST pour les systèmes internes, reposant sur des modèles de données PostgreSQL et des contrats d’API explicites.",
    "Enforce security, compliance, and data-integrity requirements through encryption and role-based access control for clustered access.":
      "Mise en œuvre des exigences de sécurité, de conformité et d’intégrité des données par le chiffrement et le contrôle d’accès basé sur les rôles pour les accès en cluster.",
    "Contribute to internal platforms and service integrations, including document search and quality checks.":
      "Contribution à des plateformes internes et à l’intégration de services, notamment la recherche documentaire et les contrôles de qualité.",
    "Collaborate with DevOps on AWS deployment workflows and Git-based CI/CD pipelines to improve service performance and release reliability.":
      "Collaboration avec l’équipe DevOps sur les déploiements AWS et les pipelines CI/CD basés sur Git afin d’améliorer les performances et la fiabilité des mises en production.",
    "Instrument services with logging, tracing, and monitoring to diagnose production issues across distributed systems.":
      "Instrumentation des services avec journaux, traces et supervision pour diagnostiquer les incidents de production dans des systèmes distribués.",
    "Node.js, PostgreSQL, APIs first.": "Node.js, PostgreSQL et les API d’abord.",
    "Node.js & APIs": "Node.js et API",
    "Role-based access control": "Contrôle d’accès basé sur les rôles",
    "Node.js APIs, PostgreSQL, and RAG/LLM": "API Node.js, PostgreSQL et RAG/LLM",
    "Node.js/TypeScript APIs backed by PostgreSQL, with role-based access control and RAG/LLM workflows for threat investigation.":
      "API Node.js/TypeScript reposant sur PostgreSQL, avec contrôle d’accès basé sur les rôles et flux RAG/LLM pour l’analyse des menaces.",
    "Software engineering across backend, data, and cloud.":
      "Ingénierie logicielle : backend, données et cloud.",
    "I build backend services and APIs in Python and Node.js and the PostgreSQL-backed systems behind them. I care about APIs under load, migrations that cannot lose a row, and workflows that need to be explainable to the people auditing them. My recent banking work adds security, data integrity, and Git-based CI/CD to that foundation.":
      "Je construis des services backend et des API en Python et Node.js, ainsi que les systèmes PostgreSQL qui les accompagnent. Je conçois des API capables de tenir la charge, des migrations sans perte de données et des processus explicables aux auditeurs. Mon travail récent dans la banque y ajoute la sécurité, l’intégrité des données et une CI/CD basée sur Git.",
    "I like small teams, clear interfaces, and leaving a codebase easier to test than I found it. I’m currently relocating from Paris to Vancouver Island and looking for a software, backend, data, or platform team with a real systems problem. The stack emphasis is adaptable: Python, Node.js, ingénierie des données, cloud, or full-stack.":
      "J’aime les petites équipes, les interfaces claires et les bases de code que je laisse plus faciles à tester que je ne les ai trouvées. Je quitte Paris pour Vancouver Island et je cherche une équipe logicielle, backend, données ou plateforme confrontée à un vrai défi système. Mes priorités techniques s’adaptent au poste : Python, Node.js, ingénierie des données, cloud ou full-stack.",
    "Building backend services and APIs with Python, Node.js, PostgreSQL, AWS, and Git CI/CD.":
      "Développement de services backend et d’API avec Python, Node.js, PostgreSQL, AWS et une CI/CD basée sur Git.",
    "Python · Node.js · REST APIs · PostgreSQL · AWS · Docker · CI/CD · Git":
      "Python · Node.js · API REST · PostgreSQL · AWS · Docker · CI/CD · Git",
    "Implemented API endpoints and unit tests.":
      "Mise en œuvre d’endpoints API et de tests unitaires.",
    "Built map-saving, multilingual management, and messaging/meeting workflows.":
      "Développement de la sauvegarde de cartes, de la gestion multilingue et des flux de messagerie et de réunions.",
    "Python · SQL · REST APIs · data migration · unit tests":
      "Python · SQL · API REST · migration de données · tests unitaires",
    "Designed the architecture end-to-end with the Product Owner, including data models, controllers, and APIs.":
      "Conception de l’architecture de bout en bout avec le Product Owner : modèles de données, contrôleurs et API.",
    "Led a small front-end/back-end team delivering a microservices application with Node.js, React, and PostgreSQL.":
      "Encadrement d’une petite équipe front-end et back-end autour d’une application microservices en Node.js, React et PostgreSQL.",
    "Integrated Stripe billing and developed back-office information systems.":
      "Intégration de la facturation Stripe et développement de systèmes d’information internes.",
    "Maintained AWS infrastructure and GitLab CI/CD automation.":
      "Maintenance de l’infrastructure AWS et automatisation CI/CD avec GitLab.",
    "Stack: Node.js · React · PostgreSQL · microservices · AWS · GitLab CI/CD":
      "Stack : Node.js · React · PostgreSQL · microservices · AWS · CI/CD GitLab",
    "Java · Android · REST API · SQL · PostgreSQL · RFID/NFC · blockchain":
      "Java · Android · API REST · SQL · PostgreSQL · RFID/NFC · blockchain",
    "Python & Backend": "Python et backend",
    "Distributed & Messaging": "Systèmes distribués et messagerie",
    "Data pipelines / ETL": "Flux de données / ETL",
    "Distributed systems": "Systèmes distribués",
    "Event-driven / messaging (transferable)": "Architecture événementielle / messagerie (transférable)",
    "Stack:": "Stack :",
  };

  const LOC = {
    en: {
      ca: {
        eyebrow: "Software Engineer · Paris → Vancouver Island",
        available: "Available after 3 months’ notice",
        relocate: "Relocating to Vancouver Island, BC",
        hybrid: "Open to hybrid Vancouver roles",
        base: "Paris → Vancouver Island",
        aboutP2:
          "I like small teams, clear interfaces, and leaving a codebase easier to test than I found it. I’m relocating from Paris to Vancouver Island and looking for a software, backend, data, or platform team with a real systems problem. The stack emphasis is adaptable: Python, Node.js, ingénierie des données, cloud, or full-stack.",
        asideSecond: "Relocating to Vancouver Island, BC.",
        asideThird: "Open to hybrid roles in Vancouver (2–3 remote days).",
        contactLede:
          "I’m relocating to Vancouver Island and available after three months’ notice. If you’re hiring for software, backend, API, platform, or data work — or just want to compare notes — my inbox is open.",
        availability:
          "Relocating to Vancouver Island, BC · available after 3 months’ notice",
      },
      fr: {
        eyebrow: "Software Engineer · Paris, France",
        available: "Available after 3 months’ notice",
        paris: "Living in Paris, France",
        base: "Paris, France",
        aboutP2:
          "I like small teams, clear interfaces, and leaving a codebase easier to test than I found it. I’m based in Paris and looking for a software, backend, data, or platform team with a real systems problem. The stack emphasis is adaptable: Python, Node.js, ingénierie des données, cloud, or full-stack.",
        asideSecond: "Based in Paris, France.",
        asideThird: "",
        contactLede:
          "I’m based in Paris and available after three months’ notice. If you’re hiring for software, backend, API, platform, or data work — or just want to compare notes — my inbox is open.",
        availability:
          "Based in Paris, France · available after 3 months’ notice",
      },
    },
    fr: {
      ca: {
        eyebrow: "Ingénieur logiciel · Paris → Vancouver Island",
        available: "Disponible après 3 mois de préavis",
        relocate: "Déménagement à Vancouver Island, C.-B.",
        hybrid: "Intéressé par les postes hybrides à Vancouver",
        base: "Paris → Vancouver Island",
        aboutP2:
          "J’aime les petites équipes, les interfaces claires et les bases de code que je laisse plus faciles à tester que je ne les ai trouvées. Je quitte Paris pour Vancouver Island et je cherche une équipe logicielle, backend, données ou plateforme confrontée à un vrai défi système. Mes priorités techniques s’adaptent au poste : Python, Node.js, ingénierie des données, cloud ou full-stack.",
        asideSecond: "Déménagement à Vancouver Island, C.-B.",
        asideThird: "Intéressé par les postes hybrides à Vancouver (2–3 jours à distance).",
        contactLede:
          "Je m’installe à Vancouver Island et je suis disponible après trois mois de préavis. Si vous recrutez pour du logiciel, du backend, des API, de la plateforme ou de la data — ou si vous souhaitez simplement échanger — ma boîte mail est ouverte.",
        availability:
          "Déménagement à Vancouver Island, C.-B. · disponible après 3 mois de préavis",
      },
      fr: {
        eyebrow: "Ingénieur logiciel · Paris, France",
        available: "Disponible après 3 mois de préavis",
        paris: "Je vis à Paris, France",
        base: "Paris, France",
        aboutP2:
          "J’aime les petites équipes, les interfaces claires et les bases de code que je laisse plus faciles à tester que je ne les ai trouvées. Je vis à Paris et je cherche une équipe logicielle, backend, données ou plateforme confrontée à un vrai défi système. Mes priorités techniques s’adaptent au poste : Python, Node.js, ingénierie des données, cloud ou full-stack.",
        asideSecond: "Je vis à Paris, France.",
        asideThird: "",
        contactLede:
          "Je vis à Paris et je suis disponible après trois mois de préavis. Si vous recrutez pour du logiciel, du backend, des API, de la plateforme ou de la data — ou si vous souhaitez simplement échanger — ma boîte mail est ouverte.",
        availability:
          "Je vis à Paris, France · disponible après 3 mois de préavis",
      },
    },

  };

  const META = {
    en: {
      title: "Thibaut Fontaine — Software Engineer | Backend, Data, Cloud",
      description:
        "Software engineer working across Python, Node.js, PostgreSQL, REST APIs, AWS, Docker, and data workflows.",
    },
    fr: {
      title: "Thibaut Fontaine — Ingénieur logiciel | Backend, Data, Cloud",
      description:
        "Ingénieur logiciel : Python, Node.js, PostgreSQL, API REST, AWS, Docker et flux de données.",
    },
  };

  const CA_ZONES = new Set([
    "America/Vancouver",
    "America/Edmonton",
    "America/Regina",
    "America/Winnipeg",
    "America/Toronto",
    "America/Montreal",
    "America/Halifax",
    "America/St_Johns",
    "America/Glace_Bay",
    "America/Moncton",
    "America/Goose_Bay",
    "America/Whitehorse",
    "America/Yellowknife",
    "America/Iqaluit",
    "America/Dawson",
    "America/Dawson_Creek",
    "America/Fort_Nelson",
    "America/Rainy_River",
    "America/Rankin_Inlet",
    "America/Resolute",
    "America/Swift_Current",
    "America/Thunder_Bay",
    "America/Nipigon",
    "America/Pangnirtung",
    "America/Coral_Harbour",
    "America/Atikokan",
    "America/Creston",
  ]);

  const params = new URLSearchParams(window.location.search);

  function detectLang() {
    const forced = (params.get("lang") || "").toLowerCase();
    if (forced === "fr" || forced === "en") return forced;
    try {
      const stored = localStorage.getItem(langKey);
      if (stored === "fr" || stored === "en") return stored;
    } catch (_) {
      /* ignore */
    }
    return (navigator.language || "").toLowerCase().startsWith("fr") ? "fr" : "en";
  }

  function detectLoc() {
    try {
      const stored = localStorage.getItem("tf-loc");
      if (stored === "ca" || stored === "fr") return stored;
    } catch (_) {
      /* ignore */
    }
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    if (CA_ZONES.has(zone)) return "ca";
    return "fr";
  }

  let currentLang = detectLang();
  let currentLoc = detectLoc();

  const originals = new Map();
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
      const parent = node.parentElement;
      if (parent && /^(SCRIPT|STYLE)$/.test(parent.tagName)) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    },
  });
  while (walker.nextNode()) {
    originals.set(walker.currentNode, walker.currentNode.nodeValue);
  }

  function setText(node, text) {
    const original = originals.get(node) || node.nodeValue;
    const lead = (original.match(/^\s*/) || [""])[0];
    const trail = (original.match(/\s*$/) || [""])[0];
    node.nodeValue = lead + text + trail;
  }

  function translate(lang) {
    for (const [node, original] of originals) {
      if (lang === "en") {
        node.nodeValue = original;
        continue;
      }
      const key = original.trim().replace(/\s+/g, " ");
      if (FR[key]) setText(node, FR[key]);
      else node.nodeValue = original;
    }
  }

  function applyLocation(lang, loc) {
    const copy = LOC[lang][loc];
    const heroEyebrow = document.querySelector(".hero .eyebrow");
    if (heroEyebrow) heroEyebrow.textContent = copy.eyebrow;

    const meta = document.querySelectorAll(".hero-meta li");
    if (meta[0]) meta[0].textContent = copy.available;
    if (meta[1]) {
      meta[1].hidden = false;
      meta[1].textContent = loc === "ca" ? copy.relocate : copy.paris;
    }
    if (meta[2]) {
      meta[2].hidden = loc !== "ca";
      if (loc === "ca") meta[2].textContent = copy.hybrid;
    }

    const base = document.querySelectorAll(".status-list dd")[3];
    if (base) base.textContent = copy.base;

    const aboutP2 = document.querySelector(".about-copy p:nth-of-type(2)");
    if (aboutP2) aboutP2.textContent = copy.aboutP2;

    const aside = document.querySelectorAll(".about-aside li");
    if (aside[1]) aside[1].textContent = copy.asideSecond;
    if (aside[2]) {
      aside[2].hidden = loc !== "ca";
      if (loc === "ca") aside[2].textContent = copy.asideThird;
    }

    const lede = document.querySelector(".contact-lede");
    if (lede) lede.textContent = copy.contactLede;

    const availability = document.querySelector(".availability");
    if (availability) availability.textContent = copy.availability;
  }

  function applyAria(lang) {
    const labels = {
      en: { menu: "Open menu", close: "Close menu", theme: "Switch theme", lang: "Switch language" },
      fr: { menu: "Ouvrir le menu", close: "Fermer le menu", theme: "Changer de thème", lang: "Changer de langue" },
    }[lang];
    if (menuButton) {
      const open = nav && nav.classList.contains("open");
      menuButton.setAttribute("aria-label", open ? labels.close : labels.menu);
    }
    if (themeButton) themeButton.setAttribute("aria-label", labels.theme);
    const langButton = document.getElementById("lang-toggle");
    if (langButton) langButton.setAttribute("aria-label", labels.lang);
  }

  function apply() {
    root.lang = currentLang;
    root.dataset.loc = currentLoc;
    translate(currentLang);
    applyLocation(currentLang, currentLoc);
    document.title = META[currentLang].title;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", META[currentLang].description);

    const langButton = document.getElementById("lang-toggle");
    if (langButton) langButton.textContent = currentLang === "fr" ? "EN" : "FR";
    const languageEyebrow = document.querySelectorAll("#education .eyebrow")[1];
    if (languageEyebrow) {
      languageEyebrow.textContent = currentLang === "fr" ? "Langues" : "Languages";
    }
    applyAria(currentLang);
  }

  const langButton = document.getElementById("lang-toggle");
  if (langButton) {
    langButton.addEventListener("click", () => {
      currentLang = currentLang === "fr" ? "en" : "fr";
      try {
        localStorage.setItem(langKey, currentLang);
      } catch (_) {
        /* ignore */
      }
      apply();
    });
  }

  apply();

  /* ------------------------------------------------------------------ */
  /* Passkey location override                                           */
  /* ------------------------------------------------------------------ */

  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    window.setTimeout(() => toast.classList.remove("show"), 2200);
  }

  let passBuffer = "";
  let passTimer = null;

  function submitPasskey() {
    const key = passBuffer.trim();
    if (key.length < 4) return;

    fetch("/api/unlock", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key }),
    })
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        if (!data || (data.loc !== "ca" && data.loc !== "fr")) return;
        passBuffer = "";
        try {
          localStorage.setItem("tf-loc", data.loc);
        } catch (_) {
          /* ignore */
        }
        currentLoc = data.loc;
        apply();
        showToast(currentLang === "fr" ? "Localisation définie" : "Location set");
      })
      .catch(() => {
        /* endpoint unavailable: keep the buffer and fail silently */
      });
  }

  document.addEventListener("keydown", (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey || event.repeat) return;
    const target = event.target;
    if (
      target &&
      (target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable)
    ) {
      return;
    }
    if (event.key === "Escape") {
      passBuffer = "";
      window.clearTimeout(passTimer);
      return;
    }
    if (event.key === "Enter") {
      window.clearTimeout(passTimer);
      if (passBuffer) submitPasskey();
      return;
    }
    if (event.key.length === 1 && /[a-z]/i.test(event.key)) {
      passBuffer = (passBuffer + event.key.toLowerCase()).slice(-24);
      window.clearTimeout(passTimer);
      passTimer = window.setTimeout(() => {
        if (passBuffer.length >= 6) submitPasskey();
      }, 700);
    }
  });

  /* ------------------------------------------------------------------ */
  /* Copy email + year                                                   */
  /* ------------------------------------------------------------------ */

  const copyButton = document.getElementById("copy-email");
  const toast = document.getElementById("toast");
  if (copyButton && toast) {
    copyButton.addEventListener("click", async () => {
      const email = "fontaine.t@protonmail.com";
      try {
        await navigator.clipboard.writeText(email);
        toast.textContent = currentLang === "fr" ? FR["Email copied"] : "Email copied";
      } catch (_) {
        toast.textContent = email;
      }
      toast.classList.add("show");
      window.setTimeout(() => toast.classList.remove("show"), 2200);
    });
  }

  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
