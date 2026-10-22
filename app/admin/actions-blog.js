"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { adminCall } from "@/lib/adminApi";

// Messages de validation Laravel -> une liste lisible
const firstErrors = (data) =>
    Object.values(data?.errors ?? {}).flat().slice(0, 4).join(" ") || data?.message || "Enregistrement impossible.";

export async function savePost(postId, _prev, formData) {
    const body = new FormData();
    for (const key of ["title", "excerpt", "content", "meta_title", "meta_description", "meta_keywords"]) {
        body.set(key, String(formData.get(key) ?? ""));
    }
    formData.getAll("categories").forEach((id) => body.append("categories[]", id));
    formData.getAll("tags").forEach((id) => body.append("tags[]", id));
    const image = formData.get("image");
    if (image && typeof image === "object" && image.size > 0) body.set("image", image);

    let path = "posts";
    if (postId) {
        body.set("_method", "PATCH"); // Laravel ne lit pas le multipart en PATCH : POST + _method
        path = `posts/${postId}`;
    }

    const { ok, data } = await adminCall(path, { method: "POST", body });
    if (!ok) {
        // On renvoie les valeurs saisies pour ne rien perdre
        return {
            error: firstErrors(data),
            values: Object.fromEntries(["title", "excerpt", "content", "meta_title", "meta_description", "meta_keywords"].map((k) => [k, String(formData.get(k) ?? "")])),
            categories: formData.getAll("categories"),
            tags: formData.getAll("tags"),
        };
    }
    revalidatePath("/admin", "layout");
    redirect(`/admin/articles?${postId ? "updated" : "created"}=1`);
}

export async function deletePost(id) {
    await adminCall(`posts/${id}`, { method: "DELETE" });
    revalidatePath("/admin", "layout");
    redirect("/admin/articles?deleted=1");
}

const TYPES = { categories: "catégorie", tags: "tag" };

export async function createTerm(type, formData) {
    if (!TYPES[type]) return;
    const { ok, data } = await adminCall(type, { method: "POST", body: { name: String(formData.get("name") || "") } });
    revalidatePath("/admin/categories");
    if (!ok) redirect(`/admin/categories?error=${encodeURIComponent(firstErrors(data))}`);
}

export async function renameTerm(type, id, formData) {
    if (!TYPES[type]) return;
    const { ok, data } = await adminCall(`${type}/${id}`, { method: "PATCH", body: { name: String(formData.get("name") || "") } });
    revalidatePath("/admin/categories");
    if (!ok) redirect(`/admin/categories?error=${encodeURIComponent(firstErrors(data))}`);
}

export async function deleteTerm(type, id) {
    if (!TYPES[type]) return;
    await adminCall(`${type}/${id}`, { method: "DELETE" });
    revalidatePath("/admin/categories");
}
