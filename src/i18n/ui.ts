import type { Locale } from "./config";

/**
 * Textes de l'interface (boutons, titres de section, messages).
 * Le contenu (projets, services, vidéos…) est dans src/lib/data.ts.
 */
const fr = {
  meta: {
    title: "Vincent LUFUTU — Ingénieur & Entrepreneur Digital",
    description:
      "Portfolio de Vincent LUFUTU, ingénieur en computer engineering : entrepreneur digital, builder full-stack et créateur technologique IA. Projets, services, expertise et prise de rendez-vous.",
    ogDescription:
      "Transformer les idées en expériences digitales : full-stack, IA & automatisation. Projets, showreel et collaborations.",
  },
  nav: {
    work: "Projets",
    showreel: "Showreel",
    services: "Services",
    expertise: "Expertise",
    challenge: "Le défi",
    contact: "Contact",
    cta: "Parlons-en",
    ctaShort: "RDV",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    backToTop: "Retour en haut",
    switchLanguage: "Changer de langue",
  },
  availability: { long: "Disponible pour de nouveaux projets", short: "Disponible" },
  preloader: { hello: "Bonjour", tagline: "Vincent LUFUTU · Entrepreneur Digital" },
  cursor: { view: "Voir", play: "Lire" },
  hero: {
    alias: "Ingénieur en Computer Engineering",
    role: "Ingénieur & Entrepreneur Digital",
    headline:
      "Je transforme les idées en expériences digitales — du full-stack à l'IA créative, avec l'automatisation et les agents intelligents au cœur de mon travail.",
    cta: "Collaborons",
    portraitAlt: "Portrait de Vincent LUFUTU",
    badgeLabel: "Relever le défi du développeur",
  },
  marquee: { label: "Stack technique" },
  projects: {
    ghost: "Portfolio",
    title: "/PROJETS CHOISIS",
    intro:
      "Des produits que j'ai conçus et développés seul, du design à la mise en production. Certains tournent déjà chez des clients, d'autres arrivent bientôt.",
    all: "Tous",
    shipped: "En production",
    building: "En cours",
    status: { live: "En ligne", inUse: "Utilisé par un client", building: "En développement" },
    solo: "Projet solo",
    visit: "Voir le site",
  },
  showreel: {
    title: "/SHOWREEL",
    intro:
      "Des créations animées et spots publicitaires percutants — cliquez sur une vidéo pour la regarder avec le son.",
    playLabel: "Lire la vidéo",
    close: "Fermer la vidéo",
    unmute: "🔊 Activer le son",
  },
  services: { title: "/SERVICES" },
  expertise: { title: "/EXPERTISE", count: "10 domaines d'intervention" },
  challenge: {
    badge: "/LE DÉFI · 6 bugs en production",
    description:
      "Répare un menu qui ne s'ouvre plus, retrouve un bouton invisible, déchiffre un texte corrompu, fais taire une console en feu… puis affronte deux exercices de senior. Vincent a fait",
    descriptionEnd: "Et toi ?",
    start: "Relever le défi",
    meta: "≈ 15 min · 26 joueurs",
    hallOfFame: "Hall of fame",
    top: "top 5",
    developer: "le développeur · score à battre",
    unavailable: "classement indisponible",
    level: "Niveau",
    hint: "💡 Indice :",
    success: "🎉 Bravo ! Bug résolu avec succès.",
    failure: "❌ Pas tout à fait. Indice :",
    shortcut: "Ctrl+Entrée ou clique sur Tester",
    test: "Tester & Valider ⚡",
    close: "Fermer le défi",
    doneTitle: "DÉFI TERMINÉ !",
    doneText: (time: string) => `Tu as réparé les 6 bugs en ${time} !`,
    yourScore: "TON SCORE",
    devScore: "SCORE DE VINCENT",
    win: "👑 Incroyable ! Tu es officiellement meilleur que le développeur !",
    lose: "👏 Très beau score ! Recommence pour battre les 1080 points de Vincent !",
    difficulty: { easy: "Facile", medium: "Moyen", hard: "Difficile", expert: "Expert" },
  },
  booking: {
    title: "/RENDEZ-VOUS",
    intro:
      "Choisis le type d'échange, puis un créneau libre. Tu reçois aussitôt une confirmation par email avec le lien de la visio.",
    pills: [
      "💻 Visio (lien envoyé par email)",
      "🌍 Heures affichées dans ton fuseau",
      "✉️ Confirmation & rappels par email",
      "🤝 Sans engagement",
    ],
    typeLabel: "Type de rendez-vous",
    loading: "Chargement de l'agenda…",
    failed: "L'agenda n'a pas pu se charger ici.",
    openDirect: "Ouvrir l'agenda dans un nouvel onglet",
    noSlot: "Aucun créneau ne te convient ? Écris-moi à",
  },
  contact: {
    title: "Une idée à construire ?",
    text: "Je suis ouvert aux collaborations, projets innovants et partenariats stratégiques dans l'écosystème de l'innovation digitale. Une idée qui vaut le coup ? Construisons-la ensemble.",
    email: "Me contacter",
    book: "Réserver un appel",
    cv: "Télécharger mon CV",
  },
  footer: {
    tagline: "Entrepreneur Digital",
    basedIn: "Basé à Lefkoşa, Chypre du Nord",
    localTime: "heure locale",
    backToTop: "Retour en haut",
  },
};

