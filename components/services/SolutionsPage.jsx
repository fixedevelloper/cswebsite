import Image from "next/image";
import Link from "next/link";
import { solutionsData } from "@/utility/solutionsData";
import { SITE_URL } from "@/utility/site";
import { breadcrumbLd, graphLd, organizationLd } from "@/utility/jsonLd";
import "./service-page.css";

const benefits = [
    { title: "Déploiement rapide", text: "Une base fonctionnelle éprouvée : vous démarrez sans attendre un développement complet." },
    { title: "Adaptable à votre activité", text: "Paramétrage, personnalisation et fonctionnalités sur mesure selon vos processus." },
    { title: "Évolutif et maintenu", text: "Mises à jour, corrections et évolutions assurées par l'équipe qui a conçu l'outil." },
    { title: "Accompagnement local", text: "Prise en main, formation et support par une équipe au Cameroun." },
];

export default function SolutionsPage() {
    const ld = graphLd(
        organizationLd,
        {
            "@type": "CollectionPage",
            "@id": `${SITE_URL}/nos-solutions#page`,
            name: "Solutions logicielles Creativ Solutions",
            url: `${SITE_URL}/nos-solutions`,
            mainEntity: {
                "@type": "ItemList",
                itemListElement: solutionsData.map((s, i) => ({
                    "@type": "ListItem",
                    position: i + 1,
                    item: {
                        "@type": "SoftwareApplication",
                        name: s.name,
                        applicationCategory: "BusinessApplication",
                        description: s.title + ". " + s.description,
                        image: `${SITE_URL}/assets/images/solutions/${s.image}`,
                        ...(s.page || s.url ? { url: s.page ? `${SITE_URL}${s.page}` : s.url } : {}),
                        creator: { "@id": organizationLd["@id"] },
                    },
                })),
            },
        },
        breadcrumbLd([
            { name: "Accueil", path: "/" },
            { name: "Solutions", path: "/nos-solutions" },
        ])
    );

    return (
        <main className="svc">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

            <section className="svc-hero">
                <div className="container svc-narrow text-center">
                    <nav aria-label="Fil d'Ariane" className="svc-crumbs">
                        <Link href="/">Accueil</Link> <span>/</span> <span aria-current="page">Solutions</span>
                    </nav>
                    <h1 className="svc-hero__title">Solutions logicielles prêtes à l'emploi pour les entreprises africaines</h1>
                    <p className="svc-hero__lead">
                        Caisse et stock, gestion d'hôtel, de restaurant, d'école ou de location, paiement et transfert d'argent : des applications conçues par Creativ Solutions, que nous adaptons à votre activité.
                    </p>
                    <div className="svc-hero__cta" style={{ justifyContent: "center" }}>
                        <Link href="/demandez-devis" className="svc-btn svc-btn--accent">Demander une démo</Link>
                        <Link href="/contact" className="svc-btn svc-btn--ghost">Nous contacter</Link>
                    </div>
                </div>
            </section>

            <section className="svc-section" id="solutions">
                <div className="container">
                    <h2 className="svc-h2 text-center">Nos solutions</h2>
                    <div className="row g-4 mt-2">
                        {solutionsData.map((s, i) => (
                            <div className="col-md-6 col-lg-4" key={s.slug}>
                                <article className="svc-hub-card">
                                    <div className="svc-hub-card__img">
                                        <Image src={`/assets/images/solutions/${s.image}`} alt={`Solution ${s.name} : ${s.title}`} width={640} height={400} sizes="(max-width: 768px) 100vw, 33vw" priority={i < 3} />
                                    </div>
                                    <div className="svc-hub-card__body">
                                        <span className="svc-project__tag">{s.category}</span>
                                        <h3 className="svc-h3">{s.page ? <Link href={s.page}>{s.name}</Link> : s.name}</h3>
                                        <p><strong>{s.title}</strong></p>
                                        <p>{s.description}</p>
                                        <p style={{ fontSize: 14 }}><strong>Pour :</strong> {s.audience}</p>
                                        {s.page ? (
                                            <div className="svc-hub-card__links">
                                                <Link href={s.page} className="svc-hub-card__more">Découvrir {s.name} <span aria-hidden="true">→</span></Link>
                                                {s.video && <a href={s.video} target="_blank" rel="noopener noreferrer" className="svc-hub-card__more" aria-label={`Voir la vidéo de ${s.name}`}><span aria-hidden="true">▶</span> Voir la vidéo</a>}
                                            </div>
                                        ) : s.url ? (
                                            <a href={s.url} target="_blank" rel="noopener noreferrer" className="svc-hub-card__more">Visiter le site <span aria-hidden="true">→</span></a>
                                        ) : (
                                            <Link href={`/demandez-devis`} className="svc-hub-card__more">Demander une démo <span aria-hidden="true">→</span></Link>
                                        )}
                                    </div>
                                </article>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="svc-section svc-section--alt">
                <div className="container">
                    <h2 className="svc-h2 text-center">Pourquoi choisir une solution prête à l'emploi ?</h2>
                    <div className="row g-4 mt-2">
                        {benefits.map((b) => (
                            <div className="col-md-6 col-lg-3" key={b.title}>
                                <article className="svc-card">
                                    <h3 className="svc-h3">{b.title}</h3>
                                    <p>{b.text}</p>
                                </article>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="svc-section">
                <div className="container svc-narrow text-center">
                    <h2 className="svc-h2">Besoin d'une application sur mesure ?</h2>
                    <p className="svc-text">
                        Votre métier n'est pas dans la liste ? Nous concevons aussi des applications web et mobiles entièrement personnalisées.
                    </p>
                    <Link href="/services/developpement-applications-web-mobile" className="svc-btn svc-btn--primary">Découvrir le développement sur mesure</Link>
                </div>
            </section>

            <section className="svc-cta">
                <div className="container text-center">
                    <h2 className="svc-h2 svc-h2--light">Voyons comment nos solutions s'adaptent à vous</h2>
                    <p>Dites-nous votre activité : nous vous répondons sous 24 h.</p>
                    <Link href="/demandez-devis" className="svc-btn svc-btn--accent">Demander une démo</Link>
                </div>
            </section>
        </main>
    );
}
