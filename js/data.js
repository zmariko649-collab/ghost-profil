/* ============================================================
   GHOSTZ223 — Portfolio de Zoumana Mariko
   FICHIER DE DONNÉES CENTRAL (structure type CMS)
   ------------------------------------------------------------
   ➜ Pour ajouter un projet : ajoute un objet dans PROJETS.
   ➜ Pour modifier un lien social : mets à jour CONFIG.
   Aucune modification de l'interface n'est nécessaire.
   ============================================================ */

/* ---------- CONFIGURATION ---------- */
const CONFIG = {
  github: "https://github.com/Ghostz223",
  telegram: "https://t.me/Ghostz223",
  whatsappChannel: "https://whatsapp.com/channel/0029Vb7Umyz9xVJh8XmqXe1i",
  whatsappNumber: "+223 89 33 37 39",
  whatsappBase: "https://wa.me/22389333739",
  whatsappContactMessage: "Bonjour Zoumana, je viens de visiter ton portfolio et je souhaite te contacter.",
  whatsappServiceMessage: "Bonjour, je suis intéressé par la création d'un site web professionnel pour ma boutique. Je souhaite discuter de ce service.",
  email: "zmariko9087@gmail.com",
  storeUrl: "https://ghosthu.mychariow.co",
  cvUrl: null,
};

const waLink = (text) => `${CONFIG.whatsappBase}?text=${encodeURIComponent(text)}`;

/* ---------- COMPÉTENCES ---------- */
const SKILLS = [
  {
    icon: "💻", title: "Développement", count: 8,
    badges: ["Python", "Java", "Kotlin", "JavaScript", "HTML", "CSS", "React", "Tailwind CSS"],
  },
  {
    icon: "📱", title: "Android", count: 6,
    badges: ["Android Studio", "CodeAssist", "Kotlin / Java", "Gradle", "APIs Android", "Interfaces mobiles"],
  },
  {
    icon: "🗄️", title: "Backend & données", count: 4,
    badges: ["Supabase", "PostgreSQL", "Authentification", "APIs REST"],
  },
  {
    icon: "🤖", title: "Intelligence artificielle", count: 7,
    badges: ["APIs LLM", "Groq", "OpenRouter", "Assistants IA", "Traitement de documents", "Génération de quiz", "Modèles locaux"],
  },
  {
    icon: "🛠️", title: "Outils", count: 8,
    badges: ["Git", "GitHub", "Termux", "Linux", "GitHub Codespaces", "Google Cloud Shell", "npm", "Node.js"],
  },
  {
    icon: "🛡️", title: "Cybersécurité", count: 6, defensive: true,
    badges: ["Sécurité web", "Analyse de sécurité", "Compréhension des réseaux", "Linux", "Scripts d'automatisation", "Tests autorisés"],
    note: "Apprentissage en sécurité défensive — uniquement dans des environnements autorisés.",
  },
];

/* ---------- PROJETS (structure CMS) ----------
   catégorie : ["android"] ["web"] ["ia"] ["linux"] ["experimentations"]
   statut : { label, tone: "building" | "concept" | "lab" | "exp" }
*/
const PROJECTS = [
  {
    title: "Ghost Hub",
    categories: ["android"],
    categoryLabel: "Android • Outils • Kotlin",
    status: { label: "En ligne", tone: "building" },
    description: "Application Android native gratuite qui réunit 17 outils essentiels : convertisseur de devises, météo, traducteur, dictionnaire, TikTok DL, QR Code, calculatrice, mots de passe, Base64 & hash, IMC et plus. Sans compte et sans publicité.",
    image: "assets/projects/ghosthub.svg",
    technologies: ["Kotlin", "Android", "Android Studio"],
    link: "https://ghost-hub-m009ze.freebuff.site/",
    github: null,
  },
  {
    title: "EduNote / EduMind",
    categories: ["ia", "web", "android"],
    categoryLabel: "Éducation • IA • Android / Web",
    status: { label: "En développement", tone: "building" },
    description: "Une plateforme éducative pensée pour aider les étudiants à apprendre plus efficacement grâce aux outils numériques et à l'intelligence artificielle.",
    image: "assets/projects/edunote.svg",
    technologies: ["React", "Android", "Supabase", "APIs IA", "Groq"],
    link: "https://edunote-telecharger.vercel.app",
    github: null,
  },
  {
    title: "Fire Chat Clan",
    categories: ["web"],
    categoryLabel: "Web • Gaming • Communauté",
    status: { label: "Expérimentation", tone: "exp" },
    description: "Une plateforme de discussion destinée à une communauté de joueurs de Free Fire : une expérimentation de création d'une plateforme communautaire.",
    image: "assets/projects/firechat.svg",
    technologies: ["JavaScript", "HTML / CSS", "Supabase", "APIs REST"],
    link: "https://firechat-clan.vercel.app",
    github: null,
  },
  {
    title: "CodeLab",
    categories: ["web"],
    categoryLabel: "Web • Éducation • PWA",
    status: { label: "En ligne", tone: "building" },
    description: "Plateforme gratuite d'apprentissage de la programmation : 24 leçons en six parcours (Python, JavaScript, HTML/CSS, TypeScript, SQL, Bash), avec éditeur de code, exercices corrigés automatiquement, progression, badges et streaks.",
    image: "assets/projects/codelab.svg",
    technologies: ["JavaScript", "HTML / CSS", "PWA"],
    link: "https://codelabz223.lovable.app",
    github: null,
  },
  {
    title: "NexusAI",
    categories: ["ia", "android"],
    categoryLabel: "IA • Android",
    status: { label: "Concept", tone: "concept" },
    description: "Concept d'application mobile intégrant un assistant d'intelligence artificielle grâce à une API LLM : chat IA, interface conversationnelle et tableau de bord.",
    image: "assets/projects/nexusai.svg",
    technologies: ["Android", "CodeAssist", "Groq", "Supabase"],
    link: "#",
    github: null,
  },
  {
    title: "Expérimentations Termux & Linux",
    categories: ["linux", "experimentations"],
    categoryLabel: "Linux • DevOps • Cybersécurité",
    status: { label: "Laboratoire", tone: "lab" },
    description: "Mon laboratoire personnel d'apprentissage : environnement Linux directement depuis Android, développement mobile, outils CLI et automatisation.",
    image: "assets/projects/termux.svg",
    technologies: ["Termux", "Linux", "Bash", "Git", "Node.js", "Python"],
    link: "#",
    github: null,
  },
  {
    title: "Applications & prototypes Android",
    categories: ["android", "experimentations"],
    categoryLabel: "Android • Prototypes",
    status: { label: "En cours", tone: "building" },
    description: "Mes expérimentations Android : interfaces mobiles, APIs, authentification et applications utilisant l'IA. Des prototypes seront bientôt remplacés par mes véritables applications.",
    image: "assets/projects/android.svg",
    technologies: ["Kotlin", "Java", "Gradle", "CodeAssist"],
    link: "#",
    github: null,
  },
];

