import Image from "next/image";
import Link from "next/link";
import { servicesData, servicesOrder } from "@/utility/servicesData";
import RealisationsGrid from "./RealisationsGrid";
import { breadcrumbLd, graphLd, organizationLd } from "@/utility/jsonLd";
import { SITE_URL } from "@/utility/site";
import StatsBand from "./StatsBand";
import "./service-page.css";

const values = [
    { title: "Expertise locale et africaine", text: "Nous connaissons le marché camerounais et africain : moyens de paiement, usages mobiles, contraintes de connexion." },
    { title: "Sur mesure", text: "Chaque projet part de vos objectifs et de votre audience, pas d'un modèle générique." },
    { title: "Qualité et performance", text: "Code propre, sécurité, vitesse et SEO technique intégrés dès la conception." },
    { title: "Transparence", text: "Périmètre, devis et calendrier clairs, avec des points réguliers pendant le projet." },
];

const method = [
    { title: "Concept", text: "Définition précise de vos besoins et de vos objectifs." },
    { title: "Design", text: "Maquettes et prototypes pour visualiser le projet avant le développement." },
    { title: "Développement", text: "Construction du site, de l'application ou de la plateforme." },
    { title: "Tests", text: "Vérification de la qualité, de la sécurité et de la compatibilité multi-supports." },
    { title: "Déploiement", text: "Mise en ligne et configuration optimale." },
    { title: "Support", text: "Maintenance et accompagnement dans la durée." },
];

export default function AboutPage() {
    const ld = graphLd(
        { ...organizationLd, description: "Agence digitale basée au Cameroun : sites web, e-commerce, applications web et mobiles, design et marketing digital." },
        {
            "@type": "AboutPage",
            "@id": `${SITE_URL}/about#page`,
            name: "À propos de Creativ Solutions",
            url: `${SITE_URL}/about`,
            about: { "@id": organizationLd["@id"] },
        },
        breadcrumbLd([
            { name: "Accueil", path: "/" },
            { name: "À propos", path: "/about" },
        ])
    );

    return (
        <main className="svc">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

            <section className="svc-hero">
                <div className="container">
                    <nav aria-label="Fil d'Ariane" className="svc-crumbs">
                        <Link href="/">Accueil</Link> <span>/</span> <span aria-current="page">À propos</span>
                    </nav>
                    <div className="row align-items-center">
                        <div className="col-lg-7">
                            <h1 className="svc-hero__title">Creativ Solutions, agence digitale au Cameroun au service de l'Afrique</h1>
                            <p className="svc-hero__lead">
                                Nous accompagnons startups, PME et grandes entreprises dans leur transformation digitale : sites web, boutiques en ligne, applications, design et marketing digital.
                            </p>
                            <div className="svc-hero__cta">
                                <Link href="/contact" className="svc-btn svc-btn--accent">Discutons de votre projet</Link>
                                <Link href="/nos-realisations" className="svc-btn svc-btn--ghost">Voir nos réalisations</Link>
                            </div>
                        </div>
                        <div className="col-lg-5">
                            <Image src="/assets/images/resources/about.webp" alt="L'équipe Creativ Solutions, agence digitale au Cameroun" width={640} height={480} priority sizes="(max-width: 992px) 100vw, 40vw" className="svc-hero__img" />
                        </div>
                    </div>
                </div>
            </section>

            <StatsBand />

            <section className="svc-section">
                <div className="container svc-narrow">
                    <h2 className="svc-h2">Notre mission</h2>
                    <p className="svc-text">
                        Depuis 6 ans, chez Creativ Solutions, nous aidons les entreprises africaines à gagner en visibilité, en performance et en crédibilité grâce au numérique. Notre signature, <em>« Des idées en solutions »</em>, résume notre approche : partir de votre besoin réel pour construire un outil qui sert vos objectifs.
                    </p>
                    <p className="svc-text">
                        Du site vitrine à la plateforme SaaS, en passant par l'identité visuelle et le référencement, nous réunissons au même endroit les compétences dont un projet digital a besoin, avec une seule équipe et un seul interlocuteur.
                    </p>
                </div>
            </section>

            <section className="svc-section svc-section--alt">
                <div className="container">
                    <h2 className="svc-h2 text-center">Nos valeurs</h2>
                    <div className="row g-4 mt-2">
                        {values.map((v) => (
                            <div className="col-md-6 col-lg-3" key={v.title}>
                                <article className="svc-card">
                                    <h3 className="svc-h3">{v.title}</h3>
                                    <p>{v.text}</p>
                                </article>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="svc-section">
                <div className="container">
                    <h2 className="svc-h2 text-center">Ce que nous faisons</h2>
                    <div className="svc-related">
                        {servicesOrder.map((slug) => (
                            <Link key={slug} href={`/services/${slug}`} className="svc-related__item">
                                {servicesData[slug].shortTitle} <span aria-hidden="true">→</span>
                            </Link>
                        ))}
                        <Link href="/nos-solutions" className="svc-related__item">
                            Nos solutions logicielles <span aria-hidden="true">→</span>
                        </Link>
                    </div>
                </div>
            </section>

            <section className="svc-section svc-section--dark">
                <div className="container">
                    <h2 className="svc-h2 svc-h2--light text-center">Notre méthode de travail</h2>
                    <ol className="svc-steps list-unstyled">
                        {method.map((m, i) => (
                            <li key={m.title}>
                                <span className="svc-steps__n">{i + 1}</span>
                                <h3 className="svc-h3">{m.title}</h3>
                                <p>{m.text}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            <RealisationsGrid />

            <section className="svc-cta">
                <div className="container text-center">
                    <h2 className="svc-h2 svc-h2--light">Travaillons ensemble</h2>
                    <p>Parlez-nous de votre projet : consultation gratuite et réponse sous 24 h.</p>
                    <Link href="/demandez-devis" className="svc-btn svc-btn--accent">Demander un devis gratuit</Link>
                </div>
            </section>
        </main>
    );
}
