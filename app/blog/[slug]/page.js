import FutxoLayout from "@/Layout/FutxoLayout";
import Link from "next/link";
import CommentForm from "../../../components/CommentForm";
import React from "react";
import { notFound } from "next/navigation";
import parse from "html-react-parser";
import sanitize from "@/utility/sanitizeHtml";
import { SITE_URL } from "@/utility/site";
import { breadcrumbLd, graphLd, organizationLd } from "@/utility/jsonLd";
import "@/components/services/service-page.css";

// 🔹 SEO dynamique par post
// Même URL et même cache pour les métadonnées et la page : une seule requête à l'API
// Renvoie { status: 404 } si l'article n'existe pas, null si l'API est indisponible
async function fetchPost(slug) {
  try {
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/posts/${encodeURIComponent(slug)}?limit=5`,
        { next: { revalidate: 60 } }
    );
    if (res.status === 404) return { status: 404 };
    if (!res.ok) return null;
    return await res.json();
  } catch (error) {
    console.error("API injoignable:", error.message);
    return null;
  }
}

const API = process.env.NEXT_PUBLIC_API_URL || "";

// Les images par défaut de l'API sont des chemins relatifs à l'API, pas au site
const absoluteUrl = (url) => (!url ? null : url.startsWith("/") ? `${API}${url}` : url);
const toDate = (value) => (value ? new Date(value.replace(" ", "T")) : null);
const formatDate = (value) =>
    toDate(value)?.toLocaleDateString("fr-FR", { day: "2-digit", month: "long", year: "numeric" }) ?? "";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const data = await fetchPost(slug);

  if (!data?.post) {
    return {
      title: "Article introuvable",
      description: "Cet article n’existe pas ou a été supprimé.",
      robots: { index: false, follow: true },
    };
  }

  const { post } = data;
  const url = `${SITE_URL}/blog/${post.slug}`;
  const title = post.meta_title || post.title;
  const description = post.meta_description || post.excerpt || post.title;
  const image = absoluteUrl(post.image_url);

  return {
    title,
    description,
    keywords: post.meta_keywords || post.tags?.map((t) => t.name).join(", ") || undefined,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: "Creativ Solutions",
      images: image ? [{ url: image, width: 1200, height: 630, alt: post.title }] : [],
      locale: "fr_FR",
      type: "article",
      publishedTime: toDate(post.created_at)?.toISOString(),
      modifiedTime: toDate(post.updated_at)?.toISOString(),
      authors: post.author?.name ? [post.author.name] : undefined,
      section: post.categories?.[0]?.name,
      tags: post.tags?.map((t) => t.name),
    },
    twitter: { card: "summary_large_image", title, description, images: image ? [image] : [] },
  };
}

/* Page Server Component */
const BlogDetailPage = async ({ params }) => {
  const { slug } = await params;
  const data = await fetchPost(slug);

  if (data?.status === 404) notFound();

  if (!data?.post) {
    return (
        <FutxoLayout>
          <main className="svc">
            <section className="svc-hero">
              <div className="container svc-narrow text-center">
                <h1 className="svc-hero__title">Article momentanément indisponible</h1>
                <p className="svc-hero__lead">Le contenu ne peut pas être chargé pour le moment. Merci de réessayer dans quelques instants.</p>
                <Link href="/blog" className="svc-btn svc-btn--primary">Retour au blog</Link>
              </div>
            </section>
          </main>
        </FutxoLayout>
    );
  }

  const { post, latest_posts } = data;
  const postUrl = `${SITE_URL}/blog/${post.slug}`;
  const shareUrl = encodeURIComponent(postUrl);
  const shareTitle = encodeURIComponent(post.title);
  const cover = absoluteUrl(post.image_url);
  const html = sanitize(post.content);
  const words = html.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  const readingMinutes = Math.max(1, Math.round(words / 200));
  const comments = post.comments ?? [];
  const related = (latest_posts ?? []).filter((p) => p.slug !== post.slug).slice(0, 3);
  const authorName = post.author?.name && post.author.name !== "Inconnu" ? post.author.name : "Creativ Solutions";

  const ld = graphLd(
      organizationLd,
      {
        "@type": "BlogPosting",
        "@id": `${postUrl}#post`,
        headline: post.title,
        description: post.meta_description || post.excerpt,
        image: cover ? [cover] : undefined,
        url: postUrl,
        mainEntityOfPage: postUrl,
        datePublished: toDate(post.created_at)?.toISOString(),
        dateModified: toDate(post.updated_at || post.created_at)?.toISOString(),
        author: { "@type": "Person", name: authorName },
        publisher: { "@id": organizationLd["@id"] },
        articleSection: post.categories?.[0]?.name,
        keywords: post.tags?.map((t) => t.name).join(", ") || undefined,
        wordCount: words,
        inLanguage: "fr-FR",
        commentCount: comments.length,
      },
      breadcrumbLd([
        { name: "Accueil", path: "/" },
        { name: "Blog", path: "/blog" },
        { name: post.title, path: `/blog/${post.slug}` },
      ])
  );

  return (
      <FutxoLayout>
        <main className="svc">
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

          <article>
            <header className="svc-hero svc-article__head">
              <div className="container svc-narrow">
                <nav aria-label="Fil d'Ariane" className="svc-crumbs">
                  <Link href="/">Accueil</Link> <span>/</span> <Link href="/blog">Blog</Link> <span>/</span>{" "}
                  <span aria-current="page">{post.title}</span>
                </nav>
                {post.categories?.length > 0 && (
                    <p className="svc-article__cats">
                      {post.categories.map((c) => (
                          <Link key={c.id} href={`/blog?category=${c.slug}`} className="svc-project__tag">{c.name}</Link>
                      ))}
                    </p>
                )}
                <h1 className="svc-hero__title">{post.title}</h1>
                {post.excerpt && <p className="svc-hero__lead">{post.excerpt}</p>}
                <p className="svc-article__meta">
                  <span>Par <strong>{authorName}</strong></span>
                  <span aria-hidden="true">·</span>
                  <time dateTime={toDate(post.created_at)?.toISOString()}>{formatDate(post.created_at)}</time>
                  <span aria-hidden="true">·</span>
                  <span>{readingMinutes} min de lecture</span>
                </p>
              </div>
            </header>

            {cover && (
                <div className="container svc-narrow">
                  <img src={cover} alt={post.title} width={1200} height={630} className="svc-article__cover" fetchPriority="high" />
                </div>
            )}

            <div className="container svc-narrow">
              <div className="svc-article__body">{parse(html)}</div>

              {post.tags?.length > 0 && (
                  <ul className="svc-article__tags list-unstyled" aria-label="Tags">
                    {post.tags.map((t) => (
                        <li key={t.id}>#{t.name}</li>
                    ))}
                  </ul>
              )}

              <div className="svc-share">
                <strong>Partager</strong>
                <a href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`} target="_blank" rel="noopener noreferrer">Facebook</a>
                <a href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareTitle}`} target="_blank" rel="noopener noreferrer">X</a>
                <a href={`https://wa.me/?text=${shareTitle}%20${shareUrl}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
                <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              </div>

              <aside className="svc-author" aria-label="Auteur">
                <strong>{authorName}</strong>
                <p>L'équipe Creativ Solutions partage ses conseils sur la création de sites web, les applications et le marketing digital au Cameroun et en Afrique.</p>
              </aside>
            </div>
          </article>

          <section className="svc-section svc-section--alt" id="commentaires">
            <div className="container svc-narrow">
              <h2 className="svc-h2">Commentaires ({comments.length})</h2>
              {comments.length === 0 && <p className="svc-muted">Aucun commentaire pour le moment. Soyez le premier à réagir.</p>}
              <ul className="svc-comments list-unstyled">
                {comments.map((c) => (
                    <li key={c.id}>
                      <strong>{c.name}</strong>
                      <time dateTime={toDate(c.created_at)?.toISOString()}>{formatDate(c.created_at)}</time>
                      <p>{c.comment}</p>
                    </li>
                ))}
              </ul>
              <CommentForm postId={post.id} />
            </div>
          </section>

          {related.length > 0 && (
              <section className="svc-section">
                <div className="container">
                  <h2 className="svc-h2 text-center">À lire aussi</h2>
                  <div className="row g-4 mt-2 justify-content-center">
                    {related.map((p) => (
                        <div className="col-md-6 col-lg-4" key={p.id}>
                          <article className="svc-hub-card">
                            <Link href={`/blog/${p.slug}`} className="svc-hub-card__img" aria-label={p.title}>
                              <img src={absoluteUrl(p.thumb_url) || "/assets/images/blog/default.jpg"} alt={p.title} width={640} height={400} loading="lazy" decoding="async" />
                            </Link>
                            <div className="svc-hub-card__body">
                              <time className="svc-project__tag" dateTime={toDate(p.created_at)?.toISOString()}>{formatDate(p.created_at)}</time>
                              <h3 className="svc-h3"><Link href={`/blog/${p.slug}`}>{p.title}</Link></h3>
                              <p>{p.excerpt}</p>
                              <Link href={`/blog/${p.slug}`} className="svc-hub-card__more">Lire l'article <span aria-hidden="true">→</span></Link>
                            </div>
                          </article>
                        </div>
                    ))}
                  </div>
                </div>
              </section>
          )}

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
};

export default BlogDetailPage;
