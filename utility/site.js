// Domaine public du site : seule source de vérité pour les URL absolues (canonical, sitemap, robots, OpenGraph)
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.cscreativ.com").replace(/\/$/, "");

export const DEFAULT_OG_IMAGE = "/assets/images/services/create-website.webp";

// Chiffres clés de l'agence (accueil et page À propos)
export const STATS = [
    { value: 6, suffix: "", label: "ans d'expérience" },
    { value: 40, suffix: "+", label: "projets livrés" },
    { value: 10, suffix: "+", label: "clients accompagnés" },
];
