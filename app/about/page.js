import FutxoLayout from "@/Layout/FutxoLayout";
import AboutPage from "@/components/services/AboutPage";
import { generateSEO } from "@/utility/seo";

export const metadata = generateSEO({
    title: "À propos : agence digitale au Cameroun",
    description:
        "Découvrez Creativ Solutions, agence digitale au Cameroun : création de sites web, applications, design et marketing digital pour les entreprises africaines.",
    url: "/about",
    image: "/assets/images/resources/about.webp",
    keywords: ["Creativ Solutions", "agence digitale Cameroun", "agence web Douala", "transformation digitale Afrique"],
});

export default function Page() {
    return (
        <FutxoLayout>
            <AboutPage />
        </FutxoLayout>
    );
}
