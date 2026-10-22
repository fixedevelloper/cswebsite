import { NextResponse } from "next/server";
import { adminFetch } from "@/lib/adminApi";

// Relais d'envoi d'image pour l'éditeur : le jeton reste dans le cookie httpOnly, le navigateur ne l'a jamais
export async function POST(request) {
    const incoming = await request.formData().catch(() => null);
    const file = incoming?.get("image");
    if (!file || typeof file !== "object") {
        return NextResponse.json({ message: "Aucune image reçue." }, { status: 422 });
    }

    const body = new FormData();
    body.set("image", file);
    const { ok, status, data } = await adminFetch("uploads", { method: "POST", body });

    if (!ok) {
        const message = Object.values(data?.errors ?? {}).flat()[0] || data?.message || "Envoi impossible.";
        return NextResponse.json({ message }, { status: status || 502 });
    }
    return NextResponse.json({ url: data.url });
}
