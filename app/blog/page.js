import Link from "next/link";
import FutxoLayout from "@/Layout/FutxoLayout";
import { generateSEO } from "@/utility/seo";
import { breadcrumbLd, graphLd, organizationLd } from "@/utility/jsonLd";
import { SITE_URL } from "@/utility/site";
import "@/components/services/service-page.css";

const LIMIT = 9;
const API = process.env.NEXT_PUBLIC_API_URL;

const slugify = (s) => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

async function api(path) {
    if (!API) return null;
    try {
        const res = await fetch(`${API}/api/${path}`, { next: { revalidate: 60 } });
        return res.ok ? await res.json() : null;
    } catch (error) {
        console.error("API injoignable:", error.message);
        return null;
    }
}

const getParams = async (searchParams) => {
    const sp = await searchParams;
    return {
        page: Math.max(parseInt(sp?.page) || 1, 1),
        search: (sp?.search || "").toString().trim(),
        category: (sp?.category || "").toString().trim(),
    };
};

const buildHref = ({ page, search, category }) => {
    const q = new URLSearchParams();
    if (category) q.set("category", category);
    if (search) q.set("search", search);
    if (page > 1) q.set("page", page);
    const s = q.toString();
    return s ? `/blog?${s}` : "/blog";
};

export async function generateMetadata({ searchParams }) {
    const p = await getParams(searchParams);
    const meta = generateSEO({
        title: p.page > 1 ? `Blog digital et conseils web – page ${p.page}` : "Blog digital : conseils web, SEO et applications au Cameroun",
        description:
            "Conseils, guides et actualités sur la création de sites web, le SEO, le e-commerce et les applications pour les entreprises au Cameroun et en Afrique.",
        image: "/assets/images/services/create-website.webp",
        url: "/blog",
        keywords: ["blog agence digitale Cameroun", "conseils création site web", "SEO Cameroun", "marketing digital Afrique", "développement application"],
    });
    // Canonical propre à la pagination ; résultats de recherche et filtres hors index
    meta.alternates = { canonical: p.search || p.category ? "/blog" : buildHref({ page: p.page }) };
    if (p.search || p.category) meta.robots = { index: false, follow: true };
    return meta;
}

