import AdminSidebar from "@/components/admin/AdminSidebar";
import { adminFetch, requireAdmin } from "@/lib/adminApi";

export default async function PanelLayout({ children }) {
    const user = await requireAdmin();
    const { ok, data: stats } = await adminFetch("stats");

    return (
        <div className="adm-shell">
            <AdminSidebar user={user} stats={ok ? stats : {}} />
            <main className="adm-main">{children}</main>
        </div>
    );
}
