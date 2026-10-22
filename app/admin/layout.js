import "./admin.css";

export const metadata = {
    title: { default: "Administration", template: "%s | Administration" },
    robots: { index: false, follow: false, nocache: true },
};

export default function AdminRootLayout({ children }) {
    return <div className="adm">{children}</div>;
}
