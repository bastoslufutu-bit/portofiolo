import type { L } from "@/i18n/config";

/**
 * Contenu du portfolio. Chaque texte visible existe en deux langues : { fr, en }.
 * Les textes de l'interface (boutons, titres) sont dans src/i18n/ui.ts.
 */

export const profile = {
  firstName: "Vincent",
  lastName: "LUFUTU",
  fullName: "Vincent LUFUTU",
  isAvailable: true,
  email: "vincentlufutu01@gmail.com",
  heroImage: "/images/vincent-hero.png",
  avatarImage: "/images/vincent-avatar.png",
  stack: {
    fr: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Python",
      "Automatisation & Workflows",
      "Agents Intelligents",
      "Deep Learning",
      "Computer Vision",
      "SaaS & ERP",
      "Motion Design",
      "DNS & SMTP",
    ],
    en: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Python",
      "Automation & Workflows",
      "AI Agents",
      "Deep Learning",
      "Computer Vision",
      "SaaS & ERP",
      "Motion Design",
      "DNS & SMTP",
    ],
  } satisfies L<string[]>,
};

export const socials = [
  { name: "GitHub", url: "https://github.com/bastoslufutu-bit", icon: "github" },
  { name: "LinkedIn", url: "https://tr.linkedin.com/in/vincent-lufutu", icon: "linkedin" },
  { name: "WhatsApp", url: "https://wa.me/905338748646", icon: "whatsapp" },
];

/**
 * Prise de rendez-vous (Cal.com, embed officiel intégré dans la page).
 * Chaque type de RDV correspond à un "Event Type" du tableau de bord Cal.com :
 * son slug doit exister sur https://cal.com/<username>/<slug>.
 * Durée, questions du formulaire, disponibilités, emails et rappels
 * se règlent dans Cal.com, pas ici.
 */
export type BookingType = {
  id: string;
  label: L;
  audience: L;
  duration: string;
  description: L;
  slug: string;
};

export const booking = {
  username: "vincent-lufutu-sv1odp",
  brandColor: "#d9653b",
  email: "vincentlufutu01@gmail.com",
  types: [
    {
      id: "discovery",
      label: { fr: "Découverte projet", en: "Project discovery" },
      audience: { fr: "Clients", en: "Clients" },
      duration: "30 min",
      description: {
        fr: "Parlons de ton projet : besoin, budget, délais et prochaines étapes.",
        en: "Let's talk about your project: needs, budget, timeline and next steps.",
      },
      slug: "30min",
    },
    {
      id: "recruiter",
      label: { fr: "Échange recruteur", en: "Recruiter intro" },
      audience: { fr: "Recruteurs", en: "Recruiters" },
      duration: "20 min",
      description: {
        fr: "Présentation de mon parcours, de mes projets et du poste que tu proposes.",
        en: "My background, my projects and the role you have in mind.",
      },
      // À créer dans Cal.com : Event Type avec le slug "recruiter-intro" (20 min)
      slug: "recruiter-intro",
    },
    {
      id: "quick",
      label: { fr: "Échange rapide", en: "Quick chat" },
      audience: { fr: "Partenaires & autres", en: "Partners & others" },
      duration: "15 min",
      description: {
        fr: "Une question, une idée de partenariat ou un premier contact.",
        en: "A question, a partnership idea or a first contact.",
      },
      slug: "15min",
    },
  ] satisfies BookingType[],
};

export type ShowreelVideo = {
  title: string;
  description: L;
  src: string;
  poster: string;
  tag: L;
};

export const showreel: ShowreelVideo[] = [
  {
    title: "NEXTOWNER — Marketplace",
    description: {
      fr: "Promotion de la marketplace NextOwner : produits, talents et services réunis au même endroit, à portée de clic.",
      en: "Promo for the NextOwner marketplace: products, talent and services in one place, one click away.",
    },
    src: "/videos/nextowner-promo.mp4",
    poster: "/videos/nextowner-promo-poster.jpg",
    tag: { fr: "Promo produit", en: "Product promo" },
  },
  {
    title: "F&W International DRC SARL",
    description: {
      fr: "Publicité animée pour une entreprise de portes en bois à Kinshasa : design, finition et motifs présentés en motion design.",
      en: "Animated commercial for a wooden door company in Kinshasa: design, finish and patterns brought to life in motion.",
    },
    src: "/videos/fw-international.mp4",
    poster: "/videos/fw-international-poster.jpg",
    tag: { fr: "Publicité marque", en: "Brand commercial" },
  },
  {
    title: "Cyprus For Christ",
    description: {
      fr: "Motion design spirituel réalisé pour présenter le site Cyprus For Christ, un monde en quête de lumière.",
      en: "Spiritual motion piece introducing the Cyprus For Christ website, a world in search of light.",
    },
    src: "/videos/cyprus-for-christ.mp4",
    poster: "/videos/cyprus-for-christ-poster.jpg",
    tag: { fr: "Motion spirituel", en: "Spiritual motion" },
  },
];

