export type Language = "en" | "fr" | "ar";

export interface ProjectTranslation {
  slug: string;
  title: string;
  category: string;
  year: string;
  description: string;
  stack: string[];
  featuredPoint: string;
  image: string;
  caseStudyUrl?: string;
  liveUrl?: string;
  featured?: boolean;
}

export interface ServiceTranslation {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  duration: string;
  startingPrice: string;
}

export interface SkillGroupTranslation {
  title: string;
  description: string;
  skills: string[];
}

export interface TranslationContent {
  nav: {
    work: string;
    services: string;
    about: string;
    process: string;
    stack: string;
    contact: string;
    cta: string;
    mobileCta: string;
    openMenu: string;
    closeMenu: string;
    languageLabel: string;
    backToTop: string;
    switchToLight: string;
    switchToDark: string;
  };
  social: {
    instagramLabel: string;
    instagramAria: string;
    facebookLabel: string;
    facebookPending: string;
    linkedinLabel: string;
    linkedinPending: string;
    githubLabel: string;
    githubAria: string;
    pendingBadge: string;
  };
  footer: {
    copyright: string;
    scrollToTop: string;
  };
  hero: {
    availableBadge: string;
    roleBadge: string;
    titlePrefix: string;
    titleHighlight: string;
    description: string;
    ctaPrimary: string;
    ctaSecondary: string;
    repliesTime: string;
    languages: string;
    stats: { label: string; value: string }[];
    visual: {
      role: string;
      online: string;
      location: string;
      codeFocus: string;
      codeArch: string;
      codePerf: string;
      buildReady: string;
      more: string;
      conversionTitle: string;
      conversionSub: string;
      engineeringTitle: string;
      scaleTitle: string;
    };
  };
  whyHireMe: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    titleHighlight: string;
    leadText: string;
    leadQuestion: string;
    subText: string;
    reasons: { title: string; description: string }[];
  };
  work: {
    eyebrow: string;
    titleLine1: string;
    titleHighlight: string;
    leadText: string;
    viewAll: string;
    caseStudy: string;
    liveDemo: string;
    keyFeature: string;
    privateProject: string;
    privateProjectBadge: string;
    auto: string;
    paused: string;
    pauseAutoplay: string;
    startAutoplay: string;
    previousProject: string;
    nextProject: string;
    carouselAriaLabel: string;
  };
  services: {
    eyebrow: string;
    titleLine1: string;
    titleHighlight: string;
    detailedPricing: string;
  };
  about: {
    eyebrow: string;
    titleLine1: string;
    titleHighlight: string;
    imageAlt: string;
    p1: string;
    p2: string;
    principles: { label: string; desc: string }[];
  };
  process: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: { number: string; title: string; description: string }[];
  };
  stack: {
    eyebrow: string;
    titleLine1: string;
    titleHighlight: string;
    leadText: string;
  };
  contact: {
    eyebrow: string;
    titleLine1: string;
    titleHighlight: string;
    leadText: string;
    whatsappCta: string;
    whatsappUrl: string;
    emailLabel: string;
    locationLabel: string;
    locationValue: string;
    socialLabel: string;
  };
  projectsPage: {
    eyebrow: string;
    titleLine1: string;
    titleHighlight: string;
    titleSuffix: string;
    leadText: string;
    countSuffix: string;
    filterAll: string;
    filterEcommerce: string;
    filterBusinessSystems: string;
    filterWebApplications: string;
    filterEducation: string;
    filterPortfolio: string;
    noProjectsTitle: string;
    noProjectsDesc: string;
    resetFilter: string;
    filterAriaLabel: string;
    ctaEyebrow: string;
    ctaTitleLine1: string;
    ctaTitleHighlight: string;
    ctaButton: string;
  };
  caseStudy: {
    backToAll: string;
    visitLive: string;
    exploreCaseStudy: string;
    heroCaption: string;
    productionVerified: string;
    sectionOverview: string;
    overviewTitle: string;
    primaryObjective: string;
    targetAudience: string;
    technicalSpecs: string;
    systemVersion: string;
    sectionChallenge: string;
    sectionSolution: string;
    sectionArchitecture: string;
    keyDecisions: string;
    sectionFeatures: string;
    featuresTitle: string;
    featuresSubtitle: string;
    statusTarget: string;
    statusCompleted: string;
    sectionProcess: string;
    processTitle: string;
    processSubtitle: string;
    sectionShowcase: string;
    nextProject: string;
    allProjects: string;
    viewProject: string;
    returnToAll: string;
  };
  notFound: {
    badge: string;
    title: string;
    description: string;
    allProjects: string;
    returnHome: string;
  };
  pwa: {
    installApp: string;
    installAppAria: string;
    installOnIOS: string;
    iosModalTitle: string;
    iosModalSubtitle: string;
    iosStep1: string;
    iosStep2: string;
    iosClose: string;
    offlineBadge: string;
    offlineBanner: string;
    offlineTitle: string;
    offlineDescription: string;
    retryConnection: string;
    backHome: string;
    updateTitle: string;
    updateButton: string;
    dismissButton: string;
  };
}

