import PosKepPage from "@/components/services/PosKepPage";
import { posKepMain } from "@/utility/posKepData";
import { generateSEO } from "@/utility/seo";

export const metadata = generateSEO({
    title: posKepMain.metaTitle,
    description: posKepMain.metaDescription,
    image: posKepMain.image,
    url: posKepMain.path,
    keywords: posKepMain.keywords,
});

export default function Page() {
    return <PosKepPage />;
}
