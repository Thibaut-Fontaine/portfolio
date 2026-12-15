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
    "Backend Engineer": "Ingénieur backend",
    "APIs · PostgreSQL · AWS": "API · PostgreSQL · AWS",
    "REST APIs · TypeScript · Python": "API REST · TypeScript · Python",
    "Core": "Stack",
    "years shipping software": "ans à livrer des logiciels",
    "companies, two countries": "entreprises, deux pays",
    "cloud platforms in production": "plateformes cloud en production",
    "languages spoken": "langues parlées",
    "01 / About": "01 / À propos",
    "Where APIs, data, and security meet.": "Là où les API, la data et la sécurité se rencontrent.",
    "I build APIs and the PostgreSQL-backed services behind them. I care about systems that have to stay correct: APIs under load, migrations that cannot lose a row, and workflows that need to be explainable to the people auditing them. My current work is in banking security, which is a good place to learn that the unglamorous parts — validation, access control, tests, logs — are the product.":
      "Je développe des API et les services adossés à PostgreSQL qui les accompagnent. Je tiens à des systèmes qui doivent rester corrects : des API sous charge, des migrations qui ne peuvent pas perdre une ligne, et des workflows qui doivent être explicables aux personnes qui les auditent. Mon travail actuel se situe dans la sécurité bancaire, un bon endroit pour apprendre que les parties ingrates — validation, contrôle d’accès, tests, logs — sont le produit.",
    "Building internal APIs and security services, plus RAG workflows for threat investigation.":
      "Développement d’API internes et de services de sécurité, ainsi que de workflows RAG pour l’investigation des menaces.",
    "02 / Experience": "02 / Expérience",
    "A decade of shipping, mostly close to the data.": "Une décennie à livrer, souvent au plus près de la donnée.",
    "Full-Stack Developer": "Développeur full-stack",
    "Full-Stack & Mobile Developer": "Développeur full-stack et mobile",
    "2023 — Present": "2023 — Aujourd’hui",
    "Internal APIs and security services, with encryption, RBAC, and data-integrity requirements.":
      "API internes et services de sécurité, avec chiffrement, RBAC et exigences d’intégrité des données.",
    "RAG and vectorisation workflows for AI-assisted threat investigation.":
      "Workflows RAG et de vectorisation pour l’investigation assistée par IA.",
    "Consolidated country sites into one multilingual platform.":
      "Consolidation des sites pays en une plateforme multilingue.",
    "Migrated disparate databases with format conversion and cross-entity mapping.":
      "Migration de bases hétérogènes avec conversion de formats et mapping inter-entités.",
    "Backend architecture, APIs, and microservices with Node.js, React, and PostgreSQL.":
      "Architecture backend, API et microservices avec Node.js, React et PostgreSQL.",
    "Blockchain data certification with Solidity/Web3; Stripe billing; AWS and GitLab CI/CD.":
      "Certification de données blockchain avec Solidity/Web3 ; facturation Stripe ; AWS et GitLab CI/CD.",
    "Android app in Java on a Node.js REST API and SQL database.":
      "Application Android en Java sur une API REST Node.js et une base SQL.",
    "RFID/NFC architecture and a smart-contract proof of concept for rail freight.":
      "Architecture RFID/NFC et proof of concept de smart contract pour le fret ferroviaire.",
    "03 / Skills": "03 / Compétences",
    "APIs first, then the data and cloud.": "Les API d’abord, puis la data et le cloud.",
    "APIs & Backend": "API et backend",
    "Data": "Données",
    "Cloud & DevOps": "Cloud et DevOps",
    "Languages": "Langues",
    "AI & Security": "IA et sécurité",
    "Frontend & other": "Frontend et autres",
    "Database architecture": "Architecture de bases de données",
    "Data migration": "Migration de données",
    "REST APIs": "API REST",
    "Backend architecture": "Architecture backend",
    "API testing": "Tests d’API",
    "Retrieval-augmented generation": "Génération augmentée par récupération (RAG)",
    "Application security": "Sécurité applicative",
    "04 / Selected work": "04 / Réalisations",
    "Three problems worth talking about.": "Trois problèmes qui valent la peine d’être racontés.",
    "BNP PARIBAS · 2024–NOW": "BNP PARIBAS · DEPUIS 2024",
    "Threat investigation, augmented": "Investigation des menaces, augmentée",
    "RAG and vectorisation over internal documentation to help investigators trace the origin of threats across three security levels.":
      "RAG et vectorisation sur la documentation interne pour aider les enquêteurs à retracer l’origine des menaces sur trois niveaux de sécurité.",
    "Vector search": "Recherche vectorielle",
    "DIGISTRE · 2020–2022": "DIGISTRE · 2020–2022",
    "Blockchain-backed certification": "Certification adossée à la blockchain",
    "Solidity and Web3 certification for subscription and payment workflows, with Stripe billing and PostgreSQL behind it.":
      "Certification Solidity et Web3 pour les workflows d’abonnement et de paiement, avec facturation Stripe et PostgreSQL derrière.",
    "WWOOF · 2022–2023": "WWOOF · 2022–2023",
    "One platform, many countries": "Une plateforme, plusieurs pays",
    "Consolidated country sites into a single multilingual platform, migrating data with format conversion and cross-entity mapping.":
      "Consolidation des sites pays en une plateforme multilingue unique, avec migration des données, conversion de formats et mapping inter-entités.",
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
    "Let’s build something that has to be correct.": "Construisons quelque chose qui doit être correct.",
    "Copy email": "Copier l’e-mail",
    "Email copied": "E-mail copié",
    "Built with vanilla HTML, CSS, and JavaScript. No trackers.":
      "Conçu avec HTML, CSS et JavaScript. Sans traqueurs.",
    "Backend engineer · Paris → Vancouver Island":
      "Ingénieur backend · Paris → Vancouver Island",
    "Eight years building Node.js APIs and the PostgreSQL-backed services behind them, with role-based access control, RAG/LLM workflows, and AWS/DevOps delivery. TypeScript and Python, Git-based CI/CD, and cloud infrastructure. Currently a backend engineer in banking.":
      "Huit ans à développer des API Node.js et les services adossés à PostgreSQL qui les accompagnent, avec contrôle d’accès basé sur les rôles, workflows RAG/LLM et livraison AWS/DevOps. TypeScript et Python, CI/CD basé sur Git et infrastructure cloud. Actuellement ingénieur backend dans la banque.",
    "Node.js · PostgreSQL · APIs": "Node.js · PostgreSQL · API",
    "AWS · DevOps · Git CI/CD": "AWS · DevOps · CI/CD Git",
    "Node.js, PostgreSQL, and APIs first.": "Node.js, PostgreSQL et les API d’abord.",
    "I build Node.js APIs and the PostgreSQL-backed services behind them. I care about systems that have to stay correct: APIs under load, migrations that cannot lose a row, and workflows that need to be explainable to the people auditing them. My current work in banking adds role-based access control, RAG/LLM workflows, and Git-based CI/CD to that foundation.":
      "Je développe des API Node.js et les services adossés à PostgreSQL qui les accompagnent. Je tiens à des systèmes qui doivent rester corrects : des API sous charge, des migrations qui ne peuvent pas perdre une ligne, et des workflows qui doivent être explicables aux personnes qui les auditent. Mon travail actuel dans la banque ajoute à cette base le contrôle d’accès basé sur les rôles, des workflows RAG/LLM et une CI/CD basée sur Git.",
    "Building Node.js/TypeScript APIs backed by PostgreSQL, with role-based access control, RAG/LLM workflows, and AWS/Git CI/CD.":
      "Développement d’API Node.js/TypeScript adossées à PostgreSQL, avec contrôle d’accès basé sur les rôles, workflows RAG/LLM et CI/CD AWS/Git.",
    "Build and maintain Node.js/TypeScript APIs for internal teams, backed by PostgreSQL data models and clear API contracts.":
      "Conception et maintenance d’API Node.js/TypeScript pour les équipes internes, adossées à des modèles de données PostgreSQL et à des contrats d’API explicites.",
    "Enforce security, compliance, and data-integrity requirements through encryption and role-based access control for clustered access.":
      "Application des exigences de sécurité, de conformité et d’intégrité des données via le chiffrement et le contrôle d’accès basé sur les rôles pour les accès clusterisés.",
    "Contribute to RAG/LLM-assisted threat investigation workflows over internal documentation, using vectorisation to trace the origins of threats.":
      "Contribution à des workflows d’investigation assistés par RAG/LLM sur la documentation interne, avec vectorisation pour retracer l’origine des menaces.",
    "Collaborate with DevOps on AWS deployment workflows and Git-based CI/CD pipelines to improve service performance and release reliability.":
      "Collaboration avec le DevOps sur les déploiements AWS et les pipelines CI/CD basés sur Git pour améliorer la performance et la fiabilité des releases.",
    "Investigate cross-service incidents and access issues across three security levels, using logs to resolve production problems.":
      "Investigation d’incidents multi-services et de problèmes d’accès sur trois niveaux de sécurité, avec analyse des logs pour résoudre les incidents de production.",
    "Node.js, PostgreSQL, APIs first.": "Node.js, PostgreSQL et les API d’abord.",
    "Node.js & APIs": "Node.js et API",
    "Role-based access control": "Contrôle d’accès basé sur les rôles",
    "Node.js APIs, PostgreSQL, and RAG/LLM": "API Node.js, PostgreSQL et RAG/LLM",
    "Node.js/TypeScript APIs backed by PostgreSQL, with role-based access control and RAG/LLM workflows for threat investigation.":
      "API Node.js/TypeScript adossées à PostgreSQL, avec contrôle d’accès basé sur les rôles et workflows RAG/LLM pour l’investigation des menaces.",
    "Eight years building backend services in Python and Node.js, with PostgreSQL, REST APIs, AWS, Docker, and data pipelines. Recent work includes RAG/LLM threat detection, role-based access control, and Git-based CI/CD. I adapt the emphasis to backend, data, cloud, or full-stack roles.":
      "Huit ans à construire des services backend en Python et Node.js, avec PostgreSQL, API REST, AWS, Docker et des pipelines de données. Mon travail récent inclut la détection de menaces avec RAG/LLM, le contrôle d’accès basé sur les rôles et une CI/CD basée sur Git. J’adapte l’accent selon les rôles backend, data, cloud ou full-stack.",
    "REST APIs · AWS · data pipelines": "API REST · AWS · pipelines de données",
    "Backend, data, and cloud across Python and Node.js.":
      "Backend, data et cloud avec Python et Node.js.",
    "I build backend services in Python and Node.js and the PostgreSQL-backed systems behind them. I care about APIs under load, migrations that cannot lose a row, and workflows that need to be explainable to the people auditing them. My current banking work adds role-based access control, RAG/LLM threat detection, and Git-based CI/CD to that foundation.":
      "Je construis des services backend en Python et Node.js et les systèmes adossés à PostgreSQL qui les accompagnent. Je tiens à des API sous charge, des migrations qui ne peuvent pas perdre une ligne, et des workflows explicables aux personnes qui les auditent. Mon travail actuel dans la banque y ajoute le contrôle d’accès basé sur les rôles, la détection de menaces RAG/LLM et une CI/CD basée sur Git.",
    "I like small teams, clear interfaces, and leaving a codebase easier to test than I found it. I’m currently relocating from Paris to Vancouver Island and looking for a backend, data, or platform team with a real systems problem. The stack emphasis is adaptable: Python, Node.js, data engineering, cloud, or full-stack.":
      "J’aime les petites équipes, les interfaces claires, et laisser un code plus facile à tester que je ne l’ai trouvé. Je m’installe actuellement de Paris à Vancouver Island et je cherche une équipe backend, data ou plateforme avec un vrai problème système. L’accent technologique est adaptable : Python, Node.js, data engineering, cloud ou full-stack.",
    "Building Python/Node.js backend services with PostgreSQL, APIs, AWS, data pipelines, and Git CI/CD.":
      "Développement de services backend Python/Node.js avec PostgreSQL, API, AWS, pipelines de données et CI/CD Git.",
    "Contribute to Python-based RAG/LLM-assisted threat detection and investigation workflows over internal documentation, using vectorisation to trace the origins of threats.":
      "Contribution à des workflows Python de détection et d’investigation des menaces assistés par RAG/LLM sur la documentation interne, avec vectorisation pour retracer l’origine des menaces.",
    "Stack: Python · Node.js/TypeScript · PostgreSQL · AWS · RAG/LLM · RBAC · Git CI/CD":
      "Stack : Python · Node.js/TypeScript · PostgreSQL · AWS · RAG/LLM · RBAC · CI/CD Git",
    "Implemented API endpoints and unit tests.":
      "Implémentation d’endpoints API et de tests unitaires.",
    "Built map-saving, multilingual management, and messaging/meeting workflows.":
      "Développement de fonctionnalités de sauvegarde de cartes, de gestion multilingue et de workflows de messagerie et de réunions.",
    "Stack: Node.js · React · PostgreSQL/SQL · REST APIs · data migration":
      "Stack : Node.js · React · PostgreSQL/SQL · API REST · migration de données",
    "Designed the architecture end-to-end with the Product Owner, including data models, controllers, and APIs.":
      "Conception de l’architecture de bout en bout avec le Product Owner, incluant les modèles de données, les contrôleurs et les API.",
    "Led a small front-end/back-end team delivering a microservices application with Node.js, React, and PostgreSQL.":
      "Encadrement d’une petite équipe front-end/back-end livrant une application microservices avec Node.js, React et PostgreSQL.",
    "Integrated Stripe billing and developed back-office information systems.":
      "Intégration de la facturation Stripe et développement de systèmes d’information back-office.",
    "Maintained AWS infrastructure and GitLab CI/CD automation.":
      "Maintenance de l’infrastructure AWS et de l’automatisation CI/CD GitLab.",
    "Stack: Node.js · React · PostgreSQL · microservices · AWS · GitLab CI/CD":
      "Stack : Node.js · React · PostgreSQL · microservices · AWS · CI/CD GitLab",
    "Stack: Java · Android · Node.js REST API · SQL · React · PostgreSQL":
      "Stack : Java · Android · API REST Node.js · SQL · React · PostgreSQL",
    "Python & Backend": "Python et backend",
    "Distributed & Messaging": "Systèmes distribués et messagerie",
    "Data pipelines / ETL": "Pipelines de données / ETL",
    "Distributed systems": "Systèmes distribués",
    "Event-driven / messaging (transferable)": "Événementiel / messagerie (transférable)",
    "Threat detection": "Détection de menaces",
    "Python, Node.js, PostgreSQL, and RAG/LLM": "Python, Node.js, PostgreSQL et RAG/LLM",
    "Python and Node.js/TypeScript services backed by PostgreSQL, with role-based access control and RAG/LLM workflows for threat detection and investigation.":
      "Services Python et Node.js/TypeScript adossés à PostgreSQL, avec contrôle d’accès basé sur les rôles et workflows RAG/LLM pour la détection et l’investigation des menaces.",
    "Stack:": "Stack :",
  };

  const LOC = {
    en: {
      ca: {
        eyebrow: "Backend engineer · Paris → Vancouver Island",
        available: "Available after 3 months’ notice",
        relocate: "Relocating to Vancouver Island, BC",
        hybrid: "Open to hybrid Vancouver roles",
        base: "Paris → Vancouver Island",
        aboutP2:
          "I like small teams, clear interfaces, and leaving a codebase easier to test than I found it. I’m relocating from Paris to Vancouver Island and looking for a backend, data, or platform team with a real systems problem. The stack emphasis is adaptable: Python, Node.js, data engineering, cloud, or full-stack.",
        asideSecond: "Relocating to Vancouver Island, BC.",
        asideThird: "Open to hybrid roles in Vancouver (2–3 remote days).",
        contactLede:
          "I’m relocating to Vancouver Island and available after three months’ notice. If you’re hiring for backend, API, platform, or data work — or just want to compare notes — my inbox is open.",
        availability:
          "Relocating to Vancouver Island, BC · available after 3 months’ notice",
      },
      fr: {
        eyebrow: "Backend engineer · Paris, France",
        available: "Available after 3 months’ notice",
        paris: "Living in Paris, France",
        base: "Paris, France",
        aboutP2:
          "I like small teams, clear interfaces, and leaving a codebase easier to test than I found it. I’m based in Paris and looking for a backend, data, or platform team with a real systems problem. The stack emphasis is adaptable: Python, Node.js, data engineering, cloud, or full-stack.",
        asideSecond: "Based in Paris, France.",
        asideThird: "",
        contactLede:
          "I’m based in Paris and available after three months’ notice. If you’re hiring for backend, API, platform, or data work — or just want to compare notes — my inbox is open.",
        availability:
          "Based in Paris, France · available after 3 months’ notice",
      },
    },
    fr: {
      ca: {
        eyebrow: "Ingénieur backend · Paris → Vancouver Island",
        available: "Disponible après 3 mois de préavis",
        relocate: "Installation à Vancouver Island, C.-B.",
        hybrid: "Ouvert aux postes hybrides à Vancouver",
        base: "Paris → Vancouver Island",
        aboutP2:
          "J’aime les petites équipes, les interfaces claires, et laisser un code plus facile à tester que je ne l’ai trouvé. Je m’installe de Paris à Vancouver Island et je cherche une équipe backend, data ou plateforme avec un vrai problème système. L’accent technologique est adaptable : Python, Node.js, data engineering, cloud ou full-stack.",
        asideSecond: "Installation à Vancouver Island, C.-B.",
        asideThird: "Ouvert aux postes hybrides à Vancouver (2–3 jours à distance).",
        contactLede:
          "Je m’installe à Vancouver Island et je suis disponible après trois mois de préavis. Si vous recrutez pour du backend, des API, de la plateforme ou de la data — ou si vous voulez simplement échanger — ma boîte est ouverte.",
        availability:
          "Installation à Vancouver Island, C.-B. · disponible après 3 mois de préavis",
      },
      fr: {
        eyebrow: "Ingénieur backend · Paris, France",
        available: "Disponible après 3 mois de préavis",
        paris: "Basé à Paris, France",
        base: "Paris, France",
        aboutP2:
          "J’aime les petites équipes, les interfaces claires, et laisser un code plus facile à tester que je ne l’ai trouvé. Je suis basé à Paris et je cherche une équipe backend, data ou plateforme avec un vrai problème système. L’accent technologique est adaptable : Python, Node.js, data engineering, cloud ou full-stack.",
        asideSecond: "Basé à Paris, France.",
        asideThird: "",
        contactLede:
          "Je suis basé à Paris et je suis disponible après trois mois de préavis. Si vous recrutez pour du backend, des API, de la plateforme ou de la data — ou si vous voulez simplement échanger — ma boîte est ouverte.",
        availability:
          "Basé à Paris, France · disponible après 3 mois de préavis",
      },
    },

  };

  const META = {
    en: {
      title: "Thibaut Fontaine — Backend Engineer | Python, Node.js, PostgreSQL, AWS",
      description:
        "Backend engineer across Python, Node.js, PostgreSQL, APIs, AWS, Docker, data pipelines, and React. Current work includes RAG/LLM threat detection.",
    },
    fr: {
      title: "Thibaut Fontaine — Ingénieur backend | Python, Node.js, PostgreSQL, AWS",
      description:
        "Ingénieur backend : Python, Node.js, PostgreSQL, API, AWS, Docker, pipelines de données et React. Travail actuel incluant la détection de menaces par RAG/LLM.",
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
    if (/-CA$/i.test(navigator.language || "")) return "ca";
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
