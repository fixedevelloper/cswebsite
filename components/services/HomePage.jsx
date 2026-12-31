import Image from "next/image";
import Link from "next/link";
import { servicesData, servicesOrder } from "@/utility/servicesData";
import { solutionsData } from "@/utility/solutionsData";
import RealisationsGrid from "./RealisationsGrid";
import { faqLd, graphLd, organizationLd } from "@/utility/jsonLd";
import { SITE_URL } from "@/utility/site";
import StatsBand from "./StatsBand";
import "./service-page.css";

const reasons = [
    { title: "Une équipe, tous les métiers", text: "Design, développement et marketing sous le même toit : un seul interlocuteur du brief à la mise en ligne." },
    { title: "SEO et performance natifs", text: "Structure, vitesse, mobile et données structurées intégrés dès la conception." },
    { title: "Sur mesure, adapté à l'Afrique", text: "Paiement Mobile Money, usages mobiles, connexions variables : nous concevons pour votre marché réel." },
    { title: "Un suivi dans la durée", text: "Maintenance, évolutions et accompagnement après la mise en ligne." },
];

const faqs = [
    { q: "Quels services propose Creativ Solutions ?", a: "Création de sites web, boutiques e-commerce, applications web et mobiles, conception graphique et UI/UX design, marketing digital et SEO, ainsi que des solutions logicielles prêtes à l'emploi (caisse et stock, gestion hôtelière, restaurant, école, paiement)." },
    { q: "Où êtes-vous situés et qui accompagnez-vous ?", a: "Notre agence est basée à Douala, au Cameroun. Nous accompagnons startups, PME et grandes entreprises au Cameroun et en Afrique, à distance comme sur place." },
    { q: "Comment obtenir un devis ?", a: "Remplissez le formulaire de devis ou contactez-nous par WhatsApp, téléphone ou e-mail. Le devis est gratuit, sans engagement, et nous répondons sous 24 h." },
    { q: "Combien de temps faut-il pour réaliser un projet ?", a: "Cela dépend du périmètre : un site vitrine se réalise plus vite qu'une application sur mesure. Le calendrier est fixé après l'étape de cadrage, avec des points réguliers pendant le projet." },
    { q: "Assurez-vous la maintenance après la livraison ?", a: "Oui : sauvegardes, mises à jour de sécurité, corrections et évolutions, selon une formule adaptée à votre projet." },
];

