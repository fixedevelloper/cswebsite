import Link from "next/link";

// Pagination par liens : `hrefFor(page)` construit l'URL en conservant les filtres
export default function Pagination({ page, lastPage, total, hrefFor }) {
    if (lastPage <= 1) return <p className="adm-muted adm-pager__total">{total} résultat{total > 1 ? "s" : ""}</p>;
    return (
        <nav className="adm-pager" aria-label="Pagination">
            {page > 1 ? <Link href={hrefFor(page - 1)} className="adm-btn adm-btn--line" rel="prev">← Précédent</Link> : <span />}
            <span className="adm-muted">Page {page} / {lastPage} · {total} résultats</span>
            {page < lastPage ? <Link href={hrefFor(page + 1)} className="adm-btn adm-btn--line" rel="next">Suivant →</Link> : <span />}
        </nav>
    );
}
