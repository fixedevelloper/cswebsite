import { adminCall } from "@/lib/adminApi";
import { createTerm, deleteTerm, renameTerm } from "@/app/admin/actions-blog";
import ConfirmButton from "@/components/admin/ConfirmButton";

export const metadata = { title: "Catégories et tags" };

function TermList({ type, label, items }) {
    return (
        <section className="adm-card">
            <h2>{label}</h2>
            <form action={createTerm.bind(null, type)} className="adm-inline">
                <input name="name" placeholder={`Nouvelle ${type === "tags" ? "tag" : "catégorie"}`} aria-label={`Nom de la ${type === "tags" ? "tag" : "catégorie"}`} required minLength={2} maxLength={100} />
                <button type="submit" className="adm-btn adm-btn--primary">Ajouter</button>
            </form>
            <ul className="adm-terms">
                {items.map((t) => (
                    <li key={t.id}>
                        <form action={renameTerm.bind(null, type, t.id)} className="adm-inline">
                            <input name="name" defaultValue={t.name} aria-label={`Renommer ${t.name}`} required minLength={2} maxLength={100} />
                            <button type="submit" className="adm-btn adm-btn--line">Renommer</button>
                        </form>
                        <span className="adm-muted">{t.posts_count} article{t.posts_count > 1 ? "s" : ""}</span>
                        <form action={deleteTerm.bind(null, type, t.id)}>
                            <ConfirmButton message={`Supprimer « ${t.name} » ? Les articles ne seront pas supprimés.`} className="adm-btn adm-btn--danger">Supprimer</ConfirmButton>
                        </form>
                    </li>
                ))}
                {items.length === 0 && <li className="adm-muted">Aucun élément.</li>}
            </ul>
        </section>
    );
}

export default async function TermsPage({ searchParams }) {
    const sp = await searchParams;
    const [cats, tags] = await Promise.all([adminCall("categories"), adminCall("tags")]);

    return (
        <>
            <h1 className="adm-title">Catégories et tags</h1>
            {sp?.error && <p className="adm-alert adm-alert--error" role="alert">{sp.error}</p>}
            <div className="adm-grid adm-grid--equal">
                <TermList type="categories" label="Catégories" items={cats.ok ? cats.data.data : []} />
                <TermList type="tags" label="Tags" items={tags.ok ? tags.data.data : []} />
            </div>
        </>
    );
}
