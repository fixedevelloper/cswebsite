// POS KEP : page principale (/nos-solutions/pos-kep) et une page par métier.
// Les fonctionnalités décrites sont celles montrées dans les vidéos de démonstration.
export const POS_KEP_PATH = "/nos-solutions/pos-kep";

const IMG = "/assets/images/solutions";

export const posKepMain = {
    path: POS_KEP_PATH,
    name: "POS KEP",
    metaTitle: "POS KEP : logiciel de caisse et de stock sans Internet",
    metaDescription:
        "POS KEP, logiciel de caisse au Cameroun pour boutique, restaurant, pharmacie et salon : ventes, stock, clients et rapports, même sans Internet. Démo gratuite.",
    keywords: ["logiciel de caisse Cameroun", "logiciel de caisse sans Internet", "logiciel point de vente", "logiciel gestion de stock", "caisse Mobile Money", "POS KEP"],
    h1: "POS KEP, le logiciel de caisse qui fonctionne sans Internet",
    lead: "Commandes perdues, caisse fausse, stock vide ? POS KEP réunit la caisse, le stock, les clients et les rapports dans un seul logiciel.",
    highlights: ["Fonctionne sans Internet", "Vos données restent chez vous", "4 métiers, 1 seul logiciel"],
    image: `${IMG}/pos-kep.jpg`,
    imageAlt: "Tableau de bord POS KEP : chiffre d'affaires, tickets, panier moyen et marge en FCFA",
    whatsapp: "Bonjour, je souhaite une démonstration de POS KEP.",
    video: {
        id: "QW_UgEkg-Ig",
        title: "POS KEP : le logiciel de caisse pour boutique, restaurant, pharmacie et salon",
        description: "POS KEP réunit la caisse, le stock, les clients et les rapports dans un seul logiciel, qui fonctionne sans Internet.",
        uploadDate: "2026-12-28T08:28:28-08:00",
        duration: "PT1M46S",
    },
    featuresTitle: "Tout ce qu'il faut pour tenir votre commerce",
    features: [
        { title: "Vente rapide", text: "Touchez les produits, encaissez : le total et la monnaie à rendre sont calculés pour vous." },
        { title: "Tous les paiements", text: "Espèces, carte, Mobile Money ou crédit client, enregistrés sur la même caisse." },
        { title: "Stock à jour", text: "Le stock baisse à chaque vente et les produits qui vont manquer se repèrent en un geste." },
        { title: "Chiffre d'affaires et marge", text: "Vos ventes jour par jour, votre marge et les produits qui marchent, sur un seul tableau de bord." },
        { title: "Clôture de caisse", text: "Le soir, comptez la caisse : s'il y a un écart, il se voit tout de suite." },
        { title: "Sans Internet", text: "Une coupure de connexion n'arrête pas vos ventes, et vos données restent chez vous." },
    ],
    faqs: [
        { q: "POS KEP fonctionne-t-il vraiment sans Internet ?", a: "Oui. La caisse fonctionne sans connexion Internet et vos données restent chez vous." },
        { q: "Pour quels commerces POS KEP est-il conçu ?", a: "Pour les boutiques, les restaurants, les pharmacies et les salons de coiffure ou de beauté. Le métier se choisit dans les réglages et le logiciel s'y adapte." },
        { q: "Puis-je encaisser par Mobile Money ?", a: "Oui. Vous enregistrez les paiements en espèces, par carte, par Mobile Money ou à crédit." },
        { q: "Combien coûte POS KEP ?", a: "Le tarif dépend de votre activité et de votre installation. Contactez-nous pour une démonstration et un devis gratuit." },
    ],
};

