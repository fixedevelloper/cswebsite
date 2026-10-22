"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { adminCall } from "@/lib/adminApi";

export async function updateDevisStatus(id, formData) {
    const status = String(formData.get("status") || "");
    await adminCall(`devis/${id}`, { method: "PATCH", body: { status } });
    revalidatePath("/admin", "layout");
}

export async function deleteDevis(id) {
    await adminCall(`devis/${id}`, { method: "DELETE" });
    revalidatePath("/admin", "layout");
    redirect("/admin/devis");
}

export async function setContactRead(id, isRead) {
    await adminCall(`contacts/${id}`, { method: "PATCH", body: { is_read: isRead } });
    revalidatePath("/admin", "layout");
}

export async function deleteContact(id) {
    await adminCall(`contacts/${id}`, { method: "DELETE" });
    revalidatePath("/admin", "layout");
    redirect("/admin/contacts");
}
