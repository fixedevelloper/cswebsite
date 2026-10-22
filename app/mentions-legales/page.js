import Link from "next/link";
import FutxoLayout from "@/Layout/FutxoLayout";
import CookieSettingsButton from "@/components/CookieSettingsButton";
import { legalData as d } from "@/utility/legalData";
import { breadcrumbLd, graphLd } from "@/utility/jsonLd";
import "@/components/services/service-page.css";

export const metadata = {
    title: "Mentions légales et politique de confidentialité",
    description: "Mentions légales, protection des données personnelles et politique de cookies du site de Creativ Solutions, agence digitale à Douala (Cameroun).",
    alternates: { canonical: "/mentions-legales" },
    robots: { index: true, follow: true },
};

const ld = graphLd(breadcrumbLd([
    { name: "Accueil", path: "/" },
    { name: "Mentions légales", path: "/mentions-legales" },
]));

const Row = ({ label, value }) => (value ? <li><strong>{label} :</strong> {value}</li> : null);

export default function Page() {
    return (
        <FutxoLayout>
            <main className="svc">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

                <section className="svc-hero">
                    <div className="container svc-narrow text-center">
                        <nav aria-label="Fil d'Ariane" className="svc-crumbs">
                            <Link href="/">Accueil</Link> <span>/</span> <span aria-current="page">Mentions légales</span>
                        </nav>
                        <h1 className="svc-hero__title">Mentions légales et confidentialité</h1>
                        <p className="svc-hero__lead">Dernière mise à jour : {d.updatedAt}</p>
                    </div>
                </section>

                <section className="svc-section" style={{ paddingTop: 0 }}>
                    <div className="container svc-narrow svc-legal">
                        <h2 className="svc-h2" id="editeur">1. Éditeur du site</h2>
                        <p className="svc-text">Le site <strong>cscreativ.com</strong> est édité par {d.legalName || d.brand}.</p>
                        <ul className="svc-text list-unstyled">
                            <Row label="Nom commercial" value={d.brand} />
                            <Row label="Dénomination sociale" value={d.legalName} />
                            <Row label="Forme juridique" value={d.legalForm} />
                            <Row label="Capital social" value={d.capital} />
                            <Row label="Immatriculation (RCCM)" value={d.registration} />
                            <Row label="Identifiant fiscal (NIU)" value={d.taxId} />
                            <Row label="Siège / adresse" value={d.address} />
                            <Row label="E-mail" value={<a href={`mailto:${d.email}`}>{d.email}</a>} />
                            <Row label="Téléphone" value={<a href={`tel:${d.phone.replace(/\s/g, "")}`}>{d.phone}</a>} />
                            <Row label="Directeur de la publication" value={d.publicationDirector} />
                        </ul>

                        {d.host.name && (
                            <>
                                <h2 className="svc-h2" id="hebergement">2. Hébergement</h2>
                                <p className="svc-text">
                                    Le site est hébergé par <strong>{d.host.name}</strong>
                                    {d.host.address && <>, {d.host.address}</>}
                                    {d.host.website && <> – <a href={d.host.website} target="_blank" rel="noopener noreferrer">{d.host.website}</a></>}.
                                </p>
                            </>
                        )}

                        <h2 className="svc-h2" id="propriete">{d.host.name ? "3" : "2"}. Propriété intellectuelle</h2>
                        <p className="svc-text">
                            L'ensemble des contenus du site (textes, logos, graphismes, images, code) est la propriété de {d.brand}, sauf mention contraire, et est protégé par les règles applicables en matière de propriété intellectuelle. Les marques, logos et captures d'écran de réalisations de nos clients restent la propriété de leurs titulaires respectifs. Toute reproduction, représentation ou réutilisation, totale ou partielle, sans autorisation écrite préalable, est interdite.
                        </p>

                        <h2 className="svc-h2" id="donnees">{d.host.name ? "4" : "3"}. Données personnelles</h2>
                        <p className="svc-text">
                            {d.brand} est responsable du traitement des données collectées sur ce site. Nous collectons uniquement les données que vous nous transmettez volontairement :
                        </p>
                        <ul className="svc-text">
                            <li><strong>Formulaire de contact</strong> : nom, adresse e-mail, téléphone, objet et message, pour répondre à votre demande.</li>
                            <li><strong>Formulaire de devis</strong> : nom, adresse e-mail, téléphone, type de projet, budget estimatif et description, pour établir une proposition.</li>
                            <li><strong>Newsletter</strong> : adresse e-mail, pour vous envoyer nos actualités. Vous pouvez vous désinscrire à tout moment.</li>
                            <li><strong>Commentaires du blog</strong> : nom et contenu du commentaire, affichés sur l'article concerné.</li>
                        </ul>
                        <p className="svc-text">
                            Ces données ne sont ni vendues ni cédées à des tiers à des fins commerciales. Elles sont conservées le temps nécessaire au traitement de votre demande et au suivi de la relation commerciale. Vous disposez d'un droit d'accès, de rectification et de suppression de vos données, ainsi que d'un droit d'opposition : pour l'exercer, écrivez-nous à <a href={`mailto:${d.email}`}>{d.email}</a>.
                        </p>

                        <h2 className="svc-h2" id="cookies">{d.host.name ? "5" : "4"}. Cookies et mesure d'audience</h2>
                        <p className="svc-text">
                            Le site utilise uniquement les éléments strictement nécessaires à son fonctionnement, ainsi que, <strong>après votre accord</strong>, Google Analytics pour mesurer l'audience du site. Aucun outil de mesure n'est chargé tant que vous n'avez pas accepté. Votre choix est mémorisé dans votre navigateur et vous pouvez le modifier à tout moment :
                        </p>
                        <p className="svc-text">
                            <CookieSettingsButton className="svc-btn svc-btn--ghost" />
                        </p>

                        <h2 className="svc-h2" id="responsabilite">{d.host.name ? "6" : "5"}. Responsabilité</h2>
                        <p className="svc-text">
                            Nous nous efforçons de fournir des informations exactes et à jour, sans pouvoir garantir l'absence d'erreurs ou d'omissions. {d.brand} ne saurait être tenue responsable d'une indisponibilité temporaire du site ni du contenu des sites externes vers lesquels il renvoie.
                        </p>

                        <h2 className="svc-h2" id="droit">{d.host.name ? "7" : "6"}. Droit applicable</h2>
                        <p className="svc-text">
                            Le présent site et ses mentions légales sont soumis au droit applicable au Cameroun. En cas de litige, une solution amiable sera recherchée avant toute action judiciaire.
                        </p>

                        <h2 className="svc-h2" id="contact-legal">Nous contacter</h2>
                        <p className="svc-text">
                            Pour toute question relative à ces mentions ou à vos données : <a href={`mailto:${d.email}`}>{d.email}</a> ou via notre <Link href="/contact">page contact</Link>.
                        </p>
                    </div>
                </section>
            </main>
        </FutxoLayout>
    );
}
