"use client";
import { useActionState } from "react";
import Link from "next/link";
import RichTextEditor from "./RichTextEditor";
import { savePost } from "@/app/admin/actions-blog";

export default function PostForm({ post, categories, tags }) {
    const [state, action, pending] = useActionState(savePost.bind(null, post?.id ?? null), null);
    const v = state?.values ?? {
        title: post?.title ?? "", excerpt: post?.excerpt ?? "", content: post?.content ?? "",
        meta_title: post?.meta_title ?? "", meta_description: post?.meta_description ?? "", meta_keywords: post?.meta_keywords ?? "",
    };
    const selectedCats = (state?.categories ?? post?.categories?.map((c) => String(c.id)) ?? []).map(String);
    const selectedTags = (state?.tags ?? post?.tags?.map((t) => String(t.id)) ?? []).map(String);

    return (
        <form action={action} className="adm-post">
            {state?.error && <p className="adm-alert adm-alert--error" role="alert">{state.error}</p>}

            <div className="adm-post__main">
                <section className="adm-card">
                    <label htmlFor="title">Titre</label>
                    <input id="title" name="title" defaultValue={v.title} required minLength={3} maxLength={255} />
                    <label htmlFor="excerpt">Extrait <small>(résumé affiché dans la liste du blog, 300 caractères max ; généré automatiquement si vide)</small></label>
                    <textarea id="excerpt" name="excerpt" rows={3} maxLength={300} defaultValue={v.excerpt} />
                    <label>Contenu</label>
                    <RichTextEditor initialHtml={v.content} />
                </section>

                <section className="adm-card">
                    <h2>Référencement (SEO)</h2>
                    <label htmlFor="meta_title">Titre SEO <small>(par défaut : le titre)</small></label>
                    <input id="meta_title" name="meta_title" defaultValue={v.meta_title} maxLength={255} />
                    <label htmlFor="meta_description">Description SEO <small>(≈ 150 caractères ; générée si vide)</small></label>
                    <textarea id="meta_description" name="meta_description" rows={2} maxLength={255} defaultValue={v.meta_description} />
                    <label htmlFor="meta_keywords">Mots-clés <small>(séparés par des virgules)</small></label>
                    <input id="meta_keywords" name="meta_keywords" defaultValue={v.meta_keywords} maxLength={255} />
                </section>
            </div>

            <aside className="adm-post__side">
                <section className="adm-card">
                    <h2>Publication</h2>
                    <button type="submit" className="adm-btn adm-btn--primary adm-btn--block" disabled={pending}>
                        {pending ? "Enregistrement…" : post ? "Enregistrer les modifications" : "Publier l'article"}
                    </button>
                    <Link href="/admin/articles" className="adm-btn adm-btn--line adm-btn--block">Annuler</Link>
                </section>

                <section className="adm-card">
                    <h2>Image de couverture</h2>
                    {post?.image_url && <img src={post.image_url} alt="" className="adm-post__cover" />}
                    <input type="file" name="image" accept="image/png,image/jpeg,image/webp" aria-label="Image de couverture" />
                    <small className="adm-muted">JPG, PNG ou WebP, 2 Mo max. {post?.image_url ? "Laisser vide pour conserver l'image actuelle." : ""}</small>
                </section>

                <section className="adm-card">
                    <h2>Catégories</h2>
                    {categories.length === 0 && <p className="adm-muted">Aucune catégorie. <Link href="/admin/categories">En créer</Link></p>}
                    {categories.map((c) => (
                        <label key={c.id} className="adm-check"><input type="checkbox" name="categories" value={c.id} defaultChecked={selectedCats.includes(String(c.id))} /> {c.name}</label>
                    ))}
                </section>

                <section className="adm-card">
                    <h2>Tags</h2>
                    {tags.length === 0 && <p className="adm-muted">Aucun tag. <Link href="/admin/categories">En créer</Link></p>}
                    {tags.map((t) => (
                        <label key={t.id} className="adm-check"><input type="checkbox" name="tags" value={t.id} defaultChecked={selectedTags.includes(String(t.id))} /> {t.name}</label>
                    ))}
                </section>
            </aside>
        </form>
    );
}