export type Project = {
  title: L;
  description: L;
  image?: string;
  tags: L<string[]>;
  url: string;
  category: "real" | "exploration";
};

export const projects: Project[] = [
  {
    title: { fr: "NEXTOWNER — Marketplace digitale", en: "NEXTOWNER — Digital marketplace" },
    description: {
      fr: "Marketplace premium connectant acheteurs, vendeurs et prestataires de services — Côte d'Ivoire, RDC, Nigeria et Chypre du Nord : boutiques, abonnements, messagerie et notifications.",
      en: "Premium marketplace connecting buyers, sellers and service providers across Côte d'Ivoire, DRC, Nigeria and Northern Cyprus: storefronts, subscriptions, messaging and notifications.",
    },
    image: "/images/projects/nextowner.svg",
    tags: {
      fr: ["Marketplace", "SaaS", "Paiements", "Multilingue"],
      en: ["Marketplace", "SaaS", "Payments", "Multilingual"],
    },
    url: "https://www.vlkmarket.com",
    category: "real",
  },
  {
    title: { fr: "CHURCH ERP — Système de gestion d'église", en: "CHURCH ERP — Church management system" },
    description: {
      fr: "Un système ERP orienté gestion pour moderniser l'administration et l'organisation des églises : information centralisée et workflows institutionnels structurés.",
      en: "A management-focused ERP that modernises church administration and organisation: centralised information and structured institutional workflows.",
    },
    image: "/images/projects/church-erp.svg",
    tags: { fr: ["ERP", "Gestion", "Institutions"], en: ["ERP", "Management", "Institutions"] },
    url: "#work",
    category: "real",
  },
  {
    title: { fr: "Applications Web Full-Stack", en: "Full-Stack Web Applications" },
    description: {
      fr: "Une collection de projets web : conception, architecture et développement de produits digitaux — authentification, logique métier et tableaux de bord admin.",
      en: "A collection of web projects: design, architecture and development of digital products — authentication, business logic and admin dashboards.",
    },
    image: "/images/projects/fullstack.svg",
    tags: {
      fr: ["Frontend", "Backend", "Base de données", "Dashboards"],
      en: ["Frontend", "Backend", "Database", "Dashboards"],
    },
    url: "#work",
    category: "real",
  },
  {
    title: { fr: "Plateformes de rencontre en ligne", en: "Online dating platforms" },
    description: {
      fr: "Conception d'expériences de dating interactives : profils, engagement utilisateur, support multilingue et interface moderne.",
      en: "Designing interactive dating experiences: profiles, user engagement, multilingual support and a modern interface.",
    },
    image: "/images/projects/dating.svg",
    tags: { fr: ["Interactif", "UX", "Multilingue"], en: ["Interactive", "UX", "Multilingual"] },
    url: "#work",
    category: "exploration",
  },
  {
    title: { fr: "Motion Design & Vidéo IA", en: "Motion Design & AI Video" },
    description: {
      fr: "À l'intersection de l'innovation, de l'animation et de la création : storytelling visuel percutant, vidéos promotionnelles et direction artistique soignée.",
      en: "Where innovation, animation and creativity meet: impactful visual storytelling, promotional videos and polished art direction.",
    },
    image: "/images/projects/motion-ia.svg",
    tags: {
      fr: ["IA générative", "Motion", "Storytelling"],
      en: ["Generative AI", "Motion", "Storytelling"],
    },
    url: "#showreel",
    category: "exploration",
  },
  {
    title: { fr: "Branding & Identité Visuelle", en: "Branding & Visual Identity" },
    description: {
      fr: "Création d'identités visuelles et de supports de communication : logos, affiches publicitaires et visuels marketing digitaux.",
      en: "Visual identities and communication assets: logos, advertising posters and digital marketing visuals.",
    },
    image: "/images/projects/branding.svg",
    tags: { fr: ["Logo", "Identité", "Communication"], en: ["Logo", "Identity", "Communication"] },
    url: "#work",
    category: "exploration",
  },
  {
    title: { fr: "Infrastructure Web & Systèmes d'emails", en: "Web Infrastructure & Email Systems" },
    description: {
      fr: "Configuration et gestion d'environnements digitaux professionnels : domaines, hébergement, DNS, SMTP et délivrabilité avec Brevo.",
      en: "Setting up and running professional digital environments: domains, hosting, DNS, SMTP and deliverability with Brevo.",
    },
    image: "/images/projects/infra.svg",
    tags: {
      fr: ["DNS", "SMTP", "Brevo", "Hébergement"],
      en: ["DNS", "SMTP", "Brevo", "Hosting"],
    },
    url: "#work",
    category: "exploration",
  },
  {
    title: { fr: "Fintech & Paiements Digitaux", en: "Fintech & Digital Payments" },
    description: {
      fr: "Recherche et conception autour des services financiers digitaux internationaux : passerelles de paiement, Mobile Money et solutions bancaires digitales.",
      en: "Research and design around international digital financial services: payment gateways, Mobile Money and digital banking solutions.",
    },
    image: "/images/projects/fintech.svg",
    tags: {
      fr: ["Paiements", "Mobile Money", "Fintech"],
      en: ["Payments", "Mobile Money", "Fintech"],
    },
    url: "#work",
    category: "exploration",
  },
];

