import Link from "next/link";
import { adminCall, formatDate } from "@/lib/adminApi";
import Pagination from "@/components/admin/Pagination";

export const metadata = { title: "Articles" };

const FLASH = { created: "Article publié.", updated: "Article mis à jour.", deleted: "Article supprimé." };

export default async function ArticlesPage({ searchParams }) {
    const sp = await searchParams;
    const q = (sp?.q || "").toString().trim();
    const category = /^\d+$/.test(sp?.category || "") ? sp.category : "";
    const page = Math.max(parseInt(sp?.page) || 1, 1);
    const flash = Object.keys(FLASH).find((k) => sp?.[k]);

    const params = new URLSearchParams({ page });
    if (q) params.set("q", q);
    if (category) params.set("category", category);
    const [posts, cats] = await Promise.all([adminCall(`posts?${params}`), adminCall("categories")]);

    const rows = posts.ok ? posts.data.data : [];
    const hrefFor = (p) => {
        const u = new URLSearchParams();
        if (q) u.set("q", q);
        if (category) u.set("category", category);
        if (p > 1) u.set("page", p);
        const qs = u.toString();
        return qs ? `/admin/articles?${qs}` : "/admin/articles";
    };

    return (
        <>
            <div className="adm-head">
                <h1 className="adm-title">Articles</h1>
                <Link href="/admin/articles/nouveau" className="adm-btn adm-btn--primary">+ Nouvel article</Link>
            </div>
            {flash && <p className="adm-alert adm-alert--info" role="status">{FLASH[flash]}</p>}

            <form method="get" className="adm-search" role="search">
                <input type="search" name="q" defaultValue={q} placeholder="Rechercher un article" aria-label="Rechercher un article" />
                <select name="category" defaultValue={category} aria-label="Filtrer par catégorie">
                    <option value="">Toutes les catégories</option>
                    {(cats.ok ? cats.data.data : []).map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
                <button type="submit" className="adm-btn adm-btn--primary">Filtrer</button>
            </form>

            {!posts.ok && <p className="adm-alert adm-alert--error">Impossible de charger les articles.</p>}

            <div className="adm-card adm-table-wrap">
                <table className="adm-table">
                    <thead><tr><th>Article</th><th>Catégories</th><th>Commentaires</th><th>Date</th></tr></thead>
                    <tbody>
                        {rows.map((p) => (
                            <tr key={p.id}>
                                <td data-label="Article">
                                    <div className="adm-post-row">
                                        {p.thumb_url && <img src={p.thumb_url} alt="" width={64} height={40} />}
                                        <div><Link href={`/admin/articles/${p.id}`}><strong>{p.title}</strong></Link><br /><span className="adm-muted">/blog/{p.slug}</span></div>
                                    </div>
                                </td>
                                <td data-label="Catégories">{p.categories.map((c) => c.name).join(", ") || "—"}</td>
                                <td data-label="Commentaires">{p.comments_count}</td>
                                <td data-label="Date">{formatDate(p.created_at)}</td>
                            </tr>
                        ))}
                        {posts.ok && rows.length === 0 && <tr><td colSpan={4} className="adm-empty">Aucun article.</td></tr>}
                    </tbody>
                </table>
            </div>
            {posts.ok && <Pagination page={posts.data.meta.current_page} lastPage={posts.data.meta.last_page} total={posts.data.meta.total} hrefFor={hrefFor} />}
        </>
    );
}