/* ---------- FILTRES PROJETS ---------- */
const FILTERS = [
  { key: "all", label: "Tous" },
  { key: "android", label: "Android" },
  { key: "web", label: "Web" },
  { key: "ia", label: "IA" },
  { key: "linux", label: "Linux" },
  { key: "experimentations", label: "Expérimentations" },
];

/* ---------- SERVICES & BOUTIQUE ---------- */
const SERVICES = [
  {
    icon: "🛍️",
    title: "Sites web pour boutiques",
    text: "Présenter les articles, les prix et recevoir les commandes sur WhatsApp. Chaque site est construit sur mesure : le devis se discute sur WhatsApp, selon les produits et les besoins.",
    tags: ["Responsive", "Catalogue produits", "Commandes WhatsApp"],
    link: waLink(CONFIG.whatsappServiceMessage),
    linkLabel: "Discuter sur WhatsApp",
  },
  {
    icon: "📦",
    title: "GhostHub Store",
    text: "Ma boutique numérique : produits digitaux et formations pour apprendre et développer ses compétences.",
    tags: ["Produits digitaux", "Formations"],
    link: CONFIG.storeUrl,
    linkLabel: "Visiter la boutique",
  },
];

/* ---------- PARCOURS (timeline) ---------- */
const TIMELINE = [
  { num: "01", title: "Début", text: "Découverte de l'informatique et des technologies numériques.", current: false },
  { num: "02", title: "Exploration", text: "Découverte de Python, Linux, Termux, Android et du développement web.", current: false },
  { num: "03", title: "Intelligence artificielle", text: "Découverte des APIs IA, des modèles de langage et intégration de l'IA dans mes projets.", current: false },
  { num: "04", title: "Création de projets", text: "Développement de plusieurs prototypes et applications personnelles.", current: false },
  { num: "05", title: "Aujourd'hui", text: "Je continue à apprendre, expérimenter et construire de nouveaux projets.", current: true },
];

/* ---------- TECHNOLOGIES EXPLORÉES ----------
   simple-icons : https://cdn.simpleicons.org/[slug]/[couleur]
   Si le slug n'existe pas, mettre icon: null → affichage avec initiale.
*/
const TECHNOLOGIES = [
  { name: "Python", icon: "python", color: "#3776AB" },
  { name: "Java", icon: "openjdk", color: "#F89820" },
  { name: "Kotlin", icon: "kotlin", color: "#7F52FF" },
  { name: "JavaScript", icon: "javascript", color: "#F7DF1E" },
  { name: "React", icon: "react", color: "#61DAFB" },
  { name: "Tailwind CSS", icon: "tailwindcss", color: "#06B6D4" },
  { name: "Supabase", icon: "supabase", color: "#3FCF8E" },
  { name: "PostgreSQL", icon: "postgresql", color: "#4169E1" },
  { name: "GitHub", icon: "github", color: "#FFFFFF" },
  { name: "Termux", icon: null, color: "#22d3ee" },
  { name: "Linux", icon: "linux", color: "#FCC624" },
  { name: "Node.js", icon: "nodedotjs", color: "#5FA04E" },
  { name: "Groq", icon: null, color: "#F55036" },
  { name: "OpenRouter", icon: null, color: "#8b5cf6" },
  { name: "GitHub Codespaces", icon: "github", color: "#9aa3b2" },
  { name: "Google Cloud", icon: "googlecloud", color: "#4285F4" },
];

