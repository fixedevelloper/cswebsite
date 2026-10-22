import Link from "next/link";
import { adminCall, formatDate } from "@/lib/adminApi";
import Pagination from "@/components/admin/Pagination";
import { DEVIS_STATUS } from "@/lib/adminLabels";

export const metadata = { title: "Devis" };

export default async function DevisPage({ searchParams }) {
    const sp = await searchParams;
    const status = DEVIS_STATUS[sp?.status] ? sp.status : "";
    const q = (sp?.q || "").toString().trim();
    const page = Math.max(parseInt(sp?.page) || 1, 1);

    const params = new URLSearchParams({ page });
    if (status) params.set("status", status);
    if (q) params.set("q", q);
    const { ok, data } = await adminCall(`devis?${params}`);

    const rows = ok ? data.data : [];
    const counts = data?.counts || {};
    const hrefFor = (p, s = status) => {
        const u = new URLSearchParams();
        if (s) u.set("status", s);
        if (q) u.set("q", q);
        if (p > 1) u.set("page", p);
        const qs = u.toString();
        return qs ? `/admin/devis?${qs}` : "/admin/devis";
    };

    return (
        <>
            <h1 className="adm-title">Demandes de devis</h1>

            <nav className="adm-tabs" aria-label="Filtrer par statut">
                <Link href={hrefFor(1, "")} className={!status ? "is-active" : ""}>Tous <b>{counts.all ?? 0}</b></Link>
                {Object.entries(DEVIS_STATUS).map(([key, label]) => (
                    <Link key={key} href={hrefFor(1, key)} className={status === key ? "is-active" : ""}>{label} <b>{counts[key] ?? 0}</b></Link>
                ))}
            </nav>

            <form method="get" className="adm-search" role="search">
                {status && <input type="hidden" name="status" value={status} />}
                <input type="search" name="q" defaultValue={q} placeholder="Rechercher (nom, e-mail, société, projet…)" aria-label="Rechercher un devis" />
                <button type="submit" className="adm-btn adm-btn--primary">Rechercher</button>
            </form>

            {!ok && <p className="adm-alert adm-alert--error">Impossible de charger les devis.</p>}

            <div className="adm-card adm-table-wrap">
                <table className="adm-table">
                    <thead>
                        <tr><th>Date</th><th>Client</th><th>Projet</th><th>Budget</th><th>Délai</th><th>Statut</th></tr>
                    </thead>
                    <tbody>
                        {rows.map((d) => (
                            <tr key={d.id}>
                                <td data-label="Date">{formatDate(d.created_at)}</td>
                                <td data-label="Client"><Link href={`/admin/devis/${d.id}`}><strong>{d.name}</strong></Link><br /><span className="adm-muted">{d.email}</span></td>
                                <td data-label="Projet">{d.project_type}</td>
                                <td data-label="Budget">{d.budget || "—"}</td>
                                <td data-label="Délai">{d.deadline || "—"}</td>
                                <td data-label="Statut"><span className={`adm-badge adm-badge--${d.status}`}>{DEVIS_STATUS[d.status]}</span></td>
                            </tr>
                        ))}
                        {ok && rows.length === 0 && <tr><td colSpan={6} className="adm-empty">Aucun devis.</td></tr>}
                    </tbody>
                </table>
            </div>

            {ok && <Pagination page={data.meta.current_page} lastPage={data.meta.last_page} total={data.meta.total} hrefFor={hrefFor} />}
        </>
    );
}