export default async function BlogPage({ searchParams }) {
    const p = await getParams(searchParams);

    const catData = await api("categories");
    const categories = (catData?.data ?? catData ?? []).map((c) => ({ ...c, slug: c.slug || slugify(c.name) }));
    const activeCat = categories.find((c) => c.slug === p.category);

    const q = new URLSearchParams({ limit: LIMIT, page: p.page });
    if (p.search) q.set("search_global", p.search);
    if (activeCat) q.set("search_category", activeCat.id);
    const data = await api(`posts?${q}`);

    const posts = data?.data ?? [];
    const lastPageRaw = data?.meta?.last_page;
    const lastPage = (Array.isArray(lastPageRaw) ? lastPageRaw[0] : lastPageRaw) || 1;
    const unavailable = data === null;

    const ld = graphLd(
        organizationLd,
        {
            "@type": "Blog",
            "@id": `${SITE_URL}/blog#blog`,
            name: "Blog Creativ Solutions",
            url: `${SITE_URL}/blog`,
            publisher: { "@id": organizationLd["@id"] },
            blogPost: posts.map((post) => ({
                "@type": "BlogPosting",
                headline: post.title,
                url: `${SITE_URL}/blog/${post.slug}`,
                datePublished: post.created_at ? new Date(post.created_at.replace(" ", "T")).toISOString() : undefined,
                image: post.thumb_url || post.image_url,
            })),
        },
        breadcrumbLd([
            { name: "Accueil", path: "/" },
            { name: "Blog", path: "/blog" },
        ])
    );

    return (
        <FutxoLayout>
            <main className="svc">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

                <section className="svc-hero">
                    <div className="container svc-narrow text-center">
                        <nav aria-label="Fil d'Ariane" className="svc-crumbs">
                            <Link href="/">Accueil</Link> <span>/</span> <span aria-current="page">Blog</span>
                        </nav>
                        <h1 className="svc-hero__title">Blog : conseils web, SEO et applications</h1>
                        <p className="svc-hero__lead">
                            Guides pratiques et actualités du digital pour les entreprises au Cameroun et en Afrique, par l'équipe de Creativ Solutions.
                        </p>
                        <form action="/blog" method="get" role="search" className="svc-blog-search">
                            <input type="search" name="search" defaultValue={p.search} placeholder="Rechercher un article" aria-label="Rechercher un article" />
                            <button type="submit" className="svc-btn svc-btn--primary">Rechercher</button>
                        </form>
                    </div>
                </section>

                <section className="svc-section" style={{ paddingTop: 0 }}>
                    <div className="container">
                        {categories.length > 0 && (
                            <nav aria-label="Catégories" className="svc-toc" style={{ justifyContent: "center", marginBottom: 32 }}>
                                <Link href="/blog" aria-current={!activeCat ? "true" : undefined} style={!activeCat ? { background: "var(--futxo-base)", color: "#fff" } : undefined}>Tous</Link>
                                {categories.map((c) => (
                                    <Link key={c.id} href={buildHref({ page: 1, category: c.slug })} style={activeCat?.id === c.id ? { background: "var(--futxo-base)", color: "#fff" } : undefined}>
                                        {c.name}
                                    </Link>
                                ))}
                            </nav>
                        )}

                        {(p.search || activeCat) && (
                            <p className="text-center svc-text">
                                {posts.length === 0 ? "Aucun article ne correspond à votre recherche." : p.search ? `Résultats pour « ${p.search} »` : `Catégorie : ${activeCat.name}`}
                                {" "}<Link href="/blog" style={{ color: "var(--futxo-base)", fontWeight: 700 }}>Voir tous les articles</Link>
                            </p>
                        )}

                        {unavailable && <p className="text-center svc-text">Les articles sont momentanément indisponibles. Merci de réessayer dans quelques instants.</p>}

                        <div className="row g-4">
                            {posts.map((post, i) => {
                                const img = post.thumb_url || post.image_url || "/assets/images/blog/default.jpg";
                                return (
                                    <div className="col-md-6 col-lg-4" key={post.id}>
                                        <article className="svc-hub-card">
                                            <Link href={`/blog/${post.slug}`} className="svc-hub-card__img" aria-label={post.title}>
                                                <img src={img} alt={post.title} width={640} height={400} loading={i < 3 ? "eager" : "lazy"} decoding="async" />
                                            </Link>
                                            <div className="svc-hub-card__body">
                                                {post.created_at && (
                                                    <time className="svc-project__tag" dateTime={post.created_at.replace(" ", "T")}>
                                                        {new Date(post.created_at.replace(" ", "T")).toLocaleDateString("fr-FR", { day: "2-digit", month: "long", year: "numeric" })}
                                                    </time>
                                                )}
                                                <h2 className="svc-h3"><Link href={`/blog/${post.slug}`}>{post.title}</Link></h2>
                                                <p>{post.excerpt}</p>
                                                <Link href={`/blog/${post.slug}`} className="svc-hub-card__more">Lire l'article <span aria-hidden="true">→</span></Link>
                                            </div>
                                        </article>
                                    </div>
                                );
                            })}
                        </div>

                        {lastPage > 1 && (
                            <nav aria-label="Pagination" className="svc-pagination">
                                {p.page > 1 ? <Link href={buildHref({ ...p, page: p.page - 1 })} rel="prev" className="svc-btn svc-btn--ghost">← Précédent</Link> : <span />}
                                <span>Page {p.page} / {lastPage}</span>
                                {p.page < lastPage ? <Link href={buildHref({ ...p, page: p.page + 1 })} rel="next" className="svc-btn svc-btn--ghost">Suivant →</Link> : <span />}
                            </nav>
                        )}
                    </div>
                </section>

                <section className="svc-cta">
                    <div className="container text-center">
                        <h2 className="svc-h2 svc-h2--light">Un projet digital en tête ?</h2>
                        <p>Parlez-nous de votre activité : devis gratuit et réponse sous 24 h.</p>
                        <Link href="/demandez-devis" className="svc-btn svc-btn--accent">Demander un devis gratuit</Link>
                    </div>
                </section>
            </main>
        </FutxoLayout>
    );
}
