import PosKepPage from "@/components/services/PosKepPage";
import { getPosKepTrade, posKepTrades } from "@/utility/posKepData";
import { generateSEO } from "@/utility/seo";

// Seuls les métiers connus existent ; toute autre URL renvoie une 404
export const dynamicParams = false;

export function generateStaticParams() {
    return posKepTrades.map((t) => ({ metier: t.slug }));
}

export async function generateMetadata({ params }) {
    const trade = getPosKepTrade((await params).metier);
    return generateSEO({
        title: trade.metaTitle,
        description: trade.metaDescription,
        image: trade.image,
        url: trade.path,
        keywords: trade.keywords,
    });
}

export default async function Page({ params }) {
    return <PosKepPage trade={getPosKepTrade((await params).metier)} />;
}
