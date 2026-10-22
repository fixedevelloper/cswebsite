import { NextResponse } from "next/server";

// Anciennes URL qui ne diffèrent des nouvelles que par la casse.
// Elles ne peuvent pas aller dans next.config.mjs : les redirections y ignorent la casse
// et la nouvelle URL se redirigerait vers elle-même.
const CASE_REDIRECTS = {
    "/services/conception-graphique-UI-UX-Design": "/services/conception-graphique-ui-ux-design",
};

export function proxy(request) {
    const { pathname } = request.nextUrl;

    // Back-office : sans cookie de session, retour à la connexion (la validité du jeton est vérifiée côté serveur)
    if (pathname.startsWith("/admin")) {
        if (pathname !== "/admin/login" && !request.cookies.has("admin_token")) {
            return NextResponse.redirect(new URL("/admin/login", request.url));
        }
        return NextResponse.next();
    }

    const destination = CASE_REDIRECTS[pathname];
    if (destination) {
        return NextResponse.redirect(new URL(destination, request.url), 308);
    }
}

export const config = {
    matcher: ["/services/:path*", "/admin/:path*", "/admin"],
};
