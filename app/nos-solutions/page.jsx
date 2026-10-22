import FutxoLayout from "@/Layout/FutxoLayout";
import SolutionsPage from "@/components/services/SolutionsPage";
import { generateSEO } from "@/utility/seo";

export const metadata = generateSEO({
    title: "Solutions logicielles : gestion hôtelière, restaurant, école, paiement",
    description:
        "Solutions logicielles prêtes à l'emploi au Cameroun : Hestia PMS (hôtels), Monokek (restaurants), GE-SCHOOL, RentEase, DigitaGateway et transfert d'argent. Démo gratuite.",
    url: "/nos-solutions",
    image: "/assets/images/solutions/hestia-pms.jpg",
    keywords: ["logiciel de gestion hôtelière", "logiciel restaurant", "gestion d'école", "gestion locative", "passerelle de paiement Mobile Money", "application SaaS Cameroun"],
});

export default function Page() {
    return (
        <FutxoLayout>
            <SolutionsPage />
        </FutxoLayout>
    );
}