export const translations: Record<Language, TranslationContent> = {
  en: {
    nav: {
      work: "Work",
      services: "Services",
      about: "About",
      process: "Process",
      stack: "Stack",
      contact: "Contact",
      cta: "Let's talk →",
      mobileCta: "Let's talk about your project",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      languageLabel: "Language",
      backToTop: "Moh Dev - Back to top",
      switchToLight: "Switch to Light Mode",
      switchToDark: "Switch to Dark Mode",
    },
    social: {
      instagramLabel: "Instagram",
      instagramAria: "Moh Dev on Instagram (opens in a new tab)",
      facebookLabel: "Facebook",
      facebookPending: "Facebook — profile URL pending",
      linkedinLabel: "LinkedIn",
      linkedinPending: "LinkedIn — profile URL pending",
      githubLabel: "GitHub",
      githubAria: "Moh Dev on GitHub (opens in a new tab)",
      pendingBadge: "Soon",
    },
    footer: {
      copyright: "© 2026 Mohamed Hadou (Moh Dev). All rights reserved.",
      scrollToTop: "Scroll to top",
    },
    hero: {
      availableBadge: "Available for new projects",
      roleBadge: "Full-Stack Developer — Algeria / Remote",
      titlePrefix: "I build websites that turn visitors into",
      titleHighlight: "clients",
      description:
        "I'm Mohamed, an independent Full-Stack web developer based in Algeria. I build fast websites, online stores, and custom web applications designed around your customers — clear, reliable, and easy to run.",
      ctaPrimary: "Start a project",
      ctaSecondary: "See my work",
      repliesTime: "Replies within 24h",
      languages: "EN · FR · الدارجة",
      stats: [
        { label: "Projects shipped", value: "8+" },
        { label: "Core services", value: "6" },
        { label: "Max response", value: "24h" },
      ],
      visual: {
        role: "Full-Stack Web Developer",
        online: "Available",
        location: "Algeria · Remote",
        codeFocus: '"real clients"',
        codeArch: '"maintainable"',
        codePerf: '"4G-ready"',
        buildReady: "Production build ready",
        more: "+ more",
        conversionTitle: "Built for action",
        conversionSub: "clear offers & flow",
        engineeringTitle: "Engineering",
        scaleTitle: "Built to last",
      },
    },
    whyHireMe: {
      eyebrow: "Why businesses work with me",
      titleLine1: "More than a website.",
      titleLine2: "A tool built to",
      titleHighlight: "bring real business.",
      leadText: "A good-looking site isn't enough on its own. Every page I build answers one simple question:",
      leadQuestion: "will this help you get contacted, booked, or paid?",
      subText:
        "Fast loading on mobile, clear calls to action, WhatsApp integration, cash-on-delivery checkout, and solid SEO — tailored to how people actually buy.",
      reasons: [
        {
          title: "Structured to convert",
          description:
            "Clear offers, honest messaging, and contact or order buttons placed right where visitors are ready to act.",
        },
        {
          title: "Fast on real phones",
          description:
            "Built to load quickly on everyday smartphones and standard 4G connections, without heavy scripts slowing things down.",
        },
        {
          title: "Simple to manage",
          description:
            "Whether on WordPress/WooCommerce or custom code, your team can update products, prices, and orders without hassle.",
        },
        {
          title: "Direct communication",
          description:
            "You work straight with the developer building your project. Clear scope, realistic timelines, and no agency runaround.",
        },
      ],
    },
    work: {
      eyebrow: "Selected Work",
      titleLine1: "Real projects.",
      titleHighlight: "Built for real businesses.",
      leadText:
        "No filler templates or demo clones. Every project below solves a concrete operational or sales need.",
      viewAll: "View all projects",
      caseStudy: "Case Study",
      liveDemo: "Live Site",
      keyFeature: "Key highlight",
      privateProject: "Private Personal Project",
      privateProjectBadge: "Private Project",
      auto: "Auto",
      paused: "Paused",
      pauseAutoplay: "Pause autoplay",
      startAutoplay: "Start autoplay",
      previousProject: "Previous project",
      nextProject: "Next project",
      carouselAriaLabel: "Featured projects showcase",
    },
    services: {
      eyebrow: "Services",
      titleLine1: "What I can build",
      titleHighlight: "for your business.",
      detailedPricing: "Starting rates",
    },
    about: {
      eyebrow: "About Me",
      titleLine1: "A developer who thinks about",
      titleHighlight: "your business first.",
      imageAlt: "Mohamed — Full-Stack Web Developer",
      p1: "I'm Mohamed, an independent Full-Stack web developer based in Algeria. I'm continuously sharpening my full-stack engineering skills while delivering real websites, online stores, and business tools for clients on the ground.",
      p2: "Writing code is only half the job. I take the time to understand your customers, your delivery or sales workflow, and what holds people back from ordering — so the site actually brings more inquiries and smoother sales.",
      principles: [
        { label: "Business-focused", desc: "Every feature serves a clear goal." },
        { label: "Clean UI & UX", desc: "Readable, structured, mobile-first." },
        { label: "Maintainable code", desc: "Easy to extend and hand over." },
        { label: "Modern stack", desc: "Next.js, Node.js, PostgreSQL." },
      ],
    },
    process: {
      eyebrow: "How I Work",
      title: "From first call to launch.",
      subtitle: "A straightforward process so you always know what is being built and when it goes live.",
      steps: [
        {
          number: "01",
          title: "Understand",
          description:
            "We discuss your business, your customers, and what the website needs to accomplish before any design or code starts.",
        },
        {
          number: "02",
          title: "Plan",
          description:
            "I map out the pages, key features, order or contact flow, and the best technical stack for your budget.",
        },
        {
          number: "03",
          title: "Build",
          description:
            "I design and develop the site or application with clean, responsive, and dependable code.",
        },
        {
          number: "04",
          title: "Test & Refine",
          description:
            "Everything is tested across phones, tablets, and real connections to make sure forms, orders, and speeds are solid.",
        },
        {
          number: "05",
          title: "Launch & Handover",
          description:
            "We put your project online, connect tracking or domains, and walk you through managing it day to day.",
        },
      ],
    },
    stack: {
      eyebrow: "Tech Stack",
      titleLine1: "Tools I rely on",
      titleHighlight: "every day.",
      leadText:
        "A practical stack focused on modern web applications, reliable backends, and local e-commerce workflows.",
    },
    contact: {
      eyebrow: "Get in Touch",
      titleLine1: "Have a project in mind?",
      titleHighlight: "Let's build it properly.",
      leadText:
        "Need a business website, a cash-on-delivery online store, a custom WordPress system, or a dedicated web app? Send a message and let's discuss what fits best.",
      whatsappCta: "Message me on WhatsApp",
      whatsappUrl:
        "https://wa.me/213794298501?text=Hello%20Mohamed%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project.",
      emailLabel: "EMAIL",
      locationLabel: "BASED IN",
      locationValue: "Algeria · Available locally & remotely",
      socialLabel: "SOCIAL",
    },
    projectsPage: {
      eyebrow: "Projects",
      titleLine1: "Work that",
      titleHighlight: "shipped",
      titleSuffix: "& delivers",
      leadText:
        "Websites, online stores, and custom web applications built for real businesses, teams, and day-to-day operations.",
      countSuffix: "Projects",
      filterAll: "All Projects",
      filterEcommerce: "E-Commerce",
      filterBusinessSystems: "Business Systems",
      filterWebApplications: "Web Applications",
      filterEducation: "Education / LMS",
      filterPortfolio: "Portfolio",
      noProjectsTitle: "No projects found",
      noProjectsDesc: "No projects match this category right now.",
      resetFilter: "Show all projects",
      filterAriaLabel: "Filter projects by category",
      ctaEyebrow: "Ready to start?",
      ctaTitleLine1: "Let's build something",
      ctaTitleHighlight: "useful for your business.",
      ctaButton: "Start a conversation",
    },
    caseStudy: {
      backToAll: "Back to all projects",
      visitLive: "Visit Live Platform",
      exploreCaseStudy: "Explore Case Study",
      heroCaption: "DARNA Architecture: Management Dashboard & Responsive Surfaces",
      productionVerified: "Production Verified",
      sectionOverview: "Section B • Overview",
      overviewTitle: "System Purpose & Target Audience",
      primaryObjective: "Primary Objective",
      targetAudience: "Target Audience & Users",
      technicalSpecs: "Technical Specifications",
      systemVersion: "SYSTEM V1.0",
      sectionChallenge: "Section C • The Challenge",
      sectionSolution: "Section D • The Solution",
      sectionArchitecture: "Section E • Technical Architecture",
      keyDecisions: "Key Architectural Decisions & Trade-Offs",
      sectionFeatures: "Section F • Key Features & Status",
      featuresTitle: "Key Architectural Features & Readiness",
      featuresSubtitle:
        "A transparent breakdown of system capabilities, distinguishing completed production features from architectural targets.",
      statusTarget: "Architectural Target",
      statusCompleted: "Completed in Production",
      sectionProcess: "Section G • Engineering Process",
      processTitle: "Engineering & Delivery Roadmap",
      processSubtitle:
        "The step-by-step process used to turn local operational requirements into a reliable production system.",
      sectionShowcase: "Section H • Visual Showcase",
      nextProject: "Next Project",
      allProjects: "All Projects",
      viewProject: "View Project",
      returnToAll: "Return to all projects",
    },
    notFound: {
      badge: "404 — Not Found",
      title: "Page or Project Not Found",
      description: "The page or case study you are looking for doesn't exist or may have been moved.",
      allProjects: "All Projects",
      returnHome: "Back Home",
    },
    pwa: {
      installApp: "Install App",
      installAppAria: "Install Moh Dev as an app",
      installOnIOS: "Add to Home",
      iosModalTitle: "Install Moh Dev on iPhone / iPad",
      iosModalSubtitle: "Add the portfolio to your home screen for a fast standalone experience.",
      iosStep1: "Tap the Share button in Safari's navigation bar.",
      iosStep2: "Scroll down and tap \"Add to Home Screen\".",
      iosClose: "Got it",
      offlineBadge: "Offline Mode",
      offlineBanner: "You are offline — showing cached content.",
      offlineTitle: "You are currently offline",
      offlineDescription:
        "This page hasn't been cached yet. Reconnect to the internet to load new pages, external links, or contact options. Previously cached pages remain available.",
      retryConnection: "Try again",
      backHome: "Back home",
      updateTitle: "A new version of Moh Dev is ready.",
      updateButton: "Update",
      dismissButton: "Later",
    },
  },

  fr: {
    nav: {
      work: "Projets",
      services: "Services",
      about: "À propos",
      process: "Méthode",
      stack: "Technologies",
      contact: "Contact",
      cta: "Discutons-en →",
      mobileCta: "Parler de votre projet",
      openMenu: "Ouvrir le menu",
      closeMenu: "Fermer le menu",
      languageLabel: "Langue",
      backToTop: "Moh Dev - Haut de page",
      switchToLight: "Passer en mode clair",
      switchToDark: "Passer en mode sombre",
    },
    social: {
      instagramLabel: "Instagram",
      instagramAria: "Moh Dev sur Instagram (nouvel onglet)",
      facebookLabel: "Facebook",
      facebookPending: "Facebook — lien en attente",
      linkedinLabel: "LinkedIn",
      linkedinPending: "LinkedIn — lien en attente",
      githubLabel: "GitHub",
      githubAria: "Moh Dev sur GitHub (nouvel onglet)",
      pendingBadge: "Bientôt",
    },
    footer: {
      copyright: "© 2026 Mohamed Hadou (Moh Dev). Tous droits réservés.",
      scrollToTop: "Haut de page",
    },
    hero: {
      availableBadge: "Disponible pour nouveaux projets",
      roleBadge: "Développeur Full-Stack — Algérie / À distance",
      titlePrefix: "Je crée des sites web qui transforment vos visiteurs en",
      titleHighlight: "clients",
      description:
        "Je suis Mohamed, développeur web Full-Stack basé en Algérie. Je conçois des sites professionnels, des boutiques en ligne et des applications sur mesure — rapides, claires et pensées pour soutenir concrètement votre activité.",
      ctaPrimary: "Lancer un projet",
      ctaSecondary: "Voir mes réalisations",
      repliesTime: "Réponse sous 24h",
      languages: "FR · EN · الدارجة",
      stats: [
        { label: "Projets livrés", value: "8+" },
        { label: "Pôles de services", value: "6" },
        { label: "Délai de réponse", value: "24h" },
      ],
      visual: {
        role: "Développeur Web Full-Stack",
        online: "Disponible",
        location: "Algérie · À distance",
        codeFocus: '"clients réels"',
        codeArch: '"maintenable"',
        codePerf: '"optimisé 4G"',
        buildReady: "Prêt pour la production",
        more: "+ autres",
        conversionTitle: "Orienté action",
        conversionSub: "parcours & clarté",
        engineeringTitle: "Architecture",
        scaleTitle: "Conçu pour durer",
      },
    },
    whyHireMe: {
      eyebrow: "Pourquoi travailler avec moi",
      titleLine1: "Plus qu'une vitrine.",
      titleLine2: "Un outil conçu pour",
      titleHighlight: "développer vos ventes.",
      leadText: "Un beau design ne suffit pas. Chaque page que je développe répond à une question précise :",
      leadQuestion: "est-ce que ce site va vous apporter des appels, des réservations ou des commandes ?",
      subText:
        "Chargement rapide sur mobile, boutons d'action visibles, contact WhatsApp, paiement à la livraison (COD) et référencement naturel — adaptés au marché algérien.",
      reasons: [
        {
          title: "Pensé pour convaincre",
          description:
            "Des offres lisibles, un discours direct et des points de contact placés là où vos clients décident d'agir.",
        },
        {
          title: "Rapide sur mobile et 4G",
          description:
            "Optimisé pour les smartphones courants et les connexions 4G locales, afin qu'aucun visiteur ne quitte la page par lenteur.",
        },
        {
          title: "Facile à gérer au quotidien",
          description:
            "Sous WordPress/WooCommerce ou en développement sur mesure, vous gérez vos produits, tarifs et commandes en toute autonomie.",
        },
        {
          title: "Échange direct et transparent",
          description:
            "Vous discutez directement avec la personne qui code votre projet. Périmètre clair, délais réalistes et zéro intermédiaire.",
        },
      ],
    },
    work: {
      eyebrow: "Réalisations",
      titleLine1: "Des projets concrets.",
      titleHighlight: "Une vraie valeur métier.",
      leadText:
        "Aucun modèle générique. Chaque réalisation ci-dessous répond à un besoin réel de vente, de gestion ou de visibilité.",
      viewAll: "Voir tous les projets",
      caseStudy: "Étude de cas",
      liveDemo: "Voir le site",
      keyFeature: "Point fort",
      privateProject: "Projet personnel privé",
      privateProjectBadge: "Projet privé",
      auto: "Auto",
      paused: "En pause",
      pauseAutoplay: "Mettre en pause",
      startAutoplay: "Reprendre le défilement",
      previousProject: "Projet précédent",
      nextProject: "Projet suivant",
      carouselAriaLabel: "Carrousel des projets principaux",
    },
    services: {
      eyebrow: "Services",
      titleLine1: "Ce que je peux réaliser",
      titleHighlight: "pour votre entreprise.",
      detailedPricing: "Tarifs indicatifs",
    },
    about: {
      eyebrow: "À propos",
      titleLine1: "Un développeur avec une vraie",
      titleHighlight: "vision commerciale.",
      imageAlt: "Mohamed — Développeur Web Full-Stack",
      p1: "Je suis Mohamed, développeur web Full-Stack indépendant en Algérie. Je perfectionne continuellement mon expertise technique tout en accompagnant des entreprises et commerçants locaux avec des sites et boutiques opérationnels.",
      p2: "Mon rôle ne s'arrête pas au code. Je cherche d'abord à comprendre vos clients, votre organisation et votre façon de vendre, afin de livrer une plateforme qui génère plus de demandes et simplifie vos commandes.",
      principles: [
        { label: "Orienté résultats", desc: "Chaque choix technique sert votre activité." },
        { label: "Soin UI/UX", desc: "Des interfaces claires, modernes et lisibles." },
        { label: "Code propre", desc: "Structuré pour évoluer sereinement." },
        { label: "Stack moderne", desc: "Next.js, Node.js, PostgreSQL." },
      ],
    },
    process: {
      eyebrow: "Méthode de travail",
      title: "De l'idée jusqu'à la mise en ligne.",
      subtitle: "Un déroulement clair par étapes pour transformer votre besoin en un outil fiable et prêt à servir vos clients.",
      steps: [
        {
          number: "01",
          title: "Analyse",
          description:
            "Échange sur votre activité, vos clients cibles et vos objectifs avant de rédiger la moindre ligne de code.",
        },
        {
          number: "02",
          title: "Architecture",
          description:
            "Définition de l'arborescence, des fonctionnalités clés, du parcours client et des choix techniques adaptés.",
        },
        {
          number: "03",
          title: "Développement",
          description:
            "Conception et programmation de votre site ou application avec un code propre, réactif et durable.",
        },
        {
          number: "04",
          title: "Tests & Ajustements",
          description:
            "Vérification complète sur mobile, tablette et ordinateur pour garantir fluidité, vitesse et fiabilité.",
        },
        {
          number: "05",
          title: "Mise en ligne",
          description:
            "Déploiement final, configuration du nom de domaine et prise en main pour une utilisation immédiate.",
        },
      ],
    },
    stack: {
      eyebrow: "Compétences Techniques",
      titleLine1: "Les outils que j'utilise",
      titleHighlight: "au quotidien.",
      leadText:
        "Une stack éprouvée autour du développement web moderne, des applications sur mesure et du e-commerce.",
    },
    contact: {
      eyebrow: "Contact",
      titleLine1: "Un projet en tête ?",
      titleHighlight: "Construisons-le ensemble.",
      leadText:
        "Que vous ayez besoin d'un site vitrine crédible, d'une boutique en ligne avec paiement à la livraison, d'une solution WordPress sur mesure ou d'une application web, discutons de vos besoins.",
      whatsappCta: "Échanger sur WhatsApp",
      whatsappUrl:
        "https://wa.me/213794298501?text=Bonjour%20Mohamed%2C%20j%27ai%20consult%C3%A9%20votre%20portfolio%20et%20je%20souhaite%20discuter%20d%27un%20projet.",
      emailLabel: "E-MAIL",
      locationLabel: "LOCALISATION",
      locationValue: "Algérie · Disponible sur place et à distance",
      socialLabel: "RÉSEAUX",
    },
    projectsPage: {
      eyebrow: "Projets",
      titleLine1: "Des réalisations",
      titleHighlight: "livrées",
      titleSuffix: "& actives",
      leadText:
        "Une sélection de sites web, boutiques e-commerce et applications métier développés pour répondre à des besoins réels.",
      countSuffix: "Projets",
      filterAll: "Tous les projets",
      filterEcommerce: "E-commerce",
      filterBusinessSystems: "Systèmes métier",
      filterWebApplications: "Applications web",
      filterEducation: "Éducation / LMS",
      filterPortfolio: "Portfolio",
      noProjectsTitle: "Aucun projet trouvé",
      noProjectsDesc: "Aucun projet ne correspond à cette catégorie pour le moment.",
      resetFilter: "Afficher tous les projets",
      filterAriaLabel: "Filtrer les projets par catégorie",
      ctaEyebrow: "Vous avez un projet ?",
      ctaTitleLine1: "Créons une solution",
      ctaTitleHighlight: "qui fait avancer votre activité.",
      ctaButton: "Démarrer la discussion",
    },
    caseStudy: {
      backToAll: "Retour aux projets",
      visitLive: "Visiter le site en ligne",
      exploreCaseStudy: "Découvrir l'étude de cas",
      heroCaption: "Architecture DARNA : tableau de bord de gestion et interfaces mobiles",
      productionVerified: "Vérifié en production",
      sectionOverview: "Section B • Vue d'ensemble",
      overviewTitle: "Objectif du système & public cible",
      primaryObjective: "Objectif principal",
      targetAudience: "Utilisateurs & marché cible",
      technicalSpecs: "Spécifications techniques",
      systemVersion: "SYSTÈME V1.0",
      sectionChallenge: "Section C • Les défis",
      sectionSolution: "Section D • La solution",
      sectionArchitecture: "Section E • Architecture technique",
      keyDecisions: "Choix techniques & arbitrages clés",
      sectionFeatures: "Section F • Fonctionnalités & état",
      featuresTitle: "Fonctionnalités principales & avancement",
      featuresSubtitle:
        "Présentation transparente des capacités du système, distinguant les modules en production des évolutions prévues.",
      statusTarget: "Objectif d'architecture",
      statusCompleted: "En production",
      sectionProcess: "Section G • Processus d'ingénierie",
      processTitle: "Étapes de conception et de livraison",
      processSubtitle:
        "La démarche suivie de l'analyse du terrain jusqu'au déploiement d'un outil fiable en production.",
      sectionShowcase: "Section H • Aperçu visuel",
      nextProject: "Projet suivant",
      allProjects: "Tous les projets",
      viewProject: "Voir le projet",
      returnToAll: "Retour à tous les projets",
    },
    notFound: {
      badge: "404 — Page introuvable",
      title: "Page ou projet introuvable",
      description: "La page ou l'étude de cas demandée n'existe pas ou a été déplacée.",
      allProjects: "Tous les projets",
      returnHome: "Retour à l'accueil",
    },
    pwa: {
      installApp: "Installer",
      installAppAria: "Installer Moh Dev comme application",
      installOnIOS: "Écran d'accueil",
      iosModalTitle: "Installer Moh Dev sur iPhone / iPad",
      iosModalSubtitle: "Ajoutez le portfolio à votre écran d'accueil pour un accès direct en mode application.",
      iosStep1: "Appuyez sur le bouton Partager dans la barre de Safari.",
      iosStep2: "Faites défiler puis sélectionnez « Sur l'écran d'accueil ».",
      iosClose: "Compris",
      offlineBadge: "Hors ligne",
      offlineBanner: "Vous êtes hors ligne — affichage du contenu en cache.",
      offlineTitle: "Vous êtes actuellement hors ligne",
      offlineDescription:
        "Cette page n'est pas encore en cache. Reconnectez-vous à Internet pour ouvrir de nouvelles pages, des liens externes ou nous contacter. Les pages déjà visitées restent accessibles.",
      retryConnection: "Réessayer",
      backHome: "Accueil",
      updateTitle: "Une nouvelle version de Moh Dev est disponible.",
      updateButton: "Actualiser",
      dismissButton: "Plus tard",
    },
  },

  ar: {
    nav: {
      work: "الأعمال",
      services: "الخدمات",
      about: "عني",
      process: "كيفاش نخدم",
      stack: "التقنيات",
      contact: "تواصل معايا",
      cta: "نبداو مشروعك ←",
      mobileCta: "نهدروا على مشروعك",
      openMenu: "فتح القائمة",
      closeMenu: "غلق القائمة",
      languageLabel: "اللغة",
      backToTop: "Moh Dev - الرجوع للفوق",
      switchToLight: "تفعيل الوضع الفاتح",
      switchToDark: "تفعيل الوضع الداكن",
    },
    social: {
      instagramLabel: "إنستغرام",
      instagramAria: "حساب Moh Dev على إنستغرام (يفتح في تبويب جديد)",
      facebookLabel: "فيسبوك",
      facebookPending: "فيسبوك — الرابط غير متوفر حالياً",
      linkedinLabel: "لينكدإن",
      linkedinPending: "لينكدإن — الرابط غير متوفر حالياً",
      githubLabel: "جيت هب",
      githubAria: "حساب Moh Dev على GitHub (يفتح في تبويب جديد)",
      pendingBadge: "قريباً",
    },
    footer: {
      copyright: "© 2026 محمد حدو (Moh Dev). كامل الحقوق محفوظة.",
      scrollToTop: "الرجوع لأعلى الصفحة",
    },
    hero: {
      availableBadge: "متاح لمشاريع جديدة",
      roleBadge: "مطور ويب Full-Stack — الجزائر / عن بُعد",
      titlePrefix: "نبني مواقع ترد الزوار",
      titleHighlight: "زبائن حقيقيين",
      description:
        "أنا محمد، مطور ويب Full-Stack في الجزائر. نخدم مواقع احترافية، متاجر إلكترونية، وتطبيقات ويب مخصصة — سريعة، مضبوطة، وساهلة باش تسيّر بيها خدمتك.",
      ctaPrimary: "ابدا مشروعك معايا",
      ctaSecondary: "شوف أعمالي",
      repliesTime: "نرد خلال 24 ساعة",
      languages: "الدارجة · FR · EN",
      stats: [
        { label: "مشاريع مخدومة", value: "+8" },
        { label: "خدمات تقنية", value: "6" },
        { label: "أقصى وقت للرد", value: "24 سا" },
      ],
      visual: {
        role: "مطور ويب Full-Stack",
        online: "متوفر الآن",
        location: "الجزائر · عن بُعد",
        codeFocus: '"نتائج ومبيعات"',
        codeArch: '"ساهل للتطوير"',
        codePerf: '"خفيف على 4G"',
        buildReady: "الموقع واجد للخدمة",
        more: "+ المزيد",
        conversionTitle: "مخدوم للطلب السريع",
        conversionSub: "وضوح وتنظيم",
        engineeringTitle: "هندسة الويب",
        scaleTitle: "مبني باش يدوم",
      },
    },
    whyHireMe: {
      eyebrow: "علاش أصحاب المشاريع يخدمو معايا",
      titleLine1: "ماشي غير سيت وخلاص.",
      titleLine2: "أداة مخدومة باش",
      titleHighlight: "تجيبلك خدمة وبيع.",
      leadText: "سيت شباب وحدو ما يكفيش. كي نخدم أي موقع نركز على حاجة وحدة مهمة:",
      leadQuestion: "هل هذا السيت راح يعاونك تجيب اتصالات، حجوزات، ولا طلبيات بالصح؟",
      subText:
        "سرعة في التيليفون، عروض باينة، ربط ديريكت مع واتساب، طلب ساهل والدفع عند الاستلام، وظهور في جوجل — كلش على حساب السوق الجزائري.",
      reasons: [
        {
          title: "مخدوم باش يحوّل الزائر لزبون",
          description:
            "عرض واضح، هدرة مفهومة، وأزرار التواصل والطلب محطوطين في البلاصة اللي يقرر فيها الزبون يتعامل معاك.",
        },
        {
          title: "خفيف وسريع في الهاتف والـ 4G",
          description:
            "مضبوط مليح باش يتحل بالخف عند زبائنك في الهاتف، حتى مع كونيكسيون 4G متوسطة وبلا ثقل.",
        },
        {
          title: "تقدر تسيّرو وحدك بلا تعب",
          description:
            "سواء على WordPress و WooCommerce ولا بكود مخصص — كلش منظم باش تبدل الأسعار وتتابع الطلبيات وحدك.",
        },
        {
          title: "تواصل ديريكت وصريح",
          description:
            "تهدر مباشرة مع الشخص اللي راه يبرمج في مشروعك. اتفاق واضح، مدة مضبوطة، وبلا وسطاء ولا تعقيد.",
        },
      ],
    },
    work: {
      eyebrow: "أبرز الأعمال",
      titleLine1: "مشاريع حقيقية.",
      titleHighlight: "بقيمة فعلية في السوق.",
      leadText:
        "ماشي قوالب فارغة ولا تجارب تعلم. كل مشروع هنا تخدم باش يحل مشكل حقيقي في البيع ولا التسيير.",
      viewAll: "شوف كامل المشاريع",
      caseStudy: "دراسة الحالة",
      liveDemo: "شوف الموقع",
      keyFeature: "أهم نقطة",
      privateProject: "مشروع شخصي خاص",
      privateProjectBadge: "مشروع خاص",
      auto: "تلقائي",
      paused: "متوقف",
      pauseAutoplay: "وقف العرض التلقائي",
      startAutoplay: "شغل العرض التلقائي",
      previousProject: "المشروع اللي قبل",
      nextProject: "المشروع اللي بعد",
      carouselAriaLabel: "عرض المشاريع المختارة",
    },
    services: {
      eyebrow: "الخدمات",
      titleLine1: "وش نقدر نبنيلك",
      titleHighlight: "لمشروعك.",
      detailedPricing: "الأسعار الابتدائية",
    },
    about: {
      eyebrow: "عني",
      titleLine1: "مطور يخمّم في",
      titleHighlight: "مصلحة مشروعك قبل الكود.",
      imageAlt: "محمد — مطور ويب Full-Stack",
      p1: "أنا محمد، مطور ويب Full-Stack مقيم في الجزائر. راني نطور باستمرار في مهاراتي في البرمجة وهندسة الأنظمة — وفي نفس الوقت راني نخدم ونسلم مواقع ومتاجر إلكترونية حقيقية لزبائن في الميدان.",
      p2: "الكود هو غير جزء من الخدمة. نحب نفهم كيفاش يخدم مشروعك، وش يحتاجو زبائنك، ووين راه يضيع الوقت ولا المبيعات — باش نطلعلك سيت ولا نظام يعاونك صح في البيع والثقة.",
      principles: [
        { label: "تفكير عملي وتجاري", desc: "كل ميزة عندها فايدة واضحة في خدمتك." },
        { label: "اهتمام بالواجهة والراحة", desc: "تصميم نقي وساهل للاستعمال في الهاتف." },
        { label: "كود نقي ومرتب", desc: "ساهل باش تزيد فيه وتتطور معاه مستقبلاً." },
        { label: "تقنيات حديثة", desc: "Next.js، Node.js، و PostgreSQL." },
      ],
    },
    process: {
      eyebrow: "طريقة العمل",
      title: "من الفكرة حتى يولي السيت يخدم.",
      subtitle: "خطوات باينة ومنظمة باش تبقى دايماً على علم بوين وصل مشروعك.",
      steps: [
        {
          number: "01",
          title: "نفهموا المشروع",
          description:
            "نقعدوا ونهدروا على نشاطك، زبائنك، والأهداف اللي حاب توصلها قبل ما نبداو أي تصميم ولا كود.",
        },
        {
          number: "02",
          title: "التخطيط والهيكلة",
          description:
            "نحددو الصفحات، الميزات الأساسية، مسار الطلب ولا التواصل، وأفضل حل تقني يناسب ميزانيتك.",
        },
        {
          number: "03",
          title: "البناء والبرمجة",
          description:
            "نصمم ونطور الموقع ولا التطبيق بكود نقي، متجاوب مع كامل الشاشات، ومضمون في الخدمة.",
        },
        {
          number: "04",
          title: "التجربة والضبط",
          description:
            "نجربو كلش في التيليفون والبيسي وعلى شبكات حقيقية باش نتأكدو من السرعة وما كاين حتى خطأ.",
        },
        {
          number: "05",
          title: "الإطلاق والتسليم",
          description:
            "نطلعو الموقع في الدومين تاعو، نربطو أدوات التتبع، ونوريلك كيفاش تسيّرو بكل بساطة.",
        },
      ],
    },
    stack: {
      eyebrow: "الأدوات والتقنيات",
      titleLine1: "التقنيات اللي",
      titleHighlight: "نعتمد عليها.",
      leadText:
        "أدوات عملية نخدم بيها كل يوم في تطوير المواقع الحديثة، تطبيقات الويب الكاملة، والتجارة الإلكترونية.",
    },
    contact: {
      eyebrow: "تواصل معايا",
      titleLine1: "عندك مشروع في بالك؟",
      titleHighlight: "يلا نخدموه كيما يلزم.",
      leadText:
        "إذا خاصك موقع لشركتك، متجر إلكتروني بالدفع عند الاستلام، حل مخصص على WordPress، ولا تطبيق ويب — ابعثلي ميساج ونهدروا في التفاصيل.",
      whatsappCta: "ابدا الهدرة في واتساب",
      whatsappUrl:
        "https://wa.me/213794298501?text=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%84%D9%8A%D9%83%D9%85%20%D9%85%D8%AD%D9%85%D8%AF%D8%8C%20%D8%B4%D9%81%D8%AA%20%D8%A7%D9%84%D8%A8%D9%88%D8%B1%D8%AA%D9%81%D9%88%D9%84%D9%8A%D9%88%20%D8%AA%D8%A7%D8%B9%D9%83%20%D9%88%D8%AD%D8%A7%D8%A8%20%D9%86%D9%87%D8%AF%D8%B1%D9%88%D8%A7%20%D8%B9%D9%84%D9%89%20%D9%85%D8%B4%D8%B1%D9%88%D8%B9.",
      emailLabel: "الإيميل",
      locationLabel: "المكان",
      locationValue: "الجزائر · خدمة محلية وعن بُعد",
      socialLabel: "الحسابات",
    },
    projectsPage: {
      eyebrow: "المشاريع",
      titleLine1: "مشاريع تخدم",
      titleHighlight: "وتجيب نتائج",
      titleSuffix: "في الميدان",
      leadText:
        "مجموعة من المواقع، المتاجر الإلكترونية، وتطبيقات الويب المخدومة لزبائن وفرق عمل حقيقية.",
      countSuffix: "مشاريع",
      filterAll: "كامل المشاريع",
      filterEcommerce: "التجارة الإلكترونية",
      filterBusinessSystems: "أنظمة الأعمال",
      filterWebApplications: "تطبيقات الويب",
      filterEducation: "التعليم والمنصات",
      filterPortfolio: "مواقع شخصية",
      noProjectsTitle: "ما كانش مشاريع هنا",
      noProjectsDesc: "ما كان حتى مشروع يطابق هذا التصنيف درك.",
      resetFilter: "رجّع كامل المشاريع",
      filterAriaLabel: "تصفية المشاريع حسب النوع",
      ctaEyebrow: "عندك مشروع حاب تبنيه؟",
      ctaTitleLine1: "يلا نخدمو حاجة",
      ctaTitleHighlight: "تنفع مشروعك وتزيد في مبيعاتك.",
      ctaButton: "ابعثلي نهدروا",
    },
    caseStudy: {
      backToAll: "رجوع لكامل المشاريع",
      visitLive: "زيارة الموقع المباشر",
      exploreCaseStudy: "شوف تفاصيل المشروع",
      heroCaption: "واجهة دارنا الشاملة: لوحة التحكم وتطبيقات الهاتف المتجاوبة",
      productionVerified: "مؤكد وخدام في الإنتاج",
      sectionOverview: "القسم ب • نظرة عامة",
      overviewTitle: "الهدف من النظام والناس المستهدفة",
      primaryObjective: "الهدف الأساسي",
      targetAudience: "الجمهور والمستعملين",
      technicalSpecs: "المواصفات التقنية",
      systemVersion: "النظام V1.0",
      sectionChallenge: "القسم ج • التحديات في السوق",
      sectionSolution: "القسم د • الحل اللي بنيناه",
      sectionArchitecture: "القسم هـ • البنية التقنية",
      keyDecisions: "القرارات التقنية وأسبابها",
      sectionFeatures: "القسم و • الميزات وحالة الجاهزية",
      featuresTitle: "أهم وظائف النظام وحالة الإنجاز",
      featuresSubtitle:
        "تفصيل واضح لواش راه واجد وخدام درك في الإنتاج، وواش راه مخطط للتوسع من بعد.",
      statusTarget: "هدف معماري للتوسع",
      statusCompleted: "واجد وخدام في الإنتاج",
      sectionProcess: "القسم ز • خطوات البناء",
      processTitle: "مراحل التطوير خطوة بخطوة",
      processSubtitle:
        "الطريقة اللي تبعناها من دراسة السوق الجزائري حتى طلع نظام مستقر للخدمة اليومية.",
      sectionShowcase: "القسم ح • معاينة الواجهات",
      nextProject: "المشروع اللي موراه",
      allProjects: "كامل المشاريع",
      viewProject: "شوف المشروع",
      returnToAll: "الرجوع لكامل المشاريع",
    },
    notFound: {
      badge: "404 — الصفحة ما كانتش",
      title: "الصفحة ولا المشروع ما تلاقيناهش",
      description: "الرابط اللي راك تحوس عليه ما كانش ولا تبدلت بلاصتو.",
      allProjects: "كامل المشاريع",
      returnHome: "رجوع للرئيسية",
    },
    pwa: {
      installApp: "تيليشارجي التطبيق",
      installAppAria: "تثبيت Moh Dev كتطبيق على الهاتف",
      installOnIOS: "زيدها للشاشة",
      iosModalTitle: "تثبيت Moh Dev على iPhone / iPad",
      iosModalSubtitle: "زيد البورتفوليو للشاشة الرئيسية تاعك باش تفتحو كي التطبيق.",
      iosStep1: "اضغط على زر المشاركة (Share) في متصفح Safari.",
      iosStep2: "هبط لتحت واضغط على « إضافة إلى الشاشة الرئيسية ».",
      iosClose: "فهمت",
      offlineBadge: "بلا إنترنت",
      offlineBanner: "راك بلا إنترنت — راهي تتافيشا النسخة المحفوظة.",
      offlineTitle: "ما كانش اتصال بالإنترنت دروك",
      offlineDescription:
        "هاد الصفحة مازال ما تحفظتش عندك. عاود اتصل بالإنترنت باش تفتح صفحات جديدة ولا تتواصل معايا. الصفحات اللي زرتها من قبل تبقى تخدم.",
      retryConnection: "عاود جرب",
      backHome: "الرئيسية",
      updateTitle: "كاين تحديث جديد للموقع.",
      updateButton: "تحديث",
      dismissButton: "من بعد",
    },
  },
};

