"use server";
import { revalidatePath } from "next/cache";
import { adminCall } from "@/lib/adminApi";

const errorsOf = (data) =>
    Object.values(data?.errors ?? {}).flat().slice(0, 3).join(" ") || data?.message || "Enregistrement impossible.";

export async function updateProfile(_prev, formData) {
    const body = { name: String(formData.get("name") || ""), email: String(formData.get("email") || ""), phone: String(formData.get("phone") || "") || null };
    const { ok, data } = await adminCall("profile", { method: "PATCH", body });
    if (!ok) return { error: errorsOf(data), values: body };
    revalidatePath("/admin", "layout");
    return { success: "Profil mis à jour." };
}

export async function uploadAvatar(_prev, formData) {
    const photo = formData.get("photo");
    if (!photo || typeof photo !== "object" || photo.size === 0) return { error: "Choisissez une image." };
    const body = new FormData();
    body.set("photo", photo);
    const { ok, data } = await adminCall("profile/avatar", { method: "POST", body });
    if (!ok) return { error: errorsOf(data) };
    revalidatePath("/admin", "layout");
    return { success: "Photo mise à jour." };
}

export async function removeAvatar() {
    await adminCall("profile/avatar", { method: "DELETE" });
    revalidatePath("/admin", "layout");
}

export async function changePassword(_prev, formData) {
    const body = {
        current_password: String(formData.get("current_password") || ""),
        password: String(formData.get("password") || ""),
        password_confirmation: String(formData.get("password_confirmation") || ""),
    };
    const { ok, data } = await adminCall("profile/password", { method: "PUT", body });
    if (!ok) return { error: errorsOf(data) };
    return { success: "Mot de passe modifié. Vos autres appareils ont été déconnectés." };
}