export type Service = {
  title: L;
  description: L;
};

export const services: Service[] = [
  {
    title: { fr: "Développement Full-Stack", en: "Full-Stack Development" },
    description: {
      fr: "Conception et construction de plateformes digitales, d'applications web et de systèmes interactifs — en pensant l'expérience frontend autant que la fonctionnalité backend.",
      en: "Designing and building digital platforms, web applications and interactive systems — with as much care for the frontend experience as for backend functionality.",
    },
  },
  {
    title: { fr: "Direction Artistique & Motion Design", en: "Art Direction & Motion Design" },
    description: {
      fr: "Motion design immersif, visuels animés, vidéos promotionnelles et expériences de storytelling digital de pointe pour valoriser marques et produits.",
      en: "Immersive motion design, animated visuals, promotional videos and cutting-edge digital storytelling that make brands and products shine.",
    },
  },
  {
    title: { fr: "SaaS & Solutions ERP", en: "SaaS & ERP Solutions" },
    description: {
      fr: "Conception et développement de systèmes de gestion, plateformes organisationnelles et outils digitaux qui simplifient les opérations des entreprises et institutions.",
      en: "Designing and developing management systems, organisational platforms and digital tools that simplify operations for businesses and institutions.",
    },
  },
  {
    title: { fr: "Marketplaces & E-commerce", en: "Marketplaces & E-commerce" },
    description: {
      fr: "Construction d'expériences commerciales digitales qui connectent vendeurs, clients et prestataires de services sur des plateformes structurées.",
      en: "Building digital commerce experiences that connect sellers, customers and service providers on structured platforms.",
    },
  },
  {
    title: { fr: "Applications Web Interactives", en: "Interactive Web Applications" },
    description: {
      fr: "Design de plateformes interactives, d'expériences de rencontre, de communautés en ligne et de produits digitaux centrés utilisateur.",
      en: "Designing interactive platforms, dating experiences, online communities and user-centred digital products.",
    },
  },
  {
    title: { fr: "IA & Automatisation", en: "AI & Automation" },
    description: {
      fr: "Exploration des systèmes intelligents : agents IA, vision par ordinateur, deep learning, expériences multilingues et workflows automatisés — en Python comme en TypeScript.",
      en: "Exploring intelligent systems: AI agents, computer vision, deep learning, multilingual experiences and automated workflows — in Python and TypeScript.",
    },
  },
  {
    title: { fr: "Branding Digital & Design", en: "Digital Branding & Design" },
    description: {
      fr: "Création d'identités de marque, de logos, de visuels marketing, d'affiches publicitaires et de supports de communication digitale.",
      en: "Creating brand identities, logos, marketing visuals, advertising posters and digital communication assets.",
    },
  },
  {
    title: { fr: "Infrastructure Web & Systèmes Digitaux", en: "Web Infrastructure & Digital Systems" },
    description: {
      fr: "Domaines, hébergement, emails professionnels, configuration DNS, SMTP, délivrabilité des emails et infrastructure digitale fiable.",
      en: "Domains, hosting, professional email, DNS configuration, SMTP, email deliverability and reliable digital infrastructure.",
    },
  },
];

