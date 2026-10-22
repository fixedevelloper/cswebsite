import { Suspense } from "react";
import Link from "next/link";
import FutxoLayout from "@/Layout/FutxoLayout";
import DevisForm from "@/components/DevisForm";
import { generateSEO } from "@/utility/seo";
import { breadcrumbLd, graphLd, organizationLd } from "@/utility/jsonLd";
import { SITE_URL } from "@/utility/site";
import "@/components/services/service-page.css";

export const metadata = generateSEO({
    title: "Devis gratuit : site web, application, e-commerce, marketing",
    description:
        "Demandez un devis gratuit et sans engagement pour votre site web, boutique en ligne, application ou stratégie digitale au Cameroun. Réponse sous 24 h.",
    url: "/demandez-devis",
    keywords: ["devis site web Cameroun", "devis application mobile", "devis e-commerce", "devis agence digitale Douala", "Creativ Solutions"],
});

const ld = graphLd(
    organizationLd,
    { "@type": "WebPage", "@id": `${SITE_URL}/demandez-devis#page`, name: "Demande de devis gratuit", url: `${SITE_URL}/demandez-devis` },
    breadcrumbLd([
        { name: "Accueil", path: "/" },
        { name: "Devis gratuit", path: "/demandez-devis" },
    ])
);

const steps = [
    { title: "Vous répondez à quelques questions", text: "Service, besoins, budget et délai : des choix rapides, trois minutes suffisent." },
    { title: "Nous vous répondons sous 24 h", text: "Un premier échange pour comprendre votre besoin et poser les bonnes questions." },
    { title: "Vous recevez une proposition", text: "Périmètre, calendrier et tarif détaillés, sans engagement de votre part." },
];

const guarantees = ["Devis gratuit et sans engagement", "Réponse sous 24 h", "Vos données restent confidentielles", "Un interlocuteur dédié du brief à la mise en ligne"];

const WHATSAPP = "https://wa.me/237675066919?text=" + encodeURIComponent("Bonjour, je souhaite un devis pour mon projet.");

export default function Page() {
    return (
        <FutxoLayout>
            <main className="svc">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

                <section className="svc-hero">
                    <div className="container svc-narrow text-center">
                        <nav aria-label="Fil d'Ariane" className="svc-crumbs">
                            <Link href="/">Accueil</Link> <span>/</span> <span aria-current="page">Devis gratuit</span>
                        </nav>
                        <h1 className="svc-hero__title">Demandez votre devis gratuit</h1>
                        <p className="svc-hero__lead">
                            Parlez-nous de votre projet : site web, boutique en ligne, application ou marketing digital. Nous vous proposons une solution adaptée à vos objectifs et à votre budget.
                        </p>
                    </div>
                </section>

                <section className="svc-section" style={{ paddingTop: 0 }}>
                    <div className="container">
                        <div className="row g-5">
                            <div className="col-lg-5">
                                <h2 className="svc-h2">Comment ça se passe ?</h2>
                                <ol className="list-unstyled p-0">
                                    {steps.map((st, i) => (
                                        <li key={st.title} className="d-flex gap-3 mb-4">
                                            <span className="svc-steps__n" style={{ flex: "0 0 38px" }}>{i + 1}</span>
                                            <div>
                                                <h3 className="svc-h3">{st.title}</h3>
                                                <p className="svc-text" style={{ fontSize: 15, margin: 0 }}>{st.text}</p>
                                            </div>
                                        </li>
                                    ))}
                                </ol>
                                <ul className="svc-hero__list list-unstyled">
                                    {guarantees.map((g) => (
                                        <li key={g}>{g}</li>
                                    ))}
                                </ul>
                                <p className="svc-text">
                                    Vous préférez en discuter ? <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" style={{ color: "var(--futxo-base)", fontWeight: 700 }}>Écrivez-nous sur WhatsApp</a> ou <Link href="/contact" style={{ color: "var(--futxo-base)", fontWeight: 700 }}>contactez-nous</Link>.
                                </p>
                            </div>

                            <div className="col-lg-7">
                                <div className="svc-card" style={{ padding: 32 }}>
                                    <h2 className="svc-h3" style={{ fontSize: 24 }}>Votre demande en 3 étapes</h2>
                                    <Suspense fallback={null}>
                                        <DevisForm />
                                    </Suspense>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </FutxoLayout>
    );
}
