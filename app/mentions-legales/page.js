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

const Row = ({ label, value }) => (value ? (<><dt>{label}</dt><dd>{value}</dd></>) : null);

export default function Page() {
    const host = d.host.name?.trim();

    // Les sections sont numérotées dynamiquement (l'hébergement n'apparaît que s'il est renseigné)
    const sections = [
        {
            id: "editeur",
            title: "Éditeur du site",
            body: (
                <>
                    <p>Le site <strong>cscreativ.com</strong> est édité par {d.legalName || d.brand}.</p>
                    <dl className="svc-legal__dl">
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
                    </dl>
                </>
            ),
        },
        host && {
            id: "hebergement",
            title: "Hébergement",
            body: (
                <p>
                    Le site est hébergé par <strong>{host}</strong>
                    {d.host.address && <>, {d.host.address}</>}
                    {d.host.website && <> – <a href={d.host.website} target="_blank" rel="noopener noreferrer">{d.host.website}</a></>}.
                </p>
            ),
        },
        {
            id: "propriete",
            title: "Propriété intellectuelle",
            body: (
                <p>
                    L'ensemble des contenus du site (textes, logos, graphismes, images, code) est la propriété de {d.brand}, sauf mention contraire, et est protégé par les règles applicables en matière de propriété intellectuelle. Les marques, logos et captures d'écran de réalisations de nos clients restent la propriété de leurs titulaires respectifs. Toute reproduction, représentation ou réutilisation, totale ou partielle, sans autorisation écrite préalable, est interdite.
                </p>
            ),
        },
        {
            id: "donnees",
            title: "Données personnelles",
            body: (
                <>
                    <p>{d.brand} est responsable du traitement des données collectées sur ce site. Nous collectons uniquement les données que vous nous transmettez volontairement :</p>
                    <ul>
                        <li><strong>Formulaire de contact</strong> : nom, adresse e-mail, téléphone, objet et message, pour répondre à votre demande.</li>
                        <li><strong>Formulaire de devis</strong> : nom, adresse e-mail, téléphone, type de projet, budget estimatif et description, pour établir une proposition.</li>
                        <li><strong>Newsletter</strong> : adresse e-mail, pour vous envoyer nos actualités. Vous pouvez vous désinscrire à tout moment.</li>
                        <li><strong>Commentaires du blog</strong> : nom et contenu du commentaire, affichés sur l'article concerné.</li>
                    </ul>
                    <p>
                        Ces données ne sont ni vendues ni cédées à des tiers à des fins commerciales. Elles sont conservées le temps nécessaire au traitement de votre demande et au suivi de la relation commerciale. Vous disposez d'un droit d'accès, de rectification et de suppression de vos données, ainsi que d'un droit d'opposition : pour l'exercer, écrivez-nous à <a href={`mailto:${d.email}`}>{d.email}</a>.
                    </p>
                </>
            ),
        },
        {
            id: "cookies",
            title: "Cookies et mesure d'audience",
            body: (
                <>
                    <p>
                        Le site utilise uniquement les éléments strictement nécessaires à son fonctionnement, ainsi que, <strong>après votre accord</strong>, Google Analytics pour mesurer l'audience du site. Aucun outil de mesure n'est chargé tant que vous n'avez pas accepté. Votre choix est mémorisé dans votre navigateur et vous pouvez le modifier à tout moment :
                    </p>
                    <p><CookieSettingsButton className="svc-btn svc-btn--ghost" /></p>
                </>
            ),
        },
        {
            id: "responsabilite",
            title: "Responsabilité",
            body: (
                <p>
                    Nous nous efforçons de fournir des informations exactes et à jour, sans pouvoir garantir l'absence d'erreurs ou d'omissions. {d.brand} ne saurait être tenue responsable d'une indisponibilité temporaire du site ni du contenu des sites externes vers lesquels il renvoie.
                </p>
            ),
        },
        {
            id: "droit",
            title: "Droit applicable",
            body: (
                <p>
                    Le présent site et ses mentions légales sont soumis au droit applicable au Cameroun. En cas de litige, une solution amiable sera recherchée avant toute action judiciaire.
                </p>
            ),
        },
        {
            id: "contact-legal",
            title: "Nous contacter",
            body: (
                <p>
                    Pour toute question relative à ces mentions ou à vos données : <a href={`mailto:${d.email}`}>{d.email}</a> ou via notre <Link href="/contact">page contact</Link>.
                </p>
            ),
        },
    ].filter(Boolean);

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
                    <div className="container">
                        <div className="svc-legal-layout">
                            <nav className="svc-legal-toc" aria-label="Sommaire">
                                <p className="svc-legal-toc__title">Sommaire</p>
                                <ol>
                                    {sections.map((s) => (
                                        <li key={s.id}><a href={`#${s.id}`}>{s.title}</a></li>
                                    ))}
                                </ol>
                            </nav>

                            <div className="svc-legal">
                                {sections.map((s, i) => (
                                    <section key={s.id} id={s.id} className="svc-legal__card" aria-labelledby={`${s.id}-t`}>
                                        <h2 id={`${s.id}-t`} className="svc-h2"><span className="svc-legal__n">{i + 1}</span>{s.title}</h2>
                                        {s.body}
                                    </section>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </FutxoLayout>
    );
}
