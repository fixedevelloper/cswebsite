import Link from "next/link";
import { notFound } from "next/navigation";
import { adminCall } from "@/lib/adminApi";
import { deletePost } from "@/app/admin/actions-blog";
import ConfirmButton from "@/components/admin/ConfirmButton";
import PostForm from "@/components/admin/PostForm";

export const metadata = { title: "Modifier l'article" };

export default async function EditPostPage({ params }) {
    const { id } = await params;
    const [post, cats, tags] = await Promise.all([adminCall(`posts/${encodeURIComponent(id)}`), adminCall("categories"), adminCall("tags")]);
    if (post.status === 404) notFound();
    if (!post.ok) return <p className="adm-alert adm-alert--error">Impossible de charger cet article.</p>;
    const p = post.data.data;

    return (
        <>
            <div className="adm-head">
                <h1 className="adm-title">Modifier l'article</h1>
                <span className="adm-head__links">
                    <Link href={`/blog/${p.slug}`} target="_blank" rel="noopener" className="adm-btn adm-btn--line">Voir sur le site ↗</Link>
                    <form action={deletePost.bind(null, p.id)}>
                        <ConfirmButton message="Supprimer définitivement cet article, ses commentaires et ses images ?" className="adm-btn adm-btn--danger">Supprimer</ConfirmButton>
                    </form>
                </span>
            </div>
            <PostForm key={p.updated_at} post={p} categories={cats.ok ? cats.data.data : []} tags={tags.ok ? tags.data.data : []} />
        </>
    );
}
