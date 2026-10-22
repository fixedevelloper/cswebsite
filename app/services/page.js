import FutxoLayout from "@/Layout/FutxoLayout";
import ServicesHub from "@/components/services/ServicesHub";
import { generateSEO } from "@/utility/seo";

export const metadata = generateSEO({
    title: "Services digitaux : site web, e-commerce, applications, marketing",
    description:
        "Création de sites web et e-commerce, applications web et mobiles, conception graphique, UI/UX design et marketing digital au Cameroun et en Afrique. Devis gratuit.",
    url: "/services",
    keywords: ["agence digitale Cameroun", "services digitaux", "création site web", "application mobile", "marketing digital"],
});

export default function Page() {
    return (
        <FutxoLayout>
            <ServicesHub />
        </FutxoLayout>
    );
}