export type UiStrings = typeof fr;

const en: UiStrings = {
  meta: {
    title: "Vincent LUFUTU — Engineer & Digital Entrepreneur",
    description:
      "Portfolio of Vincent LUFUTU, computer engineer: digital entrepreneur, full-stack builder and AI creator. Projects, services, expertise and call booking.",
    ogDescription:
      "Turning ideas into digital experiences: full-stack, AI & automation. Projects, showreel and collaborations.",
  },
  nav: {
    work: "Work",
    showreel: "Showreel",
    services: "Services",
    expertise: "Expertise",
    challenge: "The challenge",
    contact: "Contact",
    cta: "Let's talk",
    ctaShort: "Book",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    backToTop: "Back to top",
    switchLanguage: "Switch language",
  },
  availability: { long: "Available for new projects", short: "Available" },
  preloader: { hello: "Hello", tagline: "Vincent LUFUTU · Digital Entrepreneur" },
  cursor: { view: "View", play: "Play" },
  hero: {
    alias: "Computer Engineer",
    role: "Engineer & Digital Entrepreneur",
    headline:
      "I turn ideas into digital experiences — from full-stack to creative AI, with automation and intelligent agents at the core of my work.",
    cta: "Let's work together",
    portraitAlt: "Portrait of Vincent LUFUTU",
    badgeLabel: "Take the developer challenge",
  },
  marquee: { label: "Tech stack" },
  projects: {
    ghost: "Portfolio",
    title: "/SELECTED WORK",
    intro:
      "Products I designed and built on my own, from the first sketch to production. Some already run for clients, others are on their way.",
    all: "All",
    shipped: "In production",
    building: "In progress",
    status: { live: "Live", inUse: "Used by a client", building: "In development" },
    solo: "Solo build",
    visit: "Visit the site",
  },
  showreel: {
    title: "/SHOWREEL",
    intro: "Motion pieces and punchy commercials — click a video to watch it with sound.",
    playLabel: "Play video",
    close: "Close video",
    unmute: "🔊 Turn sound on",
  },
  services: { title: "/SERVICES" },
  expertise: { title: "/EXPERTISE", count: "10 areas of expertise" },
  challenge: {
    badge: "/THE CHALLENGE · 6 bugs in production",
    description:
      "Fix a menu that won't open, find an invisible button, decode corrupted text, silence a console on fire… then take on two senior-level exercises. Vincent scored",
    descriptionEnd: "Can you beat him?",
    start: "Take the challenge",
    meta: "≈ 15 min · 26 players",
    hallOfFame: "Hall of fame",
    top: "top 5",
    developer: "the developer · score to beat",
    unavailable: "leaderboard unavailable",
    level: "Level",
    hint: "💡 Hint:",
    success: "🎉 Nice! Bug fixed.",
    failure: "❌ Not quite. Hint:",
    shortcut: "Ctrl+Enter or click Test",
    test: "Test & Submit ⚡",
    close: "Close the challenge",
    doneTitle: "CHALLENGE COMPLETE!",
    doneText: (time: string) => `You fixed all 6 bugs in ${time}!`,
    yourScore: "YOUR SCORE",
    devScore: "VINCENT'S SCORE",
    win: "👑 Amazing! You're officially better than the developer!",
    lose: "👏 Great score! Try again to beat Vincent's 1080 points!",
    difficulty: { easy: "Easy", medium: "Medium", hard: "Hard", expert: "Expert" },
  },
  booking: {
    title: "/BOOK A CALL",
    intro:
      "Pick the type of call, then a free slot. You'll instantly get an email confirmation with the video call link.",
    pills: [
      "💻 Video call (link sent by email)",
      "🌍 Times shown in your time zone",
      "✉️ Email confirmation & reminders",
      "🤝 No commitment",
    ],
    typeLabel: "Type of call",
    loading: "Loading the calendar…",
    failed: "The calendar couldn't load here.",
    openDirect: "Open the calendar in a new tab",
    noSlot: "No slot works for you? Email me at",
  },
  contact: {
    title: "Got an idea to build?",
    text: "I'm open to collaborations, innovative projects and strategic partnerships across the digital innovation space. Got an idea worth building? Let's build it together.",
    email: "Get in touch",
    book: "Book a call",
    cv: "Download my CV",
  },
  footer: {
    tagline: "Digital Entrepreneur",
    basedIn: "Based in Lefkoşa, North Cyprus",
    localTime: "local time",
    backToTop: "Back to top",
  },
};

export const ui: Record<Locale, UiStrings> = { fr, en };
