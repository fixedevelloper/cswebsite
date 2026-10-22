import Link from "next/link";
import { adminCall, formatDate } from "@/lib/adminApi";
import { deleteComment, setCommentApproved } from "@/app/admin/actions-moderation";
import ConfirmButton from "@/components/admin/ConfirmButton";
import Pagination from "@/components/admin/Pagination";

export const metadata = { title: "Commentaires" };

const FILTERS = { pending: "À modérer", approved: "Publiés", all: "Tous" };

export default async function CommentsPage({ searchParams }) {
    const sp = await searchParams;
    const filter = FILTERS[sp?.filter] ? sp.filter : "pending";
    const q = (sp?.q || "").toString().trim();
    const page = Math.max(parseInt(sp?.page) || 1, 1);

    const params = new URLSearchParams({ page, filter });
    if (q) params.set("q", q);
    const { ok, data } = await adminCall(`comments?${params}`);

    const rows = ok ? data.data : [];
    const counts = data?.counts || {};
    const hrefFor = (p, f = filter) => {
        const u = new URLSearchParams();
        if (f !== "pending") u.set("filter", f);
        if (q) u.set("q", q);
        if (p > 1) u.set("page", p);
        const qs = u.toString();
        return qs ? `/admin/commentaires?${qs}` : "/admin/commentaires";
    };

    return (
        <>
            <h1 className="adm-title">Commentaires</h1>

            <nav className="adm-tabs" aria-label="Filtrer les commentaires">
                {Object.entries(FILTERS).map(([key, label]) => (
                    <Link key={key} href={hrefFor(1, key)} className={filter === key ? "is-active" : ""}>{label} <b>{counts[key === "pending" ? "pending" : key === "approved" ? "approved" : "all"] ?? 0}</b></Link>
                ))}
            </nav>

            <form method="get" className="adm-search" role="search">
                {filter !== "pending" && <input type="hidden" name="filter" value={filter} />}
                <input type="search" name="q" defaultValue={q} placeholder="Rechercher (nom, e-mail, texte…)" aria-label="Rechercher un commentaire" />
                <button type="submit" className="adm-btn adm-btn--primary">Rechercher</button>
            </form>

            {!ok && <p className="adm-alert adm-alert--error">Impossible de charger les commentaires.</p>}

            <div className="adm-comments">
                {rows.map((c) => (
                    <article key={c.id} className="adm-card adm-comment">
                        <header>
                            <div>
                                <strong>{c.name}</strong> <span className="adm-muted">· {c.email}</span>
                                <span className={`adm-badge ${c.approved ? "adm-badge--accepte" : "adm-badge--nouveau"}`}>{c.approved ? "Publié" : "À modérer"}</span>
                            </div>
                            <span className="adm-muted">{formatDate(c.created_at)}</span>
                        </header>
                        <p className="adm-pre">{c.comment}</p>
                        <footer>
                            {c.post && <span className="adm-muted">Sur <Link href={`/admin/articles/${c.post.id}`}>{c.post.title}</Link></span>}
                            <span className="adm-actions">
                                {c.approved ? (
                                    <form action={setCommentApproved.bind(null, c.id, false)}><button type="submit" className="adm-btn adm-btn--line">Retirer du site</button></form>
                                ) : (
                                    <form action={setCommentApproved.bind(null, c.id, true)}><button type="submit" className="adm-btn adm-btn--primary">Publier</button></form>
                                )}
                                <form action={deleteComment.bind(null, c.id)}>
                                    <ConfirmButton message="Supprimer définitivement ce commentaire ?" className="adm-btn adm-btn--danger">Supprimer</ConfirmButton>
                                </form>
                            </span>
                        </footer>
                    </article>
                ))}
                {ok && rows.length === 0 && <p className="adm-card adm-empty">{filter === "pending" ? "Aucun commentaire à modérer." : "Aucun commentaire."}</p>}
            </div>

            {ok && <Pagination page={data.meta.current_page} lastPage={data.meta.last_page} total={data.meta.total} hrefFor={hrefFor} />}
        </>
    );
}
