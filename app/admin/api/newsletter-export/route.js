import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { TOKEN_COOKIE } from "@/lib/adminApi";

// Téléchargement du CSV des inscrits : le jeton reste côté serveur (cookie httpOnly)
export async function GET() {
    const token = (await cookies()).get(TOKEN_COOKIE)?.value;
    if (!token) return NextResponse.redirect(new URL("/admin/login", process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"));

    const res = await fetch(`${process.env.API_URL || process.env.NEXT_PUBLIC_API_URL}/api/admin/newsletter/export`, {
        headers: { Authorization: `Bearer ${token}`, Accept: "text/csv" },
        cache: "no-store",
    });
    if (!res.ok) return NextResponse.json({ message: "Export impossible." }, { status: res.status === 401 || res.status === 403 ? res.status : 502 });

    return new NextResponse(res.body, {
        headers: {
            "Content-Type": "text/csv; charset=UTF-8",
            "Content-Disposition": res.headers.get("content-disposition") || 'attachment; filename="newsletter.csv"',
            "Cache-Control": "no-store",
        },
    });
}
