import Image from "next/image";
import Link from "next/link";
import FutxoLayout from "@/Layout/FutxoLayout";
import VideoFacade from "@/components/VideoFacade";
import { POS_KEP_PATH, posKepMain, posKepTrades } from "@/utility/posKepData";
import { breadcrumbLd, faqLd, graphLd, organizationLd, softwareLd, videoLd } from "@/utility/jsonLd";
import "./service-page.css";

// Modèle commun à la page POS KEP et à ses pages métier (trade absent = page principale)
export default function PosKepPage({ trade }) {
    const p = trade ?? posKepMain;
    const others = posKepTrades.filter((t) => t.slug !== trade?.slug);
    const whatsapp = `https://wa.me/237675066919?text=${encodeURIComponent(p.whatsapp)}`;

    const ld = graphLd(
        organizationLd,
        softwareLd({
            name: "POS KEP",
            path: POS_KEP_PATH,
            description: posKepMain.metaDescription,
            image: posKepMain.image,
        }),
        videoLd({ ...p.video, path: p.path, thumbnail: p.image }),
        faqLd(p.faqs),
        breadcrumbLd([
            { name: "Accueil", path: "/" },
            { name: "Solutions", path: "/nos-solutions" },
            { name: "POS KEP", path: POS_KEP_PATH },
            ...(trade ? [{ name: trade.name, path: trade.path }] : []),
        ])
    );

    const demoButtons = (
        <>
            <a href={whatsapp} className="svc-btn svc-btn--accent" target="_blank" rel="noopener noreferrer">Demander une démo sur WhatsApp</a>
            <Link href="/contact" className="svc-btn svc-btn--ghost">Nous contacter</Link>
        </>
    );

    return (
        <FutxoLayout>
            <main className="svc">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

                <section className="svc-hero">
                    <div className="container">
                        <nav aria-label="Fil d'Ariane" className="svc-crumbs">
                            <Link href="/">Accueil</Link> <span>/</span> <Link href="/nos-solutions">Solutions</Link> <span>/</span>{" "}
                            {trade ? (
                                <><Link href={POS_KEP_PATH}>POS KEP</Link> <span>/</span> <span aria-current="page">{trade.name}</span></>
                            ) : (
                                <span aria-current="page">POS KEP</span>
                            )}
                        </nav>
                        <div className="row align-items-center g-4">
                            <div className="col-lg-6">
                                <h1 className="svc-hero__title">{p.h1}</h1>
                                <p className="svc-hero__lead">{p.lead}</p>
                                <ul className="svc-hero__list list-unstyled">
                                    {p.highlights.map((h) => <li key={h}>{h}</li>)}
                                </ul>
                                <div className="svc-hero__cta">{demoButtons}</div>
                            </div>
                            <div className="col-lg-6">
                                <VideoFacade key={p.video.id} videoId={p.video.id} title={p.video.title} poster={p.image} posterAlt={p.imageAlt} priority />
                            </div>
                        </div>
                    </div>
                </section>

                <section className="svc-section svc-section--alt" id="fonctionnalites">
                    <div className="container">
                        <h2 className="svc-h2 text-center">{p.featuresTitle}</h2>
                        <div className="row g-4 mt-2">
                            {p.features.map((f) => (
                                <div className="col-md-6 col-lg-4" key={f.title}>
                                    <article className="svc-card">
                                        <h3 className="svc-h3">{f.title}</h3>
                                        <p>{f.text}</p>
                                    </article>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {trade && (
                    <section className="svc-section svc-section--dark">
                        <div className="container svc-narrow text-center">
                            <h2 className="svc-h2 svc-h2--light">Sans Internet, et vos données restent chez vous</h2>
                            <p style={{ fontSize: 17, lineHeight: 1.75, marginBottom: 24 }}>
                                POS KEP réunit aussi la caisse, les paiements en espèces, par carte, Mobile Money ou crédit, la clôture du soir et les rapports.
                            </p>
                            <Link href={POS_KEP_PATH} className="svc-btn svc-btn--accent">Découvrir tout POS KEP</Link>
                        </div>
                    </section>
                )}

                <section className="svc-section" id="metiers">
                    <div className="container">
                        <h2 className="svc-h2 text-center">{trade ? "POS KEP pour les autres métiers" : "4 métiers, 1 logiciel"}</h2>
                        <div className="row g-4 mt-2 justify-content-center">
                            {others.map((t) => (
                                <div className={trade ? "col-md-6 col-lg-4" : "col-md-6 col-lg-3"} key={t.slug}>
                                    <article className="svc-hub-card">
                                        <Link href={t.path} className="svc-hub-card__img" tabIndex={-1} aria-hidden="true">
                                            <Image src={t.image} alt="" width={640} height={360} sizes="(max-width: 768px) 100vw, 33vw" />
                                        </Link>
                                        <div className="svc-hub-card__body">
                                            <h3 className="svc-h3"><Link href={t.path}>{t.name}</Link></h3>
                                            <p>{t.cardText}</p>
                                            <Link href={t.path} className="svc-hub-card__more" aria-label={`Voir la démo POS KEP : ${t.name}`}>Voir la démo <span aria-hidden="true">→</span></Link>
                                        </div>
                                    </article>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="svc-section svc-section--alt" id="faq">
                    <div className="container svc-narrow">
                        <h2 className="svc-h2 text-center">Questions fréquentes</h2>
                        <div className="svc-faq">
                            {p.faqs.map((f) => (
                                <details key={f.q}>
                                    <summary>{f.q}</summary>
                                    <p>{f.a}</p>
                                </details>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="svc-cta">
                    <div className="container text-center">
                        <h2 className="svc-h2 svc-h2--light">Votre commerce mérite une caisse qui tombe juste</h2>
                        <p>Demandez une démonstration au <a href="tel:+237675066919" style={{ color: "#fff", fontWeight: 700 }}>+237 6 75 06 69 19</a>.</p>
                        <a href={whatsapp} className="svc-btn svc-btn--accent" target="_blank" rel="noopener noreferrer">Demander une démo sur WhatsApp</a>
                    </div>
                </section>
            </main>
        </FutxoLayout>
    );
}
