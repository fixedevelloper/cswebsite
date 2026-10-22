"use server";
import { revalidatePath } from "next/cache";
import { adminCall } from "@/lib/adminApi";

export async function setCommentApproved(id, approved) {
    await adminCall(`comments/${id}`, { method: "PATCH", body: { approved } });
    revalidatePath("/admin", "layout");
}

export async function deleteComment(id) {
    await adminCall(`comments/${id}`, { method: "DELETE" });
    revalidatePath("/admin", "layout");
}

export async function deleteSubscriber(id) {
    await adminCall(`newsletter/${id}`, { method: "DELETE" });
    revalidatePath("/admin", "layout");
}