export type Experience = {
  title: L;
  detail: L;
};

export const experiences: Experience[] = [
  {
    title: { fr: "Développement Web Full-Stack", en: "Full-Stack Web Development" },
    detail: {
      fr: "Applications web et plateformes interactives de bout en bout",
      en: "End-to-end web applications and interactive platforms",
    },
  },
  {
    title: { fr: "Intelligence Artificielle & Automatisation", en: "Artificial Intelligence & Automation" },
    detail: {
      fr: "Agents IA, vision par ordinateur, deep learning et workflows automatisés",
      en: "AI agents, computer vision, deep learning and automated workflows",
    },
  },
  {
    title: { fr: "Design de Produits Digitaux", en: "Digital Product Design" },
    detail: {
      fr: "Du concept à l'interface : des produits structurés, fonctionnels et engageants",
      en: "From concept to interface: structured, functional and engaging products",
    },
  },
  {
    title: { fr: "Motion Design Assisté par IA", en: "AI-Assisted Motion Design" },
    detail: {
      fr: "Visuels animés et storytelling vidéo avec des outils d'IA générative",
      en: "Animated visuals and video storytelling with generative AI tools",
    },
  },
  {
    title: { fr: "SaaS & Systèmes de Gestion (ERP)", en: "SaaS & Management Systems (ERP)" },
    detail: {
      fr: "Plateformes qui simplifient les opérations des entreprises et institutions",
      en: "Platforms that simplify operations for businesses and institutions",
    },
  },
  {
    title: { fr: "E-commerce & Marketplaces", en: "E-commerce & Marketplaces" },
    detail: {
      fr: "Places de marché structurées connectant vendeurs, clients et services",
      en: "Structured marketplaces connecting sellers, customers and services",
    },
  },
  {
    title: { fr: "Plateformes Interactives & Dating", en: "Interactive Platforms & Dating" },
    detail: {
      fr: "Communautés en ligne et expériences de rencontre modernes",
      en: "Online communities and modern dating experiences",
    },
  },
  {
    title: { fr: "Fintech & Paiements Digitaux", en: "Fintech & Digital Payments" },
    detail: {
      fr: "Passerelles de paiement, Mobile Money et solutions bancaires digitales",
      en: "Payment gateways, Mobile Money and digital banking solutions",
    },
  },
  {
    title: { fr: "Infrastructure Web & Hébergement", en: "Web Infrastructure & Hosting" },
    detail: {
      fr: "Domaines, hébergement, DNS, emails professionnels et délivrabilité",
      en: "Domains, hosting, DNS, professional email and deliverability",
    },
  },
  {
    title: { fr: "Branding & Communication Visuelle", en: "Branding & Visual Communication" },
    detail: {
      fr: "Identités de marque, logos, affiches et supports de communication",
      en: "Brand identities, logos, posters and communication assets",
    },
  },
];

export type Difficulty = "easy" | "medium" | "hard" | "expert";

export type ChallengeStep = {
  id: number;
  title: L;
  difficulty: Difficulty;
  instruction: L;
  initialCode: L;
  hint: L;
};

