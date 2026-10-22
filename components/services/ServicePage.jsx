import Image from "next/image";
import Link from "next/link";
import { serviceLinks } from "@/utility/servicesData";
import { SITE_URL } from "@/utility/site";
import { breadcrumbLd, faqLd, graphLd, organizationLd, serviceLd } from "@/utility/jsonLd";
import { projectData } from "@/utility/projetData";
import "./service-page.css";

const WHATSAPP = "https://wa.me/237675066919?text=" + encodeURIComponent("Bonjour, je souhaite un devis pour ");

export default function ServicePage({ service: s }) {
    const ld = graphLd(
        organizationLd,
        serviceLd(s),
        faqLd(s.faqs),
        breadcrumbLd([
            { name: "Accueil", path: "/" },
            { name: "Services", path: "/services" },
            { name: s.shortTitle, path: `/services/${s.slug}` },
        ])
    );

    const projects = projectData.filter((p) => p.isActive && p.services?.includes(s.slug));

    return (
        <main className="svc">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

            {/* 1. Hero */}
            <section className="svc-hero">
                <div className="container">
                    <nav aria-label="Fil d'Ariane" className="svc-crumbs">
                        <Link href="/">Accueil</Link> <span>/</span> <Link href="/services">Services</Link> <span>/</span>{" "}
                        <span aria-current="page">{s.shortTitle}</span>
                    </nav>
                    <div className="row align-items-center">
                        <div className="col-lg-7">
                            <h1 className="svc-hero__title">{s.h1}</h1>
                            <p className="svc-hero__lead">{s.promise}</p>
                            <ul className="svc-hero__list list-unstyled">
                                {s.highlights.map((h) => (
                                    <li key={h}>{h}</li>
                                ))}
                            </ul>
                            <div className="svc-hero__cta">
                                <Link href={`/demandez-devis?service=${s.slug}`} className="svc-btn svc-btn--accent">Demander un devis gratuit</Link>
                                <a href={WHATSAPP + encodeURIComponent(s.shortTitle)} className="svc-btn svc-btn--ghost" target="_blank" rel="noopener noreferrer">Discuter sur WhatsApp</a>
                            </div>
                        </div>
                        <div className="col-lg-5">
                            <Image src={s.image} alt={s.imageAlt} width={640} height={480} priority sizes="(max-width: 992px) 100vw, 40vw" className="svc-hero__img" />
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. Introduction + sommaire */}
            <section className="svc-section">
                <div className="container svc-narrow">
                    <h2 className="svc-h2">{s.introTitle}</h2>
                    {s.intro.map((p, i) => (
                        <p key={i} className="svc-text">{p}</p>
                    ))}
                    <nav aria-label="Sommaire" className="svc-toc">
                        <a href="#livrables">{s.deliverablesTitle}</a>
                        <a href="#pour-qui">{s.useCasesTitle}</a>
                        <a href="#methode">Notre méthode</a>
                        {projects.length > 0 && <a href="#realisations">Réalisations</a>}
                        <a href="#tarifs">Tarifs</a>
                        <a href="#faq">FAQ</a>
                    </nav>
                </div>
            </section>

            {/* 3. Livrables */}
            <section className="svc-section svc-section--alt" id="livrables">
                <div className="container">
                    <h2 className="svc-h2 text-center">{s.deliverablesTitle}</h2>
                    <div className="row g-4 mt-2">
                        {s.deliverables.map((d) => (
                            <div className="col-md-6 col-lg-4" key={d.title}>
                                <article className="svc-card">
                                    <h3 className="svc-h3">{d.title}</h3>
                                    <p>{d.text}</p>
                                </article>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. Cas d'usage */}
            <section className="svc-section" id="pour-qui">
                <div className="container">
                    <h2 className="svc-h2 text-center">{s.useCasesTitle}</h2>
                    <div className="row g-4 mt-2">
                        {s.useCases.map((u) => (
                            <div className="col-md-6" key={u.title}>
                                <article className="svc-card svc-card--line">
                                    <h3 className="svc-h3">{u.title}</h3>
                                    <p>{u.text}</p>
                                </article>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 5. Méthode */}
            <section className="svc-section svc-section--dark" id="methode">
                <div className="container">
                    <h2 className="svc-h2 svc-h2--light text-center">Notre méthode en {s.process.length} étapes</h2>
                    <ol className="svc-steps list-unstyled">
                        {s.process.map((p, i) => (
                            <li key={p.title}>
                                <span className="svc-steps__n">{i + 1}</span>
                                <h3 className="svc-h3">{p.title}</h3>
                                <p>{p.text}</p>
                            </li>
                        ))}
                    </ol>
                    <ul className="svc-stack list-unstyled" aria-label="Technologies et standards">
                        {s.stack.map((t) => (
                            <li key={t}>{t}</li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* Réalisations */}
            {projects.length > 0 && (
                <section className="svc-section svc-section--alt" id="realisations">
                    <div className="container">
                        <h2 className="svc-h2 text-center">Nos réalisations</h2>
                        <div className="row g-4 mt-2 justify-content-center">
                            {projects.map((p) => (
                                <div className="col-md-6 col-lg-4" key={p.id}>
                                    <article className="svc-project">
                                        <div className="svc-project__img">
                                            <Image
                                                src={`/assets/images/solutions/${p.image}`}
                                                alt={`Projet ${p.title} réalisé par Creativ Solutions`}
                                                width={640}
                                                height={360}
                                                sizes="(max-width: 768px) 100vw, 33vw"
                                            />
                                        </div>
                                        <div className="svc-project__body">
                                            <span className="svc-project__tag">{p.subTitle}</span>
                                            <h3 className="svc-h3">{p.detailLink ? <Link href={p.detailLink}>{p.title}</Link> : p.url ? <a href={p.url} target="_blank" rel="noopener noreferrer">{p.title}</a> : p.title}</h3>
                                            <p>{p.description}</p>
                                        </div>
                                    </article>
                                </div>
                            ))}
                        </div>
                        <p className="text-center mt-4">
                            <Link href="/nos-realisations" className="svc-btn svc-btn--ghost">Voir toutes nos réalisations</Link>
                        </p>
                    </div>
                </section>
            )}

            {/* 6. Tarifs */}
            <section className="svc-section" id="tarifs">
                <div className="container svc-narrow text-center">
                    <h2 className="svc-h2">Tarifs et devis</h2>
                    <p className="svc-text">{s.pricing.note}</p>
                    <Link href={`/demandez-devis?service=${s.slug}`} className="svc-btn svc-btn--primary">Obtenir mon devis</Link>
                </div>
            </section>

            {/* 7. FAQ */}
            <section className="svc-section svc-section--alt" id="faq">
                <div className="container svc-narrow">
                    <h2 className="svc-h2 text-center">Questions fréquentes</h2>
                    <div className="svc-faq">
                        {s.faqs.map((f) => (
                            <details key={f.q}>
                                <summary>{f.q}</summary>
                                <p>{f.a}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* 8. Services liés */}
            <section className="svc-section">
                <div className="container">
                    <h2 className="svc-h2 text-center">Nos autres services</h2>
                    <div className="svc-related">
                        {s.related.map((slug) => (
                            <Link key={slug} href={`/services/${slug}`} className="svc-related__item">
                                {serviceLinks[slug]} <span aria-hidden="true">→</span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* 9. CTA final */}
            <section className="svc-cta">
                <div className="container text-center">
                    <h2 className="svc-h2 svc-h2--light">Prêt à lancer votre projet ?</h2>
                    <p>Parlez-nous de votre activité : nous vous répondons sous 24 h avec une proposition adaptée.</p>
                    <Link href={`/demandez-devis?service=${s.slug}`} className="svc-btn svc-btn--accent">Demander un devis gratuit</Link>
                </div>
            </section>
        </main>
    );
}
