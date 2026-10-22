import Link from "next/link";
import FutxoLayout from "@/Layout/FutxoLayout";
import { projectData } from "@/utility/projetData";
import { generateSEO } from "@/utility/seo";
import { breadcrumbLd, graphLd } from "@/utility/jsonLd";
import { SITE_URL } from "@/utility/site";
import "@/components/services/service-page.css";

export const metadata = generateSEO({
  title: "Nos réalisations : sites web, e-commerce, applications et SaaS",
  description:
      "Découvrez les sites web, boutiques en ligne, plateformes de réservation, passerelles de paiement et applications SaaS réalisés par Creativ Solutions au Cameroun et en Afrique.",
  url: "/nos-realisations",
  keywords: ["réalisations agence web Cameroun", "portfolio", "application SaaS", "plateforme de réservation", "site e-commerce"],
});

const projects = projectData.filter((p) => p.isActive);
const categories = [...new Set(projects.map((p) => p.subTitle))];
const imageUrl = (p) => `/assets/images/solutions/${p.image}`;

const ld = graphLd(
    breadcrumbLd([
        { name: "Accueil", path: "/" },
        { name: "Nos réalisations", path: "/nos-realisations" },
    ]),
    {
        "@type": "ItemList",
        name: "Réalisations de Creativ Solutions",
        itemListElement: projects.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
                "@type": "CreativeWork",
                name: p.title,
                description: p.description,
                genre: p.subTitle,
                image: `${SITE_URL}${imageUrl(p)}`,
                ...(p.url ? { url: p.url } : {}),
                creator: { "@type": "Organization", name: "Creativ Solutions" },
            },
        })),
    },
);

export default async function Page({ searchParams }) {
  const sp = await searchParams;
  const active = categories.find((c) => c === (sp?.categorie || "").toString()) || null;
  const list = active ? projects.filter((p) => p.subTitle === active) : projects;

  return (
      <FutxoLayout>
        <main className="svc">
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

          <section className="svc-hero">
            <div className="container svc-narrow text-center">
              <nav aria-label="Fil d'Ariane" className="svc-crumbs">
                <Link href="/">Accueil</Link> <span>/</span> <span aria-current="page">Nos réalisations</span>
              </nav>
              <h1 className="svc-hero__title">Nos réalisations : des projets concrets pour le Cameroun et l'Afrique</h1>
              <p className="svc-hero__lead">
                Sites vitrines, boutiques en ligne, plateformes de réservation, passerelles de paiement et applications SaaS : découvrez ce que nous avons construit pour nos clients.
              </p>
            </div>
          </section>

          <section className="svc-section" style={{ paddingTop: 0 }}>
            <div className="container">
              <nav aria-label="Catégories de projets" className="svc-toc" style={{ justifyContent: "center", marginBottom: 32 }}>
                <Link href="/nos-realisations" aria-current={!active ? "true" : undefined} style={!active ? { background: "var(--futxo-base)", color: "#fff" } : undefined}>
                  Tous ({projects.length})
                </Link>
                {categories.map((c) => (
                    <Link
                        key={c}
                        href={`/nos-realisations?categorie=${encodeURIComponent(c)}`}
                        aria-current={active === c ? "true" : undefined}
                        style={active === c ? { background: "var(--futxo-base)", color: "#fff" } : undefined}
                    >
                      {c}
                    </Link>
                ))}
              </nav>

              <div className="row g-4">
                {list.map((p, i) => {
                  const href = p.detailLink || p.url;
                  const external = !p.detailLink && !!p.url;
                  const Wrapper = ({ children, ...rest }) =>
                      external ? (
                          <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>{children}</a>
                      ) : (
                          <Link href={href} {...rest}>{children}</Link>
                      );

                  return (
                      <div className="col-md-6 col-lg-4" key={p.id}>
                        <article className="svc-hub-card">
                          {href ? (
                              <Wrapper className="svc-hub-card__img" aria-label={`${p.title}${external ? " (nouvel onglet)" : ""}`}>
                                <img src={imageUrl(p)} alt={`Projet ${p.title}`} width={640} height={400} loading={i < 3 ? "eager" : "lazy"} decoding="async" />
                              </Wrapper>
                          ) : (
                              <div className="svc-hub-card__img">
                                <img src={imageUrl(p)} alt={`Projet ${p.title}`} width={640} height={400} loading={i < 3 ? "eager" : "lazy"} decoding="async" />
                              </div>
                          )}
                          <div className="svc-hub-card__body">
                            <span className="svc-project__tag" style={{ alignSelf: "flex-start" }}>{p.subTitle}</span>
                            <h2 className="svc-h3">
                              {href ? <Wrapper>{p.title}</Wrapper> : p.title}
                            </h2>
                            <p>{p.description}</p>
                            {href && (
                                <Wrapper className="svc-hub-card__more">
                                  {external ? "Visiter le site" : "Voir le projet"} <span aria-hidden="true">{external ? "↗" : "→"}</span>
                                </Wrapper>
                            )}
                          </div>
                        </article>
                      </div>
                  );
                })}
              </div>
            </div>
          </section>

          <section className="svc-cta">
            <div className="container text-center">
              <h2 className="svc-h2 svc-h2--light">Votre projet pourrait être le prochain</h2>
              <p>Parlez-nous de votre activité : devis gratuit et réponse sous 24 h.</p>
              <Link href="/demandez-devis" className="svc-btn svc-btn--accent">Demander un devis gratuit</Link>
            </div>
          </section>
        </main>
      </FutxoLayout>
  );
}
