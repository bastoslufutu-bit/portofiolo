export const profile = {
  firstName: "Vincent",
  lastName: "LUFUTU",
  fullName: "Vincent LUFUTU",
  alias: "Ingénieur en Computer Engineering",
  role: "Ingénieur & Entrepreneur Digital",
  headline:
    "Je transforme les idées en expériences digitales — du full-stack à l'IA créative, avec l'automatisation et les agents intelligents au cœur de mon travail.",
  bio: "Entrepreneur digital, ingénieur en computer engineering et product builder passionné : je conçois des solutions innovantes qui combinent développement logiciel, intelligence artificielle, automatisation et design créatif.",
  isAvailable: true,
  availabilityLabel: "Disponible pour de nouveaux projets",
  email: "vincentlufutu01@gmail.com",
  location: "En remote · Projets internationaux",
  heroImage: "/images/vincent-hero.png",
  avatarImage: "/images/vincent-avatar.png",
  contactTitle: "Une idée à construire ?",
  contactText:
    "Je suis ouvert aux collaborations, projets innovants et partenariats stratégiques dans l'écosystème de l'innovation digitale. Une idée qui vaut le coup ? Construisons-la ensemble.",
  stack: [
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
};

export const socials = [
  { name: "GitHub", url: "https://github.com/bastoslufutu-bit", icon: "github" },
  { name: "LinkedIn", url: "https://tr.linkedin.com/in/vincent-lufutu", icon: "linkedin" },
  { name: "WhatsApp", url: "https://wa.me/905338748646", icon: "whatsapp" },
];

/**
 * Agenda de prise de rendez-vous (Cal.com).
 * 1. Créer un compte sur https://cal.com (gratuit) avec l'email contact.
 * 2. Créer un type d'événement (ex : "Intro call — 30 min").
 * 3. Remplacer calLink ci-dessous par "votre-nom-utilisateur/nom-evenement".
 * Les disponibilités, la durée, les confirmations email et les rappels
 * se gèrent ensuite directement dans le tableau de bord Cal.com.
 */
export const booking = {
  provider: "cal.com",
  calLink: "vincent-lufutu-sv1odp/30min",
  durationLabel: "30 min",
  platformLabel: "Google Meet",
  email: "vincentlufutu01@gmail.com",
};

export type ShowreelVideo = {
  title: string;
  description: string;
  src: string;
  poster: string;
  tag: string;
};

export const showreel: ShowreelVideo[] = [
  {
    title: "NEXTOWNER — Pub marketplace",
    description:
      "Promotion de la marketplace NextOwner : produits, talents et services réunis au même endroit, à portée de clic.",
    src: "/videos/nextowner-promo.mp4",
    poster: "/videos/nextowner-promo-poster.jpg",
    tag: "Promo produit",
  },
  {
    title: "F&W International DRC SARL",
    description:
      "Publicité animée pour une entreprise de portes en bois à Kinshasa : design, finition et motifs présentés en motion design.",
    src: "/videos/fw-international.mp4",
    poster: "/videos/fw-international-poster.jpg",
    tag: "Publicité marque",
  },
  {
    title: "Cyprus For Christ",
    description:
      "Motion design spirituel réalisé pour présenter le site Cyprus For Christ, un monde en quête de lumière.",
    src: "/videos/cyprus-for-christ.mp4",
    poster: "/videos/cyprus-for-christ-poster.jpg",
    tag: "Motion spirituel",
  },
];

export type Project = {
  title: string;
  description: string;
  image?: string;
  tags: string[];
  url: string;
  category: "real" | "exploration";
  categoryLabel: string;
};

export const projects: Project[] = [
  {
    title: "NEXTOWNER — Marketplace digitale",
    description:
      "Marketplace premium connectant acheteurs, vendeurs et prestataires de services — Côte d'Ivoire, RDC, Nigeria et Chypre du Nord : boutiques, abonnements, messagerie et notifications.",
    image: "/images/projects/nextowner.svg",
    tags: ["Marketplace", "SaaS", "Paiements", "Multilingue"],
    url: "https://www.vlkmarket.com",
    category: "real",
    categoryLabel: "Projet réel",
  },
  {
    title: "CHURCH ERP — Système de gestion d'église",
    description:
      "Un système ERP orienté gestion pour moderniser l'administration et l'organisation des églises : information centralisée et workflows institutionnels structurés.",
    image: "/images/projects/church-erp.svg",
    tags: ["ERP", "Gestion", "Institutions"],
    url: "#work",
    category: "real",
    categoryLabel: "Projet réel",
  },
  {
    title: "Applications Web Full-Stack",
    description:
      "Une collection de projets web : conception, architecture et développement de produits digitaux — authentification, logique métier et tableaux de bord admin.",
    image: "/images/projects/fullstack.svg",
    tags: ["Frontend", "Backend", "Base de données", "Dashboards"],
    url: "#work",
    category: "real",
    categoryLabel: "Projet réel",
  },
  {
    title: "Plateformes de rencontre en ligne",
    description:
      "Conception d'expériences de dating interactives : profils, engagement utilisateur, support multilingue et interface moderne.",
    image: "/images/projects/dating.svg",
    tags: ["Interactif", "UX", "Multilingue"],
    url: "#work",
    category: "exploration",
    categoryLabel: "Exploration",
  },
  {
    title: "Motion Design & Vidéo IA",
    description:
      "À l'intersection de l'innovation, de l'animation et de la création : storytelling visuel percutant, vidéos promotionnelles et direction artistique soignée.",
    image: "/images/projects/motion-ia.svg",
    tags: ["IA générative", "Motion", "Storytelling"],
    url: "#showreel",
    category: "exploration",
    categoryLabel: "Exploration",
  },
  {
    title: "Branding & Identité Visuelle",
    description:
      "Création d'identités visuelles et de supports de communication : logos, affiches publicitaires et visuels marketing digitaux.",
    image: "/images/projects/branding.svg",
    tags: ["Logo", "Identité", "Communication"],
    url: "#work",
    category: "exploration",
    categoryLabel: "Exploration",
  },
  {
    title: "Infrastructure Web & Systèmes d'emails",
    description:
      "Configuration et gestion d'environnements digitaux professionnels : domaines, hébergement, DNS, SMTP et délivrabilité avec Brevo.",
    image: "/images/projects/infra.svg",
    tags: ["DNS", "SMTP", "Brevo", "Hébergement"],
    url: "#work",
    category: "exploration",
    categoryLabel: "Exploration",
  },
  {
    title: "Fintech & Paiements Digitaux",
    description:
      "Recherche et conception autour des services financiers digitaux internationaux : passerelles de paiement, Mobile Money et solutions bancaires digitales.",
    image: "/images/projects/fintech.svg",
    tags: ["Paiements", "Mobile Money", "Fintech"],
    url: "#work",
    category: "exploration",
    categoryLabel: "Exploration",
  },
];

export type Service = {
  title: string;
  description: string;
  image?: string;
};

export const services: Service[] = [
  {
    title: "Développement Full-Stack",
    description:
      "Conception et construction de plateformes digitales, d'applications web et de systèmes interactifs — en pensant l'expérience frontend autant que la fonctionnalité backend.",
  },
  {
    title: "Direction Artistique & Motion Design",
    description:
      "Motion design immersif, visuels animés, vidéos promotionnelles et expériences de storytelling digital de pointe pour valoriser marques et produits.",
  },
  {
    title: "SaaS & Solutions ERP",
    description:
      "Conception et développement de systèmes de gestion, plateformes organisationnelles et outils digitaux qui simplifient les opérations des entreprises et institutions.",
  },
  {
    title: "Marketplaces & E-commerce",
    description:
      "Construction d'expériences commerciales digitales qui connectent vendeurs, clients et prestataires de services sur des plateformes structurées.",
  },
  {
    title: "Applications Web Interactives",
    description:
      "Design de plateformes interactives, d'expériences de rencontre, de communautés en ligne et de produits digitaux centrés utilisateur.",
  },
  {
    title: "IA & Automatisation",
    description:
      "Exploration des systèmes intelligents : agents IA, vision par ordinateur, deep learning, expériences multilingues et workflows automatisés — en Python comme en TypeScript.",
  },
  {
    title: "Branding Digital & Design",
    description:
      "Création d'identités de marque, de logos, de visuels marketing, d'affiches publicitaires et de supports de communication digitale.",
  },
  {
    title: "Infrastructure Web & Systèmes Digitaux",
    description:
      "Domaines, hébergement, emails professionnels, configuration DNS, SMTP, délivrabilité des emails et infrastructure digitale fiable.",
  },
];

export type Experience = {
  company: string;
  role: string;
  period: string;
};

export const experiences: Experience[] = [
  {
    company: "Développement Web Full-Stack",
    role: "Applications web et plateformes interactives de bout en bout",
    period: "01",
  },
  {
    company: "Intelligence Artificielle & Automatisation",
    role: "Agents IA, vision par ordinateur, deep learning et workflows automatisés",
    period: "02",
  },
  {
    company: "Design de Produits Digitaux",
    role: "Du concept à l'interface : des produits structurés, fonctionnels et engageants",
    period: "03",
  },
  {
    company: "Motion Design Assisté par IA",
    role: "Visuels animés et storytelling vidéo avec des outils d'IA générative",
    period: "04",
  },
  {
    company: "SaaS & Systèmes de Gestion (ERP)",
    role: "Plateformes qui simplifient les opérations des entreprises et institutions",
    period: "05",
  },
  {
    company: "E-commerce & Marketplaces",
    role: "Places de marché structurées connectant vendeurs, clients et services",
    period: "06",
  },
  {
    company: "Plateformes Interactives & Dating",
    role: "Communautés en ligne et expériences de rencontre modernes",
    period: "07",
  },
  {
    company: "Fintech & Paiements Digitaux",
    role: "Passerelles de paiement, Mobile Money et solutions bancaires digitales",
    period: "08",
  },
  {
    company: "Infrastructure Web & Hébergement",
    role: "Domaines, hébergement, DNS, emails professionnels et délivrabilité",
    period: "09",
  },
  {
    company: "Branding & Communication Visuelle",
    role: "Identités de marque, logos, affiches et supports de communication",
    period: "10",
  },
];

export const challenges = [
  { id: 1, title: "Le menu cassé", difficulty: "Facile" },
  { id: 2, title: "Le bouton invisible", difficulty: "Facile" },
  { id: 3, title: "Le texte corrompu", difficulty: "Moyen" },
  { id: 4, title: "La console en feu", difficulty: "Moyen" },
  { id: 5, title: "Le planning en conflit", difficulty: "Difficile" },
  { id: 6, title: "La file d'attente", difficulty: "Expert" },
];

export const navItems = [
  { href: "#work", label: "Projets", count: "8" },
  { href: "#showreel", label: "Showreel" },
  { href: "#services", label: "Services", count: "8" },
  { href: "#experience", label: "Expertise", count: "10" },
  { href: "#challenge", label: "Le défi", highlight: true },
  { href: "#contact", label: "Contact" },
];
