import type { Language } from "@/data/translations";

export type ProjectStatus = "completed" | "target";

export interface CaseStudyFeature {
  title: string;
  description: string;
  status: "Completed" | "Architectural Target";
}

export interface CaseStudyTechCategory {
  category: string;
  items: string[];
  note?: string;
}

export interface CaseStudyArchitectureDecision {
  title: string;
  reason: string;
}

export interface CaseStudyProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface CaseStudyShowcaseItem {
  url: string;
  caption: string;
  tag: string;
}

export interface CaseStudyData {
  slug: string;
  projectSlug: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  role: string;
  timeline: string;
  heroImage: string;
  liveUrl?: string;
  overview: {
    summary: string;
    purpose: string;
    targetAudience: string;
    specs: { label: string; value: string }[];
  };
  challenge: {
    title: string;
    context: string;
    points: { title: string; description: string }[];
  };
  solution: {
    title: string;
    summary: string;
    pillars: { title: string; description: string; tag: string }[];
  };
  architecture: {
    title: string;
    description: string;
    techStack: CaseStudyTechCategory[];
    decisions: CaseStudyArchitectureDecision[];
  };
  keyFeatures: CaseStudyFeature[];
  developmentProcess: CaseStudyProcessStep[];
  showcase: {
    title: string;
    description: string;
    items: CaseStudyShowcaseItem[];
  };
  nextProject?: {
    slug: string;
    title: string;
    category: string;
    hasCaseStudy?: boolean;
  };
}

