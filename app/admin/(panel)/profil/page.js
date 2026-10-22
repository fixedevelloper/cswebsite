import { requireAdmin } from "@/lib/adminApi";
import { AvatarForm, InfoForm, PasswordForm } from "@/components/admin/ProfileForms";

export const metadata = { title: "Profil" };

export default async function ProfilePage() {
    const user = await requireAdmin();

    return (
        <>
            <h1 className="adm-title">Mon profil</h1>
            <div className="adm-grid adm-grid--equal">
                <section className="adm-card">
                    <h2>Informations</h2>
                    <InfoForm user={user} />
                </section>
                <div>
                    <section className="adm-card">
                        <h2>Photo de profil</h2>
                        <AvatarForm user={user} />
                    </section>
                    <section className="adm-card">
                        <h2>Mot de passe</h2>
                        <PasswordForm />
                    </section>
                </div>
            </div>
        </>
    );
}