export const localizedProjects: Record<Language, ProjectTranslation[]> = {
  en: [
    {
      slug: "darna",
      title: "DARNA",
      category: "E-Commerce Business System",
      year: "2026",
      description:
        "A conversion-focused landing page solution built for the Algerian e-commerce market, backed by a custom dashboard that centralizes order management, delivery operations, shipping rates, and marketing tracking.",
      stack: [
        "WordPress",
        "PHP",
        "JavaScript",
        "Tailwind CSS",
        "REST API",
        "Custom WordPress Plugin Architecture",
        "External Shipping API Integrations",
        "Meta Pixel",
        "TikTok Pixel",
        "Google Tracking",
      ],
      featuredPoint:
        "A centralized business management system combining custom landing pages, order processing, 58-Wilaya shipping rate management, scalable multi-carrier integrations targeting 80+ delivery companies, and multi-platform marketing tracking.",
      image: "/projects/darna.webp",
      caseStudyUrl: "/projects/darna",
      liveUrl: "https://darna.wldelroudjishoes.com",
      featured: true,
    },
    {
      slug: "lumen-store",
      title: "Lumen Store",
      category: "eCommerce",
      year: "2026",
      description:
        "A custom WooCommerce fashion store focused on a clean shopping experience and flexible day-to-day catalog management.",
      stack: ["WordPress", "WooCommerce", "PHP", "Tailwind CSS"],
      featuredPoint: "Custom storefront and straightforward WooCommerce order management.",
      image: "/projects/lumen-store.webp",
      liveUrl: "https://lumen-store.42web.io",
      featured: true,
    },
    {
      slug: "delivery-manager",
      title: "Delivery Manager",
      category: "Business System",
      year: "2026",
      description:
        "A custom WooCommerce system built to manage orders, couriers, stock levels, returns, and local delivery workflows.",
      stack: ["WordPress", "WooCommerce", "PHP", "REST API"],
      image: "/projects/Delivery-manager.webp",
      featuredPoint: "Courier integration paired with order, stock, and return tracking.",
      featured: false,
    },
    {
      slug: "3alemni",
      title: "3alemni",
      category: "Education Platform / LMS",
      year: "2026",
      description:
        "A multilingual online learning platform built with WordPress and Tutor LMS, featuring tailored interfaces for students and instructors alongside structured course management.",
      stack: [
        "WordPress",
        "PHP",
        "Tutor LMS",
        "JavaScript",
        "Tailwind CSS",
        "Custom WordPress Theme",
        "Custom UI Components",
      ],
      featuredPoint:
        "Custom learning experience on WordPress and Tutor LMS with dedicated student and instructor dashboards.",
      image: "/projects/3alemni.webp",
      liveUrl: "https://3alemni.42web.io",
      featured: false,
    },
    {
      slug: "data-science-portfolio",
      title: "Data Science Portfolio",
      category: "Portfolio",
      year: "2026",
      description:
        "A clean portfolio built for a Data Science student to present technical projects, skills, and academic work clearly.",
      stack: ["Next.js", "JavaScript", "Tailwind CSS", "Supabase"],
      featuredPoint: "Dynamic project showcase backed by Next.js and Supabase.",
      image: "/projects/data-science-portfolio.webp",
      liveUrl: "https://mehdimadi.vercel.app",
      featured: true,
    },
    {
      slug: "wldelroudjishoes",
      title: "WldElroudjiShoes",
      category: "eCommerce",
      year: "2026",
      description:
        "A mobile-first WooCommerce store for an Algerian footwear brand, built around fast product browsing and local wilaya delivery.",
      stack: ["WordPress", "WooCommerce", "PHP", "Tailwind CSS"],
      featuredPoint: "Direct one-step ordering with an Algerian cash-on-delivery flow.",
      image: "/assets/aistudio/1794060464052_8c24ab4d.jpg",
      liveUrl: "https://wldelroudjishoes.com",
      featured: true,
    },
    {
      slug: "dizihub",
      title: "DiziHub",
      category: "Personal Web Application",
      year: "2026",
      description:
        "A private, cinematic web application built for personal TV series discovery and viewing. Features a responsive interface, personal watchlists, viewing history, and an integrated media player.",
      stack: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Media Player API",
        "TMDB API",
        "Local Persistence",
        "State Management",
      ],
      featuredPoint:
        "Private personal architecture with catalog discovery, local watchlist and viewing history persistence, and integrated playback.",
      image: "/assets/aistudio/file_00000000dbf881f4bb101ed2c4473fcc_ed388ed1.png",
      featured: true,
    },
  ],

  fr: [
    {
      slug: "darna",
      title: "DARNA",
      category: "Système E-Commerce & Gestion",
      year: "2026",
      description:
        "Une solution de page de vente orientée conversion pour le marché e-commerce algérien, reliée à un tableau de bord sur mesure qui centralise commandes, livraisons, tarifs par wilaya et suivi publicitaire.",
      stack: [
        "WordPress",
        "PHP",
        "JavaScript",
        "Tailwind CSS",
        "REST API",
        "Custom WordPress Plugin Architecture",
        "External Shipping API Integrations",
        "Meta Pixel",
        "TikTok Pixel",
        "Google Tracking",
      ],
      featuredPoint:
        "Un système centralisé regroupant pages de commande directe, gestion des 58 wilayas, architecture évolutive vers 80+ sociétés de livraison et suivi multi-pixels.",
      image: "/projects/darna.webp",
      caseStudyUrl: "/projects/darna",
      liveUrl: "https://darna.wldelroudjishoes.com",
      featured: true,
    },
    {
      slug: "lumen-store",
      title: "Lumen Store",
      category: "E-commerce",
      year: "2026",
      description:
        "Boutique WooCommerce dédiée à la mode, conçue pour offrir une navigation fluide sur mobile et une gestion simple du catalogue au quotidien.",
      stack: ["WordPress", "WooCommerce", "PHP", "Tailwind CSS"],
      featuredPoint: "Boutique sur mesure et gestion simplifiée des commandes sous WooCommerce.",
      image: "/projects/lumen-store.webp",
      liveUrl: "https://lumen-store.42web.io",
      featured: true,
    },
    {
      slug: "delivery-manager",
      title: "Delivery Manager",
      category: "Système métier",
      year: "2026",
      description:
        "Outil WooCommerce sur mesure pour suivre les commandes, les livreurs, l'état des stocks, les retours et les expéditions.",
      stack: ["WordPress", "WooCommerce", "PHP", "REST API"],
      image: "/projects/Delivery-manager.webp",
      featuredPoint: "Connexion aux livreurs avec suivi des commandes, du stock et des retours.",
      featured: false,
    },
    {
      slug: "3alemni",
      title: "3alemni",
      category: "Plateforme Éducative / LMS",
      year: "2026",
      description:
        "Plateforme de formation en ligne multilingue basée sur WordPress et Tutor LMS, avec des espaces dédiés aux étudiants et aux formateurs.",
      stack: [
        "WordPress",
        "PHP",
        "Tutor LMS",
        "JavaScript",
        "Tailwind CSS",
        "Custom WordPress Theme",
        "Custom UI Components",
      ],
      featuredPoint:
        "Environnement d'apprentissage sur mesure avec espaces étudiant et formateur distincts.",
      image: "/projects/3alemni.webp",
      liveUrl: "https://3alemni.42web.io",
      featured: false,
    },
    {
      slug: "data-science-portfolio",
      title: "Data Science Portfolio",
      category: "Portfolio",
      year: "2026",
      description:
        "Portfolio moderne développé pour un étudiant en Data Science afin de présenter ses projets techniques, ses compétences et ses travaux académiques.",
      stack: ["Next.js", "JavaScript", "Tailwind CSS", "Supabase"],
      featuredPoint: "Architecture dynamique avec présentation structurée des projets sous Next.js et Supabase.",
      image: "/projects/data-science-portfolio.webp",
      liveUrl: "https://mehdimadi.vercel.app",
      featured: true,
    },
    {
      slug: "wldelroudjishoes",
      title: "WldElroudjiShoes",
      category: "E-commerce",
      year: "2026",
      description:
        "Boutique WooCommerce pensée mobile-first pour une marque algérienne de chaussures, avec commande rapide et livraison sur toutes les wilayas.",
      stack: ["WordPress", "WooCommerce", "PHP", "Tailwind CSS"],
      featuredPoint: "Commande en une étape adaptée au paiement à la livraison en Algérie.",
      image: "/assets/aistudio/1794060464052_8c24ab4d.jpg",
      liveUrl: "https://wldelroudjishoes.com",
      featured: true,
    },
    {
      slug: "dizihub",
      title: "DiziHub",
      category: "Application Web Personnelle",
      year: "2026",
      description:
        "Application web privée conçue pour un usage personnel de découverte et de suivi de séries. Interface responsive soignée, liste de suivi, historique de visionnage et lecteur intégré.",
      stack: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Media Player API",
        "TMDB API",
        "Local Persistence",
        "State Management",
      ],
      featuredPoint:
        "Architecture privée avec catalogue interactif, sauvegarde locale de l'historique et lecteur média intégré.",
      image: "/assets/aistudio/file_00000000dbf881f4bb101ed2c4473fcc_ed388ed1.png",
      featured: true,
    },
  ],

  ar: [
    {
      slug: "darna",
      title: "DARNA",
      category: "نظام إدارة التجارة الإلكترونية",
      year: "2026",
      description:
        "نظام متكامل لصفحات البيع موجه للتجارة الإلكترونية في الجزائر، مربوط بلوحة تحكم مخصصة تجمع تسيير الطلبيات، التوصيل لـ 58 ولاية، حساب الأسعار، وتتبع الإعلانات.",
      stack: [
        "WordPress",
        "PHP",
        "JavaScript",
        "Tailwind CSS",
        "REST API",
        "Custom WordPress Plugin Architecture",
        "External Shipping API Integrations",
        "Meta Pixel",
        "TikTok Pixel",
        "Google Tracking",
      ],
      featuredPoint:
        "نظام واحد يجمع صفحة طلب سريعة، تسعيرة 58 ولاية، تهيئة للربط مع أكثر من 80 شركة توصيل، وتتبع بكسلات الإعلانات.",
      image: "/projects/darna.webp",
      caseStudyUrl: "/projects/darna",
      liveUrl: "https://darna.wldelroudjishoes.com",
      featured: true,
    },
    {
      slug: "lumen-store",
      title: "متجر Lumen للأزياء",
      category: "تجارة إلكترونية",
      year: "2026",
      description:
        "متجر ملابس مخصص مبني على WooCommerce، يركز على تجربة شراء خفيفة في الهاتف وتسيير ساهل للمنتجات والمخزون.",
      stack: ["WordPress", "WooCommerce", "PHP", "Tailwind CSS"],
      featuredPoint: "واجهة متجر مرتبة وتسيير يومي ساهل للطلبيات في WooCommerce.",
      image: "/projects/lumen-store.webp",
      liveUrl: "https://lumen-store.42web.io",
      featured: true,
    },
    {
      slug: "delivery-manager",
      title: "Delivery Manager",
      category: "أنظمة أعمال ولوجستيات",
      year: "2026",
      description:
        "نظام مخصص على WooCommerce لتتبع الطلبيات، الموزعين، المخزون، المردودات (الروتور)، وحركة التوصيل.",
      stack: ["WordPress", "WooCommerce", "PHP", "REST API"],
      image: "/projects/Delivery-manager.webp",
      featuredPoint: "ربط شركات التوصيل مع متابعة كاملة للمخزون وحالات الروتور.",
      featured: false,
    },
    {
      slug: "3alemni",
      title: "علّمني (3alemni)",
      category: "منصة تعليمية / LMS",
      year: "2026",
      description:
        "منصة تعليم عن بُعد متعددة اللغات مبنية بـ WordPress و Tutor LMS، فيها واجهة مخصصة للطلبة وأخرى للأساتذة مع تنظيم كامل للدورات.",
      stack: [
        "WordPress",
        "PHP",
        "Tutor LMS",
        "JavaScript",
        "Tailwind CSS",
        "Custom WordPress Theme",
        "Custom UI Components",
      ],
      featuredPoint:
        "تجربة تعلم مخصصة بواجهات واضحة للطلبة والأساتذة وإدارة منظمة للمحتوى.",
      image: "/projects/3alemni.webp",
      liveUrl: "https://3alemni.42web.io",
      featured: false,
    },
    {
      slug: "data-science-portfolio",
      title: "بورتفوليو علوم البيانات",
      category: "مواقع شخصية وبورتفوليو",
      year: "2026",
      description:
        "موقع بورتفوليو عصري لطالب في علوم البيانات لعرض مشاريعه التقنية، مهاراته، وأعماله الأكاديمية بطريقة واضحة.",
      stack: ["Next.js", "JavaScript", "Tailwind CSS", "Supabase"],
      featuredPoint: "بنية حديثة لعرض المشاريع والمحتوى ديناميكياً عبر Next.js و Supabase.",
      image: "/projects/data-science-portfolio.webp",
      liveUrl: "https://mehdimadi.vercel.app",
      featured: true,
    },
    {
      slug: "wldelroudjishoes",
      title: "WldElroudjiShoes",
      category: "تجارة إلكترونية",
      year: "2026",
      description:
        "متجر أحذية جزائري مخدوم على WooCommerce ومضبوط للهواتف، يسهل على الزبون يشوف الموديلات ويطلب مباشرة مع التوصيل للولايات.",
      stack: ["WordPress", "WooCommerce", "PHP", "Tailwind CSS"],
      featuredPoint: "طلب مباشر في خطوة وحدة مع التوصيل والدفع عند الاستلام.",
      image: "/assets/aistudio/1794060464052_8c24ab4d.jpg",
      liveUrl: "https://wldelroudjishoes.com",
      featured: true,
    },
    {
      slug: "dizihub",
      title: "DiziHub",
      category: "تطبيق ويب شخصي",
      year: "2026",
      description:
        "تطبيق ويب شخصي وخاص لاستكشاف المسلسلات ومتابعتها، مخدوم بواجهة سينمائية متجاوبة، قائمة متابعة خاصة، سجل مشاهدة، ومشغل فيديو مدمج.",
      stack: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Media Player API",
        "TMDB API",
        "Local Persistence",
        "State Management",
      ],
      featuredPoint:
        "تطبيق شخصي خاص مع محرك بحث للمسلسلات، حفظ محلي لسجل المشاهدة والقوائم، ومشغل مدمج.",
      image: "/assets/aistudio/file_00000000dbf881f4bb101ed2c4473fcc_ed388ed1.png",
      featured: true,
    },
  ],
};