export const caseStudies: Record<Language, Record<string, CaseStudyData>> = {
  en: {
    darna: {
      slug: "darna",
      projectSlug: "darna",
      title: "DARNA",
      subtitle: "Conversion-Focused Landing Page & Custom Algerian Logistics Engine",
      category: "E-Commerce Business System",
      year: "2026",
      role: "Full-Stack Web Development & Architecture",
      timeline: "Delivered & Production-Ready",
      heroImage: "/projects/darna.webp",
      liveUrl: "https://darna.wldelroudjishoes.com",
      overview: {
        summary:
          "DARNA is an end-to-end e-commerce solution built for the Algerian market. It pairs a fast, mobile-first product landing page with a custom WordPress backend dashboard that centralizes cash-on-delivery (COD) orders, 58-wilaya shipping tariffs, courier fulfillment workflows, and multi-channel marketing tracking.",
        purpose:
          "Give Algerian retail merchants a friction-free purchasing page that reduces checkout drop-offs while bringing order confirmation, courier dispatch, and wilaya shipping rates into one control center.",
        targetAudience:
          "Algerian e-commerce operators running social media ad campaigns who need reliable COD management across all 58 wilayas.",
        specs: [
          { label: "Architecture", value: "Custom WordPress Plugin & Theme" },
          { label: "Frontend", value: "JavaScript · Tailwind CSS" },
          { label: "Backend", value: "PHP · REST API" },
          { label: "Logistics Scope", value: "58 Algerian Wilayas (Home & Desk)" },
        ],
      },
      challenge: {
        title: "The Operational Reality of Algerian E-Commerce",
        context:
          "Selling online in Algeria comes with specific operational and delivery requirements that default global platforms do not handle cleanly out of the box.",
        points: [
          {
            title: "Dominance of Cash-on-Delivery (COD)",
            description:
              "Online buyers overwhelmingly pay on delivery. Standard multi-step carts and billing screens add unnecessary friction on mobile networks.",
          },
          {
            title: "58-Wilaya Pricing & Delivery Discrepancies",
            description:
              "Shipping rates vary between home delivery (à domicile) and office pickup (stop-desk) across 58 wilayas. Flat pricing leads to unexpected delivery losses.",
          },
          {
            title: "Logistics Fragmentation",
            description:
              "Merchants often work with multiple local couriers to cover all regions, requiring a decoupled adapter structure rather than locking into one carrier API.",
          },
          {
            title: "Ad Attribution Gaps in COD Cycles",
            description:
              "Campaigns on Meta, TikTok, and Google need accurate purchase event triggers when an order is genuinely submitted, without duplicate firing on page reloads.",
          },
        ],
      },
      solution: {
        title: "A Purpose-Built Architecture for Speed & Operational Control",
        summary:
          "Instead of stacking heavy third-party plugins that slow pages down, DARNA was engineered as a custom WordPress solution separating the customer landing page from the back-office dashboard.",
        pillars: [
          {
            tag: "Checkout UX",
            title: "1-Click Direct Order Flow",
            description:
              "Replaced traditional cart pages with an instant single-step form. Visitors pick product options and their wilaya, seeing updated delivery costs immediately with zero page reload.",
          },
          {
            tag: "Back Office",
            title: "Custom Operations Dashboard",
            description:
              "Built a dedicated admin panel inside WordPress to review incoming orders, update confirmation call states, track shipments, and filter by courier.",
          },
          {
            tag: "Data Structure",
            title: "58-Wilaya Hierarchical Matrix",
            description:
              "Structured national wilaya data with dual pricing (home delivery vs stop-desk pickup) for accurate fee calculation across all territories.",
          },
          {
            tag: "Attribution",
            title: "Synchronized Event Tracking",
            description:
              "Integrated Meta Pixel, TikTok Pixel, and Google Tracking to fire clean conversion events upon validated order submission.",
          },
        ],
      },
      architecture: {
        title: "Technical Architecture & System Design",
        description:
          "The system prioritizes fast load times on 4G connections, protection against duplicate orders, and clean data contracts.",
        techStack: [
          {
            category: "Core Platform",
            items: ["WordPress (Custom CMS Core)", "PHP 8.x Architecture", "Custom WordPress Plugin Structure"],
            note: "Built without bloated page builders for fast first render.",
          },
          {
            category: "Client & UI",
            items: ["Tailwind CSS", "Modern Vanilla JavaScript", "Responsive Mobile-First Layout"],
            note: "Light asset footprint tailored to mobile 4G networks.",
          },
          {
            category: "APIs & Data",
            items: ["WordPress REST API", "Courier Integration Interface", "Wilaya JSON Pricing Matrix"],
            note: "Asynchronous order submission with client-side validation.",
          },
          {
            category: "Tracking & Pixels",
            items: ["Meta Conversions / Pixel", "TikTok Pixel Integration", "Google Tracking Tag"],
            note: "Deduplicated confirmation triggers.",
          },
        ],
        decisions: [
          {
            title: "Custom Plugin Architecture vs. Generic Plugins",
            reason:
              "Generic checkout add-ons add slow database queries and heavy scripts. A custom plugin keeps queries minimal, supports exact COD workflows, and avoids update conflicts.",
          },
          {
            title: "Decoupled Shipping Gateway Abstraction",
            reason:
              "Designed a modular adapter interface so courier APIs can be added or swapped without rewriting core order management logic.",
          },
          {
            title: "Client-Side Wilaya Calculation with Server Verification",
            reason:
              "Buyers see delivery fees update instantly on mobile, while totals are verified on the server before saving the order.",
          },
        ],
      },
      keyFeatures: [
        {
          title: "Single-Step COD Checkout Form",
          description:
            "Direct ordering form on the product landing page with instant wilaya selection and automatic shipping fee calculation.",
          status: "Completed",
        },
        {
          title: "Centralized Order Management Dashboard",
          description:
            "Custom admin table to track incoming orders, customer details, delivery addresses, and confirmation status.",
          status: "Completed",
        },
        {
          title: "58-Wilaya National Tariff Matrix",
          description:
            "Pricing table supporting separate home-delivery and stop-desk pickup rates for all 58 Algerian wilayas.",
          status: "Completed",
        },
        {
          title: "Multi-Platform Pixel Tracking",
          description:
            "Built-in integration for Meta Pixel, TikTok Pixel, and Google Tracking firing verified conversion events.",
          status: "Completed",
        },
        {
          title: "Scalable Multi-Carrier Gateway",
          description:
            "Modular adapter architecture designed to scale toward 80+ Algerian courier providers as delivery volume grows.",
          status: "Architectural Target",
        },
        {
          title: "Order Lifecycle & Return Status Tracking",
          description:
            "Clear status tracking across Pending, Confirmed, Shipped, Delivered, and Returned orders.",
          status: "Completed",
        },
      ],
      developmentProcess: [
        {
          step: "01",
          title: "Workflow Discovery & Local Market Mapping",
          description:
            "Studied mobile buyer habits in Algeria and mapped the real merchant workflow from social ad click to phone confirmation and dispatch.",
        },
        {
          step: "02",
          title: "Custom Plugin Architecture & Data Modeling",
          description:
            "Structured a custom WordPress plugin with lightweight tables to keep order storage fast and predictable.",
        },
        {
          step: "03",
          title: "Shipping Matrix & Form Engineering",
          description:
            "Built the 58-wilaya rate matrix and wired instant client-side price updates with zero reload delay.",
        },
        {
          step: "04",
          title: "Dashboard Construction & Courier Adapter Layer",
          description:
            "Built the back-office orders interface and defined the extensible adapter pattern for multi-carrier connections.",
        },
        {
          step: "05",
          title: "Tracking Synchronization & Performance Hardening",
          description:
            "Tested Meta and TikTok events, optimized loading on real 4G devices, and verified end-to-end order submission.",
        },
      ],
      showcase: {
        title: "System Interface & Workflow Showcase",
        description:
          "Actual screenshots showing the centralized orders dashboard, 58-wilaya rate management, and mobile landing page.",
        items: [
          {
            url: "/projects/darna.webp",
            caption:
              "Complete ecosystem: centralized admin tablet dashboard paired with mobile 58-wilaya shipping rates and direct order page.",
            tag: "Complete Ecosystem Overview",
          },
        ],
      },
      nextProject: {
        slug: "lumen-store",
        title: "Lumen Store",
        category: "eCommerce",
      },
    },
  },

  fr: {
    darna: {
      slug: "darna",
      projectSlug: "darna",
      title: "DARNA",
      subtitle: "Page de vente orientée conversion & moteur logistique algérien sur mesure",
      category: "Système E-Commerce & Gestion",
      year: "2026",
      role: "Développement Full-Stack & Architecture",
      timeline: "Livré & en production",
      heroImage: "/projects/darna.webp",
      liveUrl: "https://darna.wldelroudjishoes.com",
      overview: {
        summary:
          "DARNA est une solution e-commerce complète conçue pour le marché algérien. Elle associe une page produit mobile-first très rapide à un tableau de bord WordPress sur mesure centralisant les commandes en paiement à la livraison (COD), les tarifs des 58 wilayas, le suivi des expéditions et les pixels publicitaires.",
        purpose:
          "Offrir aux commerçants algériens un parcours d'achat instantané qui réduit l'abandon de commande, tout en réunissant confirmation téléphonique, gestion des livreurs et frais de livraison dans un seul espace.",
        targetAudience:
          "E-commerçants en Algérie qui lancent des campagnes sur les réseaux sociaux et gèrent leurs commandes COD à travers les 58 wilayas.",
        specs: [
          { label: "Architecture", value: "Plugin & thème WordPress sur mesure" },
          { label: "Frontend", value: "JavaScript · Tailwind CSS" },
          { label: "Backend", value: "PHP · REST API" },
          { label: "Couverture", value: "58 wilayas algériennes (Domicile & Stop-Desk)" },
        ],
      },
      challenge: {
        title: "Les contraintes réelles du e-commerce en Algérie",
        context:
          "Vendre en ligne en Algérie impose des réalités logistiques et de paiement que les plateformes génériques internationales ne couvrent pas efficacement par défaut.",
        points: [
          {
            title: "Prédominance du paiement à la livraison (COD)",
            description:
              "La grande majorité des acheteurs paie à la réception. Les tunnels classiques avec panier et étapes multiples freinent fortement la conversion sur mobile.",
          },
          {
            title: "Écarts de tarifs sur les 58 wilayas",
            description:
              "Les frais varient selon la wilaya et entre livraison à domicile ou retrait en bureau (Stop-Desk). Un tarif unique fausse les marges.",
          },
          {
            title: "Multiplication des sociétés de livraison",
            description:
              "Les marchands combinent souvent plusieurs livreurs locaux selon les zones, ce qui demande une couche d'abstraction plutôt qu'un couplage rigide à une seule API.",
          },
          {
            title: "Fiabilité du suivi publicitaire",
            description:
              "Les campagnes Meta, TikTok et Google exigent des événements d'achat déclenchés exactement à la validation de commande, sans doublons lors d'un rafraîchissement.",
          },
        ],
      },
      solution: {
        title: "Une architecture dédiée à la vitesse et au contrôle opérationnel",
        summary:
          "Plutôt que d'empiler des extensions lourdes qui ralentissent le site, DARNA repose sur une architecture WordPress sur mesure séparant la page client de l'interface de gestion.",
        pillars: [
          {
            tag: "UX Commande",
            title: "Formulaire direct en 1 étape",
            description:
              "Remplacement du panier classique par un formulaire instantané sur la page produit : le client choisit son modèle, sa wilaya et voit le total exact immédiatement.",
          },
          {
            tag: "Back-Office",
            title: "Tableau de bord des opérations",
            description:
              "Interface d'administration intégrée à WordPress pour consulter les commandes entrantes, noter la confirmation téléphonique, suivre les colis et filtrer par livreur.",
          },
          {
            tag: "Données",
            title: "Grille tarifaire des 58 wilayas",
            description:
              "Structure de données nationale avec double tarification (domicile et Stop-Desk) permettant un calcul automatique exact partout en Algérie.",
          },
          {
            tag: "Tracking",
            title: "Suivi publicitaire synchronisé",
            description:
              "Intégration native de Meta Pixel, TikTok Pixel et Google Tracking déclenchée uniquement sur commande validée.",
          },
        ],
      },
      architecture: {
        title: "Architecture technique & conception",
        description:
          "L'architecture privilégie la légèreté sur réseau 4G, la protection contre les doubles soumissions et la clarté du code.",
        techStack: [
          {
            category: "Cœur système",
            items: ["WordPress sur mesure", "Architecture PHP 8.x", "Plugin métier dédié"],
            note: "Développé sans constructeur de pages lourd pour un affichage immédiat.",
          },
          {
            category: "Interface client",
            items: ["Tailwind CSS", "JavaScript moderne", "Design mobile-first"],
            note: "Ressources allégées pour les connexions mobiles 4G.",
          },
          {
            category: "APIs & Données",
            items: ["WordPress REST API", "Interface adaptateur livreurs", "Matrice JSON 58 wilayas"],
            note: "Envoi asynchrone avec validation instantanée des champs.",
          },
          {
            category: "Tracking & Pixels",
            items: ["Meta Pixel / Conversions", "TikTok Pixel", "Google Tracking Tag"],
            note: "Déclenchement dédupliqué à la confirmation.",
          },
        ],
        decisions: [
          {
            title: "Plugin sur mesure vs extensions génériques",
            reason:
              "Les plugins prêts à l'emploi chargent de nombreux scripts inutiles et alourdissent la base de données. Une extension dédiée garde le système rapide et parfaitement adapté au COD.",
          },
          {
            title: "Abstraction des passerelles de livraison",
            reason:
              "Mise en place d'une interface modulaire permettant de connecter de nouvelles sociétés de livraison sans modifier le cœur de gestion des commandes.",
          },
          {
            title: "Calcul immédiat côté client + vérification serveur",
            reason:
              "Les frais s'affichent instantanément sur le téléphone du client dès le choix de la wilaya, puis sont vérifiés côté serveur avant enregistrement.",
          },
        ],
      },
      keyFeatures: [
        {
          title: "Formulaire de commande COD en une étape",
          description:
            "Prise de commande directe sur la page produit avec sélection de wilaya et calcul automatique des frais.",
          status: "Completed",
        },
        {
          title: "Tableau de bord centralisé des commandes",
          description:
            "Vue de gestion dédiée regroupant fiches clients, adresses, statuts d'appel et suivi de livraison.",
          status: "Completed",
        },
        {
          title: "Matrice tarifaire des 58 wilayas",
          description:
            "Gestion distincte des frais à domicile et Stop-Desk pour chaque wilaya algérienne.",
          status: "Completed",
        },
        {
          title: "Suivi multi-plateformes (Meta, TikTok, Google)",
          description:
            "Déclenchement propre des événements de conversion lors de la validation réelle d'une commande.",
          status: "Completed",
        },
        {
          title: "Passerelle multi-transporteurs évolutive",
          description:
            "Architecture d'adaptateurs conçue pour intégrer plus de 80 sociétés de livraison en Algérie selon la croissance.",
          status: "Architectural Target",
        },
        {
          title: "Cycle de vie & gestion des retours",
          description:
            "Suivi précis des statuts : En attente, Confirmée, Expédiée, Livrée et Retour.",
          status: "Completed",
        },
      ],
      developmentProcess: [
        {
          step: "01",
          title: "Analyse du terrain et du parcours COD",
          description:
            "Étude du comportement d'achat sur mobile en Algérie, du clic sur la publicité jusqu'à la confirmation téléphonique et l'expédition.",
        },
        {
          step: "02",
          title: "Architecture du plugin & modèle de données",
          description:
            "Création d'un plugin WordPress léger avec tables dédiées pour garantir des requêtes rapides.",
        },
        {
          step: "03",
          title: "Matrice des wilayas & formulaire instantané",
          description:
            "Structuration des tarifs des 58 wilayas avec recalcul dynamique immédiat sans rechargement de page.",
        },
        {
          step: "04",
          title: "Back-office & couche d'adaptation livreurs",
          description:
            "Développement de l'interface de gestion des commandes et définition des adaptateurs pour les futures intégrations transporteurs.",
        },
        {
          step: "05",
          title: "Synchronisation tracking & optimisation 4G",
          description:
            "Vérification des pixels Meta et TikTok, tests de vitesse sur mobile 4G et validation complète du tunnel.",
        },
      ],
      showcase: {
        title: "Aperçu des interfaces et du workflow",
        description:
          "Captures réelles présentant le tableau de bord unifié, la grille des 58 wilayas et la page de commande mobile.",
        items: [
          {
            url: "/projects/darna.webp",
            caption:
              "Écosystème complet : tableau de bord administrateur sur tablette, configuration mobile des 58 wilayas et page de commande directe.",
            tag: "Vue d'ensemble du système",
          },
        ],
      },
      nextProject: {
        slug: "lumen-store",
        title: "Lumen Store",
        category: "E-commerce",
      },
    },
  },

  ar: {
    darna: {
      slug: "darna",
      projectSlug: "darna",
      title: "DARNA",
      subtitle: "صفحة بيع سريعة ونظام متكامل لتسيير الطلبات والتوصيل في الجزائر",
      category: "نظام إدارة التجارة الإلكترونية",
      year: "2026",
      role: "تطوير شامل وهندسة برمجية (Full-Stack)",
      timeline: "واجد وخدام في الإنتاج",
      heroImage: "/projects/darna.webp",
      liveUrl: "https://darna.wldelroudjishoes.com",
      overview: {
        summary:
          "DARNA هو حل كامل للتجارة الإلكترونية مخدوم خصيصاً للسوق الجزائري. يجمع بين صفحة منتج خفيفة وسريعة في الهاتف ولوحة تحكم مخصصة على WordPress تنظم طلبيات الدفع عند الاستلام (COD)، أسعار التوصيل لـ 58 ولاية، متابعة الشحن، وتتبع إعلانات السوشيال ميديا.",
        purpose:
          "تسهيل الشراء على الزبون في خطوة وحدة باش ما يهربش من صفحة الطلب، وفي نفس الوقت تجميع تأكيد الطلبيات، شركات التوصيل، وأسعار الولايات في بلاصة وحدة للتاجر.",
        targetAudience:
          "أصحاب المتاجر الإلكترونية في الجزائر اللي يطلقو إعلانات في فايسبوك وتيك توك ويحتاجو تسيير مضبوط للطلبيات عبر 58 ولاية.",
        specs: [
          { label: "البنية البرمجية", value: "إضافة وقالب WordPress مخصص" },
          { label: "الواجهة الأمامية", value: "JavaScript · Tailwind CSS" },
          { label: "الواجهة الخلفية", value: "PHP · REST API" },
          { label: "التغطية", value: "58 ولاية جزائرية (للمنزل والمكتب)" },
        ],
      },
      challenge: {
        title: "الواقع تاع التجارة الإلكترونية في الجزائر",
        context:
          "البيع أونلاين في الجزائر عندو خصوصيات في الدفع والتوصيل اللي المنصات العالمية الجاهزة ما تعالجهاش مليح وحدها.",
        points: [
          {
            title: "الدفع عند الاستلام (COD) هو الأساس",
            description:
              "أغلبية الزبائن يخلصو كي يوصلهم الطرد. السلة التقليدية والصفحات الطويلة تعطل الزبون في التيليفون وتنقص المبيعات.",
          },
          {
            title: "اختلاف أسعار التوصيل عبر 58 ولاية",
            description:
              "سعر التوصيل يتبدل من ولاية لولاية وبين التوصيل للدار ولا للمكتب (Stop-Desk). الحساب العشوائي يضيعلك فايدتك.",
          },
          {
            title: "تعدد شركات التوصيل",
            description:
              "التاجر ساعات يخدم مع كثر من شركة توصيل باش يغطي كامل الولايات، وهذا يطلب بنية مرنة تسهل الربط بلا ما تحصر النظام في شركة وحدة.",
          },
          {
            title: "دقة تتبع الإعلانات",
            description:
              "لازم بكسلات Meta و TikTok و Google تسجل الطلبية غير كي تتأكد بالصح، وبلا ما تتكرر إذا الزبون دار إعادة تحميل للصفحة.",
          },
        ],
      },
      solution: {
        title: "بنية مخدومة للسرعة والتحكم الكامل",
        summary:
          "في بلاصة تركيب عشرات الإضافات الثقيلة اللي تبطأ السيت، بنينا DARNA كنظام مخصص على WordPress يفصل بين صفحة الطلب الخفيفة ولوحة التسيير الداخلية.",
        pillars: [
          {
            tag: "تجربة الطلب",
            title: "استمارة طلب مباشرة في خطوة وحدة",
            description:
              "نحينا خطوات السلة الطويلة وعوضناها باستمارة سريعة في نفس الصفحة: الزبون يخير اللون ولا المقاس والولاية، ويطلع لو السعر الكامل في الحين.",
          },
          {
            tag: "لوحة التحكم",
            title: "لوحة إدارة شاملة للطلبيات",
            description:
              "واجهة مخصصة داخل WordPress باش تشوف الطلبيات الجديدة، تسجل حالة التأكيد بالتيليفون، تتابع الشحن، وتصفي حسب شركة التوصيل.",
          },
          {
            tag: "البيانات",
            title: "جدول أسعار 58 ولاية",
            description:
              "تنظيم كامل لبيانات الولايات مع سعر الدار وسعر المكتب باش الحساب يكون مضبوط في أي ولاية في الجزائر.",
          },
          {
            tag: "الإعلانات",
            title: "مزامنة بكسلات التتبع",
            description:
              "ربط مباشر مع Meta Pixel و TikTok Pixel و Google Tracking لتسجيل المبيعات الحقيقية بدقة.",
          },
        ],
      },
      architecture: {
        title: "البنية التقنية وكيفاش تخدم المنظومة",
        description:
          "ركزنا على الخفة في شبكات 4G، الحماية من الطلبيات المتكررة، وسهولة تطوير الكود مستقبلاً.",
        techStack: [
          {
            category: "الأساس",
            items: ["WordPress مخصص", "بنية PHP 8.x", "إضافة برمجية خاصة"],
            note: "مخدوم بلا page builders ثقيلة باش يفتح السيت بالخف.",
          },
          {
            category: "الواجهة",
            items: ["Tailwind CSS", "JavaScript حديث", "تصميم متجاوب للهاتف"],
            note: "ملفات خفيفة مضبوطة على شبكات الهاتف 4G.",
          },
          {
            category: "الـ API والبيانات",
            items: ["WordPress REST API", "طبقة ربط شركات التوصيل", "ملف أسعار الولايات JSON"],
            note: "إرسال سريع للطلبات مع فحص فوري للمعلومات.",
          },
          {
            category: "التتبع والإعلانات",
            items: ["Meta Pixel / Conversions", "TikTok Pixel", "Google Tracking Tag"],
            note: "منع تكرار تسجيل الشراء عند تحديث الصفحة.",
          },
        ],
        decisions: [
          {
            title: "إضافة مخصصة أحسن من الإضافات الجاهزة",
            reason:
              "الإضافات الجاهزة تعمر قاعدة البيانات وتثقل الصفحة. برمجة إضافة خاصة خلت الأداء سريع ومضبوط على طريقة الخدمة بالـ COD.",
          },
          {
            title: "فصل منطق الطلبات عن شركات التوصيل (Adapter Pattern)",
            reason:
              "درنا طبقة وسيطة تسهل إضافة أي شركة توصيل جديدة مستقبلاً بلا ما نبدلو كود تسيير الطلبيات.",
          },
          {
            title: "حساب السعر فوري في الهاتف مع تحقق في السيرفر",
            reason:
              "الزبون يشوف سعر التوصيل يتبدل مباشرة كي يخير الولاية، والسيرفر يعاود يتأكد من السعر قبل حفظ الطلبية للأمان.",
          },
        ],
      },
      keyFeatures: [
        {
          title: "استمارة طلب COD في خطوة وحدة",
          description:
            "طلب مباشر فوق صفحة المنتج مع اختيار الولاية وحساب سعر التوصيل أوتوماتيكياً.",
          status: "Completed",
        },
        {
          title: "لوحة تحكم مركزية للطلبيات",
          description:
            "جدول منظم لمراجعة الطلبيات، أرقام الهواتف، العناوين، وحالة التأكيد والشحن.",
          status: "Completed",
        },
        {
          title: "تسعير 58 ولاية جزائرية",
          description:
            "إمكانية ضبط سعر التوصيل للدار وسعر المكتب لكل ولاية بكل مرونة.",
          status: "Completed",
        },
        {
          title: "ربط Meta و TikTok و Google",
          description:
            "إرسال أحداث الشراء للمنصات الإعلانية فور تسجيل الطلبية الصحيحة.",
          status: "Completed",
        },
        {
          title: "بوابة قابلة للتوسع مع شركات التوصيل",
          description:
            "هيكلة مهيأة للربط مع أكثر من 80 شركة توصيل في الجزائر مع توسع نشاط المتجر.",
          status: "Architectural Target",
        },
        {
          title: "متابعة مراحل الطلب والروتور",
          description:
            "تتبع الحالات بوضوح: قيد الانتظار، مؤكد، مشحون، مسلم، ولا روتور.",
          status: "Completed",
        },
      ],
      developmentProcess: [
        {
          step: "01",
          title: "فهم السوق الجزائري ومسار الطلبية",
          description:
            "درسنا كيفاش يشري الزبون في الهاتف وحددنا الخطوات اللي يحتاجها التاجر من الإعلان حتى التوصيل.",
        },
        {
          step: "02",
          title: "تطوير الإضافة الخاصة وهيكلة البيانات",
          description:
            "برمجنا إضافة WordPress خاصة بجداول خفيفة لتخزين الطلبيات بسرعة وبلا ضغط على السيرفر.",
        },
        {
          step: "03",
          title: "مصفوفة 58 ولاية واستمارة الطلب",
          description:
            "بنينا قاعدة بيانات الولايات وربطناها بحساب السعر الفوري بلا أي إعادة تحميل للصفحة.",
        },
        {
          step: "04",
          title: "لوحة الإدارة وطبقة شركات الشحن",
          description:
            "خدمنا جدول تسيير الطلبيات وجهزنا بنية مرنة لربط شركات التوصيل مستقبلاً.",
        },
        {
          step: "05",
          title: "ضبط البكسلات وتجربة السرعة",
          description:
            "جربنا أحداث Meta و TikTok، قسنا السرعة على شبكات 4G، وتأكدنا باللي كامل المسار يمشي بلا أخطاء.",
        },
      ],
      showcase: {
        title: "معاينة الواجهات وطريقة الخدمة",
        description:
          "صور حقيقية تبيّن لوحة التحكم المركزية، تسيير أسعار 58 ولاية، وصفحة الطلب في الهاتف.",
        items: [
          {
            url: "/projects/darna.webp",
            caption:
              "النظام كامل: لوحة تحكم على التابليت لإدارة الطلبيات، مع واجهة أسعار الولايات وصفحة الطلب على الهاتف.",
            tag: "نظرة شاملة على النظام",
          },
        ],
      },
      nextProject: {
        slug: "lumen-store",
        title: "متجر Lumen للأزياء",
        category: "تجارة إلكترونية",
      },
    },
  },
};

export function getCaseStudy(slug: string, language: Language = "en"): CaseStudyData | null {
  return caseStudies[language]?.[slug] || caseStudies.en?.[slug] || null;
}

export function getAllCaseStudySlugs(): string[] {
  return Object.keys(caseStudies.en);
}
