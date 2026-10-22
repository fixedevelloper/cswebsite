import { adminCall } from "@/lib/adminApi";
import PostForm from "@/components/admin/PostForm";

export const metadata = { title: "Nouvel article" };

export default async function NewPostPage() {
    const [cats, tags] = await Promise.all([adminCall("categories"), adminCall("tags")]);

    return (
        <>
            <h1 className="adm-title">Nouvel article</h1>
            <PostForm categories={cats.ok ? cats.data.data : []} tags={tags.ok ? tags.data.data : []} />
        </>
    );
}