export const localizedServices: Record<Language, ServiceTranslation[]> = {
  en: [
    {
      slug: "business-websites",
      title: "Business Websites",
      tagline: "Look credible and get more inquiries.",
      description:
        "Fast, responsive websites for local companies, clinics, agencies, and service providers who want clear positioning and direct client contact.",
      duration: "3–5 days",
      startingPrice: "from 35,000 DZD",
    },
    {
      slug: "ecommerce-websites",
      title: "E-commerce Websites",
      tagline: "Sell online with cash-on-delivery ready.",
      description:
        "Mobile-first stores built with organized catalogs, one-step checkout, wilaya delivery pricing, and straightforward order management.",
      duration: "1–2 weeks",
      startingPrice: "from 75,000 DZD",
    },
    {
      slug: "wordpress-woocommerce",
      title: "WordPress & WooCommerce",
      tagline: "A store or site you control yourself.",
      description:
        "Custom WordPress and WooCommerce builds — from tailored themes and faster checkouts to custom business plugins.",
      duration: "4–7 days",
      startingPrice: "from 45,000 DZD",
    },
    {
      slug: "custom-react-applications",
      title: "Custom React Applications",
      tagline: "Dashboards, booking flows, and interactive tools.",
      description:
        "When standard templates aren't enough: fast React and Next.js interfaces designed around specific workflows.",
      duration: "1–3 weeks",
      startingPrice: "On quote",
    },
    {
      slug: "full-stack-web-apps",
      title: "Full-Stack Web Apps",
      tagline: "Frontend, backend, and database working together.",
      description:
        "Complete web platforms with Node.js APIs, PostgreSQL databases, user roles, and clean admin dashboards.",
      duration: "2–4 weeks",
      startingPrice: "On quote",
    },
    {
      slug: "optimization-maintenance",
      title: "Optimization & Maintenance",
      tagline: "Faster loading, fewer technical headaches.",
      description:
        "Speed improvements, mobile layout fixes, essential SEO setup, updates, backups, and ongoing technical care.",
      duration: "1–2 days",
      startingPrice: "from 10,000 DZD",
    },
  ],

  fr: [
    {
      slug: "business-websites",
      title: "Sites Vitrine & Entreprise",
      tagline: "Inspirez confiance et recevez plus de demandes.",
      description:
        "Des sites rapides et adaptés au mobile pour les entreprises, cabinets et prestataires qui veulent présenter leurs services clairement et convertir leurs visiteurs.",
      duration: "3–5 jours",
      startingPrice: "à partir de 35 000 DZD",
    },
    {
      slug: "ecommerce-websites",
      title: "Boutiques E-commerce",
      tagline: "Vendez en ligne avec paiement à la livraison.",
      description:
        "Boutiques pensées mobile-first avec catalogue clair, commande simplifiée, tarifs par wilaya et gestion pratique des commandes.",
      duration: "1–2 semaines",
      startingPrice: "à partir de 75 000 DZD",
    },
    {
      slug: "wordpress-woocommerce",
      title: "WordPress & WooCommerce",
      tagline: "Un site ou une boutique que vous pilotez seul.",
      description:
        "Solutions WordPress et WooCommerce sur mesure : thèmes légers, tunnel de commande adapté au marché local et fonctionnalités spécifiques.",
      duration: "4–7 jours",
      startingPrice: "à partir de 45 000 DZD",
    },
    {
      slug: "custom-react-applications",
      title: "Applications React & Next.js",
      tagline: "Outils interactifs, tableaux de bord et réservations.",
      description:
        "Quand un site classique ne suffit plus : des interfaces React et Next.js rapides adaptées à vos processus métier.",
      duration: "1–3 semaines",
      startingPrice: "Sur devis",
    },
    {
      slug: "full-stack-web-apps",
      title: "Applications Web Full-Stack",
      tagline: "Interface, serveur et base de données de bout en bout.",
      description:
        "Conception complète avec APIs Node.js, base PostgreSQL, gestion des comptes, sécurité et tableau de bord d'administration.",
      duration: "2–4 semaines",
      startingPrice: "Sur devis",
    },
    {
      slug: "optimization-maintenance",
      title: "Optimisation & Maintenance",
      tagline: "Un site plus rapide, sans mauvaises surprises.",
      description:
        "Amélioration des temps de chargement, corrections d'affichage mobile, bases SEO, mises à jour, sauvegardes et suivi technique.",
      duration: "1–2 jours",
      startingPrice: "à partir de 10 000 DZD",
    },
  ],

  ar: [
    {
      slug: "business-websites",
      title: "مواقع للشركات والخدمات",
      tagline: "تبان باحترافية وتستقبل اتصالات أكثر.",
      description:
        "مواقع سريعة ومضبوطة في الهاتف للشركات، العيادات، الوكالات، وأصحاب الخدمات اللي حابين واجهة تزيد الثقة وتجيب طلبات.",
      duration: "3–5 أيام",
      startingPrice: "ابتداءً من 35,000 دج",
    },
    {
      slug: "ecommerce-websites",
      title: "متاجر إلكترونية (E-commerce)",
      tagline: "بيع أونلاين مع الدفع عند الاستلام (COD).",
      description:
        "متاجر سريعة على الهاتف بكتالوج منظم، طلب في صفحة وحدة، تسعيرة التوصيل حسب الولايات، ولوحة واضحة لتسيير الطلبيات.",
      duration: "1–2 أسبوع",
      startingPrice: "ابتداءً من 75,000 دج",
    },
    {
      slug: "wordpress-woocommerce",
      title: "تخصيص WordPress و WooCommerce",
      tagline: "متجر ولا سيت تسيرو وحدك بكل راحة.",
      description:
        "خدمة مخصصة على WordPress و WooCommerce من تصميم القوالب الخفيفة حتى تعديل استمارة الطلب وإضافة ميزات على حساب مشروعك.",
      duration: "4–7 أيام",
      startingPrice: "ابتداءً من 45,000 دج",
    },
    {
      slug: "custom-react-applications",
      title: "تطبيقات React و Next.js مخصصة",
      tagline: "لوحات تحكم، أنظمة حجز، وأدوات تفاعلية.",
      description:
        "كي ما يكفيكش موقع عادي: واجهات سريعة وتفاعلية مبنية بـ React و Next.js على حساب طريقة خدمتك.",
      duration: "1–3 أسابيع",
      startingPrice: "حسب الطلب",
    },
    {
      slug: "full-stack-web-apps",
      title: "تطبيقات ويب كاملة (Full-Stack)",
      tagline: "الواجهة + السيرفر + قاعدة البيانات مع بعض.",
      description:
        "تطوير كامل لنظامك بـ Node.js و PostgreSQL، مع تسيير الحسابات، الصلاحيات، ولوحة تحكم واضحة.",
      duration: "2–4 أسابيع",
      startingPrice: "حسب الطلب",
    },
    {
      slug: "optimization-maintenance",
      title: "تسريع وصيانة المواقع",
      tagline: "سيت خفيف، مضمون، وبلا مشاكل.",
      description:
        "تحسين سرعة الموقع، تعديل مشاكل العرض في الهاتف، ضبط أساسيات جوجل (SEO)، التحديثات، والنسخ الاحتياطي.",
      duration: "1–2 يوم",
      startingPrice: "ابتداءً من 10,000 دج",
    },
  ],
};