export const posKepTrades = [
    {
        slug: "boutique",
        name: "Boutique",
        cardText: "Vente au poids, par pack, par taille et couleur, avec un stock toujours à jour.",
        metaTitle: "Logiciel de caisse et de stock pour boutique au Cameroun",
        metaDescription:
            "Logiciel de caisse pour boutique : vente au poids, prix par pack, tailles et couleurs, alertes de stock, commandes fournisseur et marge. Fonctionne sans Internet.",
        keywords: ["logiciel de caisse boutique", "logiciel gestion boutique Cameroun", "logiciel gestion de stock", "caisse supérette", "vente au poids", "POS KEP"],
        h1: "Le logiciel de caisse et de stock pour votre boutique",
        lead: "Le détail, le gros, le poids, les tailles : une seule caisse pour toute la boutique, et un stock à jour après chaque vente.",
        highlights: ["Vente à l'unité, au poids ou par pack", "Produits bientôt en rupture en un geste", "Bons de commande préparés pour vous"],
        imageAlt: "Écran Stock et catalogue de POS KEP avec prix d'achat, prix de vente et quantités",
        whatsapp: "Bonjour, je souhaite une démo POS KEP pour ma boutique.",
        video: {
            id: "L0oIGiNi61w",
            title: "Boutique : vente au poids, cartons, tailles et stock (démo POS KEP)",
            description: "Une boutique avec POS KEP : vente au poids, prix de gros, tailles et couleurs, promotions, commandes au fournisseur et statistiques.",
            uploadDate: "2026-12-30T06:15:56-08:00",
            duration: "PT1M33S",
        },
        featuresTitle: "Conçu pour la vie d'une boutique",
        features: [
            { title: "Vente au poids", text: "Saisissez 0,75 kg : le prix se calcule tout seul." },
            { title: "Prix par pack", text: "À l'unité ou par pack de 12, le bon prix s'applique à la vente." },
            { title: "Tailles et couleurs", text: "Une seule tuile par article, avec le choix de la taille et de la couleur." },
            { title: "Commandes fournisseur", text: "Les quantités à commander sont proposées à partir du stock bas, et le bon de commande est prêt." },
            { title: "Promotions", text: "Programmez vos promotions : elles s'arrêtent toutes seules à la date prévue." },
            { title: "Produits qui dorment", text: "Repérez l'argent immobilisé en rayon, à côté de votre chiffre d'affaires et de votre marge." },
        ],
        faqs: [
            { q: "Puis-je vendre le même produit à l'unité et par pack ?", a: "Oui. Au moment de la vente, vous choisissez l'unité ou le pack, chacun avec son prix." },
            { q: "Comment savoir quoi recommander ?", a: "Le filtre « Stock bas » affiche les produits qui vont manquer. POS KEP propose ensuite les quantités et prépare le bon de commande." },
            { q: "Puis-je importer ma liste de produits ?", a: "Oui, le catalogue peut être importé et exporté au format CSV." },
        ],
    },
    {
        slug: "restaurant",
        name: "Restaurant",
        cardText: "De la tablette du serveur à la cuisine, puis à l'addition.",
        metaTitle: "Logiciel de caisse restaurant : tablette, cuisine, addition",
        metaDescription:
            "Logiciel de caisse pour restaurant au Cameroun : plan de salle, commande sur tablette, écran cuisine, addition partagée et ventes par serveur. Sans Internet.",
        keywords: ["logiciel de caisse restaurant", "logiciel restaurant Cameroun", "commande sur tablette restaurant", "écran cuisine", "gestion des tables", "POS KEP"],
        h1: "Le logiciel de caisse pour votre restaurant, de la commande à l'addition",
        lead: "Le serveur commande sur tablette, la cuisine reçoit, la caisse retrouve toute l'addition. Plus de commande perdue entre la salle et les fourneaux.",
        highlights: ["Commande en salle, reçue en cuisine", "Serveur alerté quand le plat est prêt", "Addition réglée ensemble ou séparément"],
        imageAlt: "Tablette du serveur dans POS KEP : commande d'une table avec plats, suppléments et reste à payer",
        whatsapp: "Bonjour, je souhaite une démo POS KEP pour mon restaurant.",
        video: {
            id: "r5VtbvLQ9w4",
            title: "Restaurant : de la commande sur tablette à l'encaissement (démo POS KEP)",
            description: "Suivez une table de restaurant avec POS KEP : commande sur tablette, envoi en cuisine, addition et encaissement.",
            uploadDate: "2026-12-28T08:36:02-08:00",
            duration: "PT3M26S",
        },
        featuresTitle: "Salle, cuisine et caisse travaillent ensemble",
        features: [
            { title: "Plan de salle", text: "Tables libres, occupées ou en attente d'addition : le serveur voit tout d'un coup d'œil." },
            { title: "Accompagnements et suppléments", text: "La tablette demande l'accompagnement et le prix des suppléments s'ajoute tout seul." },
            { title: "Écran cuisine", text: "Les plats partent en cuisine avec leurs notes, les boissons au comptoir. Quand c'est prêt, le serveur est alerté." },
            { title: "Addition partagée", text: "Tous les tours d'une table sur la même addition, à payer ensemble ou chacun sa part." },
            { title: "Coupure de Wi-Fi", text: "La demande faite sur la tablette est gardée, puis part toute seule quand la liaison revient." },
            { title: "Ventes par serveur", text: "Ce que chaque serveur a vendu, et les suppléments qui rapportent." },
        ],
        faqs: [
            { q: "Que se passe-t-il si le Wi-Fi coupe pendant le service ?", a: "La demande est conservée sur la tablette et envoyée automatiquement dès que la liaison avec la caisse revient." },
            { q: "Les clients d'une table peuvent-ils payer séparément ?", a: "Oui. À la caisse, vous choisissez les articles à régler : toute l'addition ou la part de chacun." },
            { q: "Quelle différence avec Monokek ?", a: "Monokek est notre plateforme SaaS de gestion de restaurant. POS KEP est un logiciel de caisse qui fonctionne sans Internet. Nous vous aidons à choisir pendant la démonstration." },
        ],
    },
    {
        slug: "pharmacie",
        name: "Pharmacie",
        cardText: "Molécules, équivalents, ordonnances, assurances, lots et péremptions.",
        metaTitle: "Logiciel de pharmacie au Cameroun : caisse, lots, assurance",
        metaDescription:
            "Logiciel de caisse pour pharmacie : recherche par molécule, équivalents, ordonnances, part assurance, péremptions et rappels de lot. Fonctionne sans Internet.",
        keywords: ["logiciel pharmacie Cameroun", "logiciel de gestion de pharmacie", "gestion des lots et péremptions", "tiers payant pharmacie", "caisse pharmacie", "POS KEP"],
        h1: "Le logiciel de caisse pensé pour votre pharmacie",
        lead: "Le bon médicament, le bon lot, la bonne date : POS KEP suit chaque vente, de la recherche par molécule au bordereau de l'assurance.",
        highlights: ["Équivalents proposés en cas de rupture", "Part de l'assurance calculée", "Périmés et bientôt périmés en tête de liste"],
        imageAlt: "Écran Lots et péremptions de POS KEP avec les médicaments périmés et bientôt périmés",
        whatsapp: "Bonjour, je souhaite une démo POS KEP pour ma pharmacie.",
        video: {
            id: "7gdQfp8w0YA",
            title: "Pharmacie : équivalents, assurance, lots et rappels (démo POS KEP)",
            description: "Une pharmacie avec POS KEP : recherche par molécule, équivalents, ordonnance, tiers payant, dates de péremption, rappel de lot et bordereau.",
            uploadDate: "2026-12-30T06:21:06-08:00",
            duration: "PT1M28S",
        },
        featuresTitle: "Du comptoir au suivi des lots",
        features: [
            { title: "Recherche par molécule", text: "Tapez le nom de la molécule, même sans les accents, pour trouver les produits correspondants." },
            { title: "Équivalents", text: "Un produit en rupture ? Les équivalents s'affichent avec leur prix et s'ajoutent au ticket en un geste." },
            { title: "Ordonnances", text: "Le médecin et le patient sont demandés à la vente, et chaque ordonnance est notée au registre." },
            { title: "Assurance", text: "La part du patient est calculée à la caisse et le bordereau de l'assurance est prêt à envoyer." },
            { title: "Dates de péremption", text: "Les lots périmés et ceux qui le seront bientôt apparaissent en premier." },
            { title: "Rappel de lot", text: "Un lot rappelé est bloqué aussitôt, et vous savez quels patients prévenir." },
        ],
        faqs: [
            { q: "Comment POS KEP gère-t-il les assurances ?", a: "Vous choisissez l'assurance du patient à l'encaissement : sa part est calculée. Les prises en charge sont ensuite réunies dans un bordereau." },
            { q: "Que se passe-t-il en cas de rappel de lot ?", a: "Vous bloquez le lot dans le logiciel. POS KEP indique la quantité encore en stock et la liste des patients à prévenir." },
            { q: "Le registre des ordonnances est-il inclus ?", a: "Oui. Les ventes sur ordonnance y sont notées et le registre peut être édité en PDF." },
        ],
    },
    {
        slug: "salon",
        name: "Salon de coiffure et beauté",
        cardText: "Rendez-vous, file d'attente, fiches clients, commissions et paie.",
        metaTitle: "Logiciel pour salon de coiffure : agenda, caisse, commissions",
        metaDescription:
            "Logiciel pour salon de coiffure et de beauté : agenda, acompte Mobile Money, file d'attente, fiches clients, commissions et paie. Fonctionne sans Internet.",
        keywords: ["logiciel salon de coiffure", "logiciel salon de beauté Cameroun", "agenda salon de coiffure", "calcul des commissions coiffeur", "caisse salon", "POS KEP"],
        h1: "Le logiciel d'agenda et de caisse pour votre salon",
        lead: "Rendez-vous, clients sans rendez-vous, encaissement et commissions : tout le salon sur un seul agenda.",
        highlights: ["Rendez-vous avec acompte Mobile Money", "Allergies signalées au praticien", "Commissions et paie déjà calculées"],
        imageAlt: "Écran du praticien dans POS KEP avec les rendez-vous du jour et une alerte allergie",
        whatsapp: "Bonjour, je souhaite une démo POS KEP pour mon salon.",
        video: {
            id: "L0HiuEGjNBs",
            title: "Salon de coiffure : agenda, file d'attente et commissions (démo POS KEP)",
            description: "Un salon avec POS KEP : rendez-vous avec acompte, clients sans rendez-vous, fiche client et allergies, encaissement, commissions et paie.",
            uploadDate: "2026-12-30T06:19:01-08:00",
            duration: "PT1M33S",
        },
        featuresTitle: "Du rendez-vous à la paie",
        features: [
            { title: "Agenda par praticien", text: "La journée de chacun sur un seul écran, et un rendez-vous pris en quelques gestes." },
            { title: "Acompte", text: "Demandez un acompte à la réservation, en espèces, par carte ou par Mobile Money." },
            { title: "File d'attente", text: "Pour les clients sans rendez-vous, le premier praticien libre prend le client." },
            { title: "Fiche client", text: "Allergies, visites et formules précédentes sont sous les yeux du praticien." },
            { title: "Un seul ticket", text: "Coupe et manucure, avec deux praticiens, sur le même ticket, puis le pourboire." },
            { title: "Commissions et paie", text: "La paie de chaque praticien est déjà calculée, et vous voyez ce que rapporte chaque prestation." },
        ],
        faqs: [
            { q: "Puis-je gérer les clients sans rendez-vous ?", a: "Oui. Ils entrent dans la file d'attente et le premier praticien libre les prend en charge." },
            { q: "Comment sont calculées les commissions ?", a: "POS KEP les calcule à partir des prestations encaissées par praticien et les reprend dans l'écran de paie." },
            { q: "Les praticiens ont-ils leur propre écran ?", a: "Oui. Chacun voit ses rendez-vous, la fiche du client et signale la fin de la prestation, que la caisse voit aussitôt." },
        ],
    },
].map((t) => ({ ...t, path: `${POS_KEP_PATH}/${t.slug}`, image: `${IMG}/pos-kep-${t.slug}.jpg` }));

export const getPosKepTrade = (slug) => posKepTrades.find((t) => t.slug === slug);
