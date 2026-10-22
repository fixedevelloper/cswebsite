import Image from "next/image";
import LoginForm from "@/components/admin/LoginForm";

export const metadata = { title: "Connexion" };

export default async function LoginPage({ searchParams }) {
    const sp = await searchParams;
    const notice = sp?.expired ? "Votre session a expiré. Reconnectez-vous." : sp?.error ? "Le serveur est momentanément indisponible." : null;

    return (
        <main className="adm-login">
            <div className="adm-login__card">
                <Image src="/assets/images/resources/logo.png" alt="Creativ Solutions" width={200} height={45} priority className="adm-login__logo" />
                <h1>Administration</h1>
                <p className="adm-muted">Connectez-vous pour gérer le site.</p>
                <LoginForm notice={notice} />
            </div>
        </main>
    );
}