export const localizedSkillGroups: Record<Language, SkillGroupTranslation[]> = {
  en: [
    {
      title: "Core",
      description: "Technologies I use daily to build fast, production-ready websites and stores.",
      skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "WordPress",
        "WooCommerce",
      ],
    },
    {
      title: "Backend & Data",
      description: "Tools I actively use to build APIs, databases, and full-stack applications.",
      skills: [
        "Node.js",
        "Express",
        "PostgreSQL",
        "Prisma",
        "REST APIs",
        "Supabase",
        "Git",
        "GitHub",
      ],
    },
    {
      title: "Exploring",
      description: "Areas I am continuing to explore for automation and smarter workflows.",
      skills: ["Python", "AI", "Automation", "n8n"],
    },
  ],

  fr: [
    {
      title: "Cœur de métier",
      description: "Les technologies que j'utilise chaque jour pour livrer des sites et boutiques en production.",
      skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "WordPress",
        "WooCommerce",
      ],
    },
    {
      title: "Backend & Données",
      description: "Les outils que j'utilise activement pour développer des APIs, bases de données et systèmes complets.",
      skills: [
        "Node.js",
        "Express",
        "PostgreSQL",
        "Prisma",
        "REST APIs",
        "Supabase",
        "Git",
        "GitHub",
      ],
    },
    {
      title: "Exploration",
      description: "Les technologies que j'approfondis pour l'automatisation et les workflows avancés.",
      skills: ["Python", "AI", "Automation", "n8n"],
    },
  ],

  ar: [
    {
      title: "الأساسيات (Core)",
      description: "التقنيات اللي نخدم بيها كل يوم باش نبني مواقع ومتاجر سريعة ومضمونة.",
      skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "WordPress",
        "WooCommerce",
      ],
    },
    {
      title: "السيرفر وقواعد البيانات",
      description: "أدوات نخدم بيها في بناء الـ APIs، ربط قواعد البيانات، وتطوير تطبيقات Full-Stack.",
      skills: [
        "Node.js",
        "Express",
        "PostgreSQL",
        "Prisma",
        "REST APIs",
        "Supabase",
        "Git",
        "GitHub",
      ],
    },
    {
      title: "تطوير وأتمتة",
      description: "مجالات راني نتوسع فيها باستمرار لتسريع الشغل وأتمتة المهام.",
      skills: ["Python", "AI", "Automation", "n8n"],
    },
  ],
};
