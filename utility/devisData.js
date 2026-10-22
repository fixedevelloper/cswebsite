// Parcours du formulaire de devis. Les types de projet, questions et réponses doivent rester identiques
// à ceux du backend (app/Support/DevisSchema.php), qui valide chaque réponse.

export const DEADLINES = ["Urgent (moins d'1 mois)", "1 à 3 mois", "Plus de 3 mois", "Flexible"];

export const BUDGETS = ["< 500k FCFA", "500k – 1M FCFA", "1M – 5M FCFA", "+5M FCFA"];

const yesNo = ["Oui", "Non"];

const application = [
    { key: "platforms", label: "Plateformes", type: "multi", options: ["Web", "Android", "iOS"] },
    { key: "audience", label: "Public visé", type: "choice", options: ["Usage interne", "Clients", "Grand public"] },
    { key: "features", label: "Fonctionnalités principales", type: "multi", options: ["Comptes utilisateurs", "Paiement en ligne", "Notifications", "Tableau de bord", "Messagerie", "Géolocalisation"] },
    { key: "integrations", label: "Intégrations ou API existantes", type: "choice", options: ["Oui", "Non", "Je ne sais pas"] },
    { key: "specs", label: "Cahier des charges ou maquettes", type: "choice", options: ["Disponibles", "Partiels", "Aucun"] },
];

// slug : page service d'origine ; key : identifiant de ?service= pour les services sans page ; type : valeur envoyée dans project_type
export const DEVIS_SERVICES = [
    {
        type: "Site web", slug: "creation-site-web", icon: "fa-globe", text: "Vitrine, site d'entreprise, réservation, refonte.",
        questions: [
            { key: "site_kind", label: "Nouveau site ou refonte ?", type: "choice", options: ["Nouveau site", "Refonte d'un site existant"] },
            { key: "existing_url", label: "Adresse du site actuel", type: "url", placeholder: "https://", showIf: { key: "site_kind", value: "Refonte d'un site existant" } },
            { key: "site_type", label: "Type de site", type: "choice", options: ["Site vitrine", "Site d'entreprise", "Prise de rendez-vous / réservation", "Blog / média", "Autre"] },
            { key: "pages", label: "Nombre de pages", type: "choice", options: ["1 à 5", "6 à 10", "11 à 20", "Plus de 20"] },
            { key: "features", label: "Fonctionnalités souhaitées", type: "multi", options: ["Blog", "Multilingue", "Formulaire de réservation", "Espace membre", "Galerie / portfolio", "Chat WhatsApp"] },
            { key: "content", label: "Textes et images", type: "choice", options: ["Je les fournis", "À produire par vous", "Un peu des deux"] },
            { key: "domain_hosting", label: "Nom de domaine et hébergement", type: "choice", options: ["Déjà acquis", "À prendre en charge", "Je ne sais pas"] },
        ],
    },
    {
        type: "E-commerce", slug: "creation-site-ecommerce", icon: "fa-shopping-cart", text: "Boutique en ligne avec paiement et livraison.",
        questions: [
            { key: "shop_kind", label: "Boutique nouvelle ou existante ?", type: "choice", options: ["Nouvelle boutique", "Boutique existante à refaire"] },
            { key: "existing_url", label: "Adresse de la boutique actuelle", type: "url", placeholder: "https://", showIf: { key: "shop_kind", value: "Boutique existante à refaire" } },
            { key: "products", label: "Nombre de produits", type: "choice", options: ["Moins de 50", "50 à 200", "200 à 1000", "Plus de 1000"] },
            { key: "payments", label: "Moyens de paiement", type: "multi", options: ["Mobile Money", "Carte bancaire", "Paiement à la livraison", "Virement"] },
            { key: "delivery", label: "Livraison", type: "choice", options: ["Ville uniquement", "National", "International", "Retrait en magasin"] },
            { key: "stock", label: "Gestion de stock et variantes", type: "choice", options: yesNo },
            { key: "training", label: "Formation à l'administration", type: "choice", options: yesNo },
        ],
    },
    { type: "Application mobile", slug: "developpement-applications-web-mobile", icon: "fa-mobile-alt", text: "Application Android, iOS ou web sur mesure.", questions: application },
    { type: "Logiciel métier / SaaS", slug: null, key: "logiciel-saas", icon: "fa-layer-group", text: "Logiciel de gestion ou plateforme SaaS.", questions: application },
    {
        type: "Design graphique / UI-UX", slug: "conception-graphique-ui-ux-design", icon: "fa-pencil-ruler", text: "Logo, charte, maquettes, interfaces.",
        questions: [
            { key: "deliverables", label: "Livrables souhaités", type: "multi", options: ["Logo", "Charte graphique", "Maquettes web", "Maquettes mobile", "Refonte d'interface", "Supports print"] },
            { key: "screens", label: "Nombre d'écrans ou de supports", type: "choice", options: ["1 à 5", "6 à 15", "16 à 30", "Plus de 30"] },
            { key: "brand_guide", label: "Charte graphique existante", type: "choice", options: yesNo },
            { key: "reference_url", label: "Un exemple que vous appréciez (lien)", type: "url", placeholder: "https://" },
        ],
    },
    {
        type: "Marketing digital / SEO", slug: "marketing-digital-seo", icon: "fa-chart-line", text: "Référencement, réseaux sociaux, publicité.",
        questions: [
            { key: "goal", label: "Objectif principal", type: "choice", options: ["Visibilité", "Générer des contacts", "Augmenter les ventes"] },
            { key: "existing_url", label: "Adresse du site actuel", type: "url", placeholder: "https://" },
            { key: "channels", label: "Canaux", type: "multi", options: ["Référencement (SEO)", "Réseaux sociaux", "Publicité en ligne", "E-mailing"] },
            { key: "target", label: "Zone cible", type: "choice", options: ["Cameroun", "Afrique", "International"] },
            { key: "ad_budget", label: "Budget publicitaire mensuel", type: "choice", options: ["Aucun", "Moins de 100 000 FCFA", "100 000 à 500 000 FCFA", "Plus de 500 000 FCFA"] },
            { key: "engagement", label: "Type de mission", type: "choice", options: ["Suivi mensuel", "Mission ponctuelle"] },
        ],
    },
    { type: "Autre", slug: null, key: "autre", icon: "fa-lightbulb", text: "Un besoin différent : décrivez-le-nous.", questions: [] },
];

// Valeur du paramètre ?service= pour une carte de service
export const serviceParam = (s) => s.slug || s.key;
export const serviceBySlug = (slug) => (slug ? DEVIS_SERVICES.find((s) => serviceParam(s) === slug) || null : null);
export const serviceByType = (type) => DEVIS_SERVICES.find((s) => s.type === type) || null;