export default function HomePage({ posts = [] }) {
    const services = servicesOrder.map((slug) => servicesData[slug]);

    const ld = graphLd(
        { ...organizationLd, description: "Agence digitale basée au Cameroun : sites web, e-commerce, applications web et mobiles, design et marketing digital." },
        { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: SITE_URL, name: "Creativ Solutions", inLanguage: "fr-FR", publisher: { "@id": organizationLd["@id"] } },
        faqLd(faqs)
    );

    return (
        <main className="svc">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

            {/* Hero */}
            <section className="svc-hero">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-7">
                            <h1 className="svc-hero__title">Agence digitale au Cameroun : sites web, applications et marketing</h1>
                            <p className="svc-hero__lead">
                                Des idées en solutions. Nous concevons des sites web performants, des boutiques en ligne, des applications et des logiciels sur mesure qui font grandir les entreprises africaines.
                            </p>
                            <ul className="svc-hero__list list-unstyled">
                                <li>Sites web et e-commerce optimisés SEO</li>
                                <li>Applications web, mobiles et solutions SaaS</li>
                                <li>Identité visuelle, UI/UX et marketing digital</li>
                            </ul>
                            <div className="svc-hero__cta">
                                <Link href="/demandez-devis" className="svc-btn svc-btn--accent">Demander un devis gratuit</Link>
                                <Link href="/nos-realisations" className="svc-btn svc-btn--ghost">Voir nos réalisations</Link>
                            </div>
                        </div>
                        <div className="col-lg-5">
                            <Image src="/assets/images/services/create-website.webp" alt="Sites web et applications réalisés par Creativ Solutions" width={640} height={480} priority sizes="(max-width: 992px) 100vw, 40vw" className="svc-hero__img" />
                        </div>
                    </div>
                </div>
            </section>

            <StatsBand />

            {/* Services */}
            <section className="svc-section" id="services">
                <div className="container">
                    <h2 className="svc-h2 text-center">Nos services digitaux</h2>
                    <div className="row g-4 mt-2 justify-content-center">
                        {services.map((s) => (
                            <div className="col-md-6 col-lg-4" key={s.slug}>
                                <article className="svc-hub-card">
                                    <Link href={`/services/${s.slug}`} className="svc-hub-card__img" aria-label={s.shortTitle}>
                                        <Image src={s.image} alt={s.imageAlt} width={640} height={400} sizes="(max-width: 768px) 100vw, 33vw" />
                                    </Link>
                                    <div className="svc-hub-card__body">
                                        <h3 className="svc-h3"><Link href={`/services/${s.slug}`}>{s.shortTitle}</Link></h3>
                                        <p>{s.promise}</p>
                                        <Link href={`/services/${s.slug}`} className="svc-hub-card__more">Découvrir le service <span aria-hidden="true">→</span></Link>
                                    </div>
                                </article>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Solutions */}
            <section className="svc-section svc-section--alt" id="solutions">
                <div className="container">
                    <h2 className="svc-h2 text-center">Nos solutions logicielles prêtes à l'emploi</h2>
                    <p className="svc-text text-center svc-narrow" style={{ margin: "0 auto 8px" }}>
                        Caisse et stock, gestion hôtelière, restaurant, école, location ou paiement : des applications que nous adaptons à votre activité.
                    </p>
                    <div className="row g-4 mt-2">
                        {solutionsData.slice(0, 3).map((s) => (
                            <div className="col-md-4" key={s.slug}>
                                <article className="svc-card svc-card--line">
                                    <span className="svc-project__tag">{s.category}</span>
                                    <h3 className="svc-h3">{s.page ? <Link href={s.page}>{s.name}</Link> : s.name}</h3>
                                    <p>{s.title}</p>
                                </article>
                            </div>
                        ))}
                    </div>
                    <p className="text-center mt-4">
                        <Link href="/nos-solutions" className="svc-btn svc-btn--primary">Voir toutes nos solutions</Link>
                    </p>
                </div>
            </section>

            <RealisationsGrid />

            {/* Pourquoi nous */}
            <section className="svc-section svc-section--dark">
                <div className="container">
                    <h2 className="svc-h2 svc-h2--light text-center">Pourquoi choisir Creativ Solutions ?</h2>
                    <ul className="svc-steps list-unstyled">
                        {reasons.map((r, i) => (
                            <li key={r.title}>
                                <span className="svc-steps__n">{i + 1}</span>
                                <h3 className="svc-h3">{r.title}</h3>
                                <p>{r.text}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* FAQ */}
            <section className="svc-section" id="faq">
                <div className="container svc-narrow">
                    <h2 className="svc-h2 text-center">Questions fréquentes</h2>
                    <div className="svc-faq">
                        {faqs.map((f) => (
                            <details key={f.q}>
                                <summary>{f.q}</summary>
                                <p>{f.a}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* Blog */}
            {posts.length > 0 && (
                <section className="svc-section svc-section--alt" id="blog">
                    <div className="container">
                        <h2 className="svc-h2 text-center">Derniers conseils du blog</h2>
                        <div className="row g-4 mt-2">
                            {posts.slice(0, 3).map((post) => (
                                <div className="col-md-6 col-lg-4" key={post.id}>
                                    <article className="svc-hub-card">
                                        <Link href={`/blog/${post.slug}`} className="svc-hub-card__img" aria-label={post.title}>
                                            <img src={post.image_url} alt={post.title} width={640} height={400} loading="lazy" decoding="async" />
                                        </Link>
                                        <div className="svc-hub-card__body">
                                            {post.created_at && (
                                                <time className="svc-project__tag" dateTime={post.created_at.replace(" ", "T")}>
                                                    {new Date(post.created_at.replace(" ", "T")).toLocaleDateString("fr-FR", { day: "2-digit", month: "long", year: "numeric" })}
                                                </time>
                                            )}
                                            <h3 className="svc-h3"><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3>
                                            <p>{post.excerpt}</p>
                                            <Link href={`/blog/${post.slug}`} className="svc-hub-card__more">Lire l'article <span aria-hidden="true">→</span></Link>
                                        </div>
                                    </article>
                                </div>
                            ))}
                        </div>
                        <p className="text-center mt-4"><Link href="/blog" className="svc-btn svc-btn--ghost">Voir tous les articles</Link></p>
                    </div>
                </section>
            )}

            {/* CTA */}
            <section className="svc-cta">
                <div className="container text-center">
                    <h2 className="svc-h2 svc-h2--light">Un projet en tête ?</h2>
                    <p>Parlez-nous de votre activité : consultation gratuite et réponse sous 24 h.</p>
                    <Link href="/demandez-devis" className="svc-btn svc-btn--accent">Demander un devis gratuit</Link>
                </div>
            </section>
        </main>
    );
}
