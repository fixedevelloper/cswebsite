import Image from "next/image";
import Link from "next/link";
import { servicesData, servicesOrder } from "@/utility/servicesData";
import { SITE_URL } from "@/utility/site";
import { breadcrumbLd, graphLd, organizationLd } from "@/utility/jsonLd";
import "./service-page.css";

const reasons = [
    { title: "Une équipe, tous les métiers", text: "Design, développement et marketing sous le même toit : un seul interlocuteur du brief à la mise en ligne." },
    { title: "SEO et performance natifs", text: "Structure, vitesse, mobile et données structurées intégrés dès la conception, pas ajoutés après coup." },
    { title: "Sur mesure, pas de modèle générique", text: "Chaque projet part de vos objectifs, de votre marché et de votre audience." },
    { title: "Un suivi dans la durée", text: "Maintenance, évolutions et accompagnement après la mise en ligne." },
];

export default function ServicesHub() {
    const services = servicesOrder.map((slug) => servicesData[slug]);

    const ld = graphLd(
        organizationLd,
        {
            "@type": "CollectionPage",
            "@id": `${SITE_URL}/services#page`,
            name: "Services digitaux de Creativ Solutions",
            url: `${SITE_URL}/services`,
            mainEntity: {
                "@type": "ItemList",
                itemListElement: services.map((s, i) => ({
                    "@type": "ListItem",
                    position: i + 1,
                    url: `${SITE_URL}/services/${s.slug}`,
                    name: s.h1,
                })),
            },
        },
        breadcrumbLd([
            { name: "Accueil", path: "/" },
            { name: "Services", path: "/services" },
        ])
    );

    return (
        <main className="svc">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

            <section className="svc-hero">
                <div className="container svc-narrow text-center">
                    <nav aria-label="Fil d'Ariane" className="svc-crumbs">
                        <Link href="/">Accueil</Link> <span>/</span> <span aria-current="page">Services</span>
                    </nav>
                    <h1 className="svc-hero__title">Services digitaux pour entreprises au Cameroun et en Afrique</h1>
                    <p className="svc-hero__lead">
                        Sites web, boutiques en ligne, applications, identité visuelle et marketing digital : tout ce qu'il faut pour développer votre présence en ligne, avec une seule équipe.
                    </p>
                    <div className="svc-hero__cta" style={{ justifyContent: "center" }}>
                        <Link href="/demandez-devis" className="svc-btn svc-btn--accent">Demander un devis gratuit</Link>
                        <Link href="/contact" className="svc-btn svc-btn--ghost">Nous contacter</Link>
                    </div>
                </div>
            </section>

            <section className="svc-section" id="services">
                <div className="container">
                    <h2 className="svc-h2 text-center">Nos services</h2>
                    <div className="row g-4 mt-2 justify-content-center">
                        {services.map((s, i) => (
                            <div className="col-md-6 col-lg-4" key={s.slug}>
                                <article className="svc-hub-card">
                                    <Link href={`/services/${s.slug}`} className="svc-hub-card__img" aria-label={s.shortTitle}>
                                        <Image src={s.image} alt={s.imageAlt} width={640} height={400} sizes="(max-width: 768px) 100vw, 33vw" priority={i < 3} />
                                    </Link>
                                    <div className="svc-hub-card__body">
                                        <h3 className="svc-h3">
                                            <Link href={`/services/${s.slug}`}>{s.shortTitle}</Link>
                                        </h3>
                                        <p>{s.promise}</p>
                                        <ul className="list-unstyled">
                                            {s.highlights.slice(0, 2).map((h) => (
                                                <li key={h}>{h}</li>
                                            ))}
                                        </ul>
                                        <Link href={`/services/${s.slug}`} className="svc-hub-card__more">
                                            Découvrir le service <span aria-hidden="true">→</span>
                                        </Link>
                                    </div>
                                </article>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="svc-section svc-section--alt">
                <div className="container">
                    <h2 className="svc-h2 text-center">Pourquoi choisir Creativ Solutions ?</h2>
                    <div className="row g-4 mt-2">
                        {reasons.map((r) => (
                            <div className="col-md-6 col-lg-3" key={r.title}>
                                <article className="svc-card svc-card--line">
                                    <h3 className="svc-h3">{r.title}</h3>
                                    <p>{r.text}</p>
                                </article>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="svc-cta">
                <div className="container text-center">
                    <h2 className="svc-h2 svc-h2--light">Un projet en tête ?</h2>
                    <p>Parlez-nous de votre activité : nous vous répondons sous 24 h avec une proposition adaptée.</p>
                    <Link href="/demandez-devis" className="svc-btn svc-btn--accent">Demander un devis gratuit</Link>
                </div>
            </section>
        </main>
    );
}