export const challengeSteps: ChallengeStep[] = [
  {
    id: 1,
    title: { fr: "Le menu cassé", en: "The broken menu" },
    difficulty: "easy",
    instruction: {
      fr: "Le menu ne s'ouvre pas lorsqu'on clique sur le bouton. Corrige la fonction toggle pour inverser la valeur de isOpen.",
      en: "The menu doesn't open when the button is clicked. Fix the toggle function so it flips the value of isOpen.",
    },
    initialCode: {
      fr: `function toggleMenu(isOpen) {\n  // Le menu reste toujours fermé !\n  return false;\n}`,
      en: `function toggleMenu(isOpen) {\n  // The menu always stays closed!\n  return false;\n}`,
    },
    hint: {
      fr: "Pense à l'opérateur d'inversion logique !",
      en: "Think about the logical NOT operator!",
    },
  },
  {
    id: 2,
    title: { fr: "Le bouton invisible", en: "The invisible button" },
    difficulty: "easy",
    instruction: {
      fr: "Le bouton d'action principal a une opacité presque nulle et est introuvable. Rétablis son style pour qu'il soit pleinement visible.",
      en: "The main call-to-action button is almost fully transparent and impossible to find. Restore its style so it's fully visible.",
    },
    initialCode: {
      fr: `const buttonStyle = {\n  display: "flex",\n  opacity: 0.04,\n  pointerEvents: "none"\n};`,
      en: `const buttonStyle = {\n  display: "flex",\n  opacity: 0.04,\n  pointerEvents: "none"\n};`,
    },
    hint: {
      fr: "Passe l'opacité à 1 et active les pointerEvents.",
      en: "Set opacity to 1 and enable pointerEvents.",
    },
  },
  {
    id: 3,
    title: { fr: "Le texte corrompu", en: "The corrupted text" },
    difficulty: "medium",
    instruction: {
      fr: "L'encodage du nom a sauté : 'Vincent LÃFUTU'. Répare la chaîne.",
      en: "The name's encoding broke: 'Vincent LÃFUTU'. Fix the string.",
    },
    initialCode: { fr: `const name = "Vincent LÃFUTU";`, en: `const name = "Vincent LÃFUTU";` },
    hint: {
      fr: "Remplace les caractères mal encodés par 'Vincent Lufutu'.",
      en: "Replace the broken characters with 'Vincent Lufutu'.",
    },
  },
  {
    id: 4,
    title: { fr: "La console en feu", en: "The console on fire" },
    difficulty: "medium",
    instruction: {
      fr: "Uncaught TypeError: Cannot read properties of undefined (reading 'map'). Protège l'appel de map contre les tableaux non définis.",
      en: "Uncaught TypeError: Cannot read properties of undefined (reading 'map'). Guard the map call against undefined arrays.",
    },
    initialCode: {
      fr: `function renderItems(items) {\n  return items.map(item => item.name);\n}`,
      en: `function renderItems(items) {\n  return items.map(item => item.name);\n}`,
    },
    hint: {
      fr: "Utilise le chaînage optionnel items?.map ou une valeur par défaut (items || []).",
      en: "Use optional chaining items?.map or a default value (items || []).",
    },
  },
  {
    id: 5,
    title: { fr: "Le planning en conflit", en: "The scheduling conflict" },
    difficulty: "hard",
    instruction: {
      fr: "Deux rendez-vous se chevauchent si startA < endB et startB < endA. Complète la détection de conflit.",
      en: "Two meetings overlap if startA < endB and startB < endA. Complete the conflict detection.",
    },
    initialCode: {
      fr: `function hasConflict(slotA, slotB) {\n  return false; // Détecte le conflit\n}`,
      en: `function hasConflict(slotA, slotB) {\n  return false; // Detect the conflict\n}`,
    },
    hint: {
      fr: "Vérifie si slotA.start < slotB.end && slotB.start < slotA.end",
      en: "Check whether slotA.start < slotB.end && slotB.start < slotA.end",
    },
  },
  {
    id: 6,
    title: { fr: "La file d'attente", en: "The queue" },
    difficulty: "expert",
    instruction: {
      fr: "Les requêtes asynchrones doivent être traitées séquentiellement, mais elles s'exécutent en désordre. Utilise async/await.",
      en: "Async requests must be processed one after another, but they run out of order. Use async/await.",
    },
    initialCode: {
      fr: `function processQueue(tasks) {\n  tasks.forEach(task => task());\n}`,
      en: `function processQueue(tasks) {\n  tasks.forEach(task => task());\n}`,
    },
    hint: {
      fr: "Remplace forEach par une boucle for...of avec await !",
      en: "Replace forEach with a for...of loop using await!",
    },
  },
];

export type NavItem = {
  href: string;
  key: "work" | "showreel" | "services" | "expertise" | "challenge" | "contact";
  count?: string;
  highlight?: boolean;
};

export const navItems: NavItem[] = [
  { href: "#work", key: "work", count: "8" },
  { href: "#showreel", key: "showreel" },
  { href: "#services", key: "services", count: "8" },
  { href: "#experience", key: "expertise", count: "10" },
  { href: "#challenge", key: "challenge", highlight: true },
  { href: "#contact", key: "contact" },
];
