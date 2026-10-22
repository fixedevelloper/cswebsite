import FutxoLayout from "@/Layout/FutxoLayout";
import HomePage from "@/components/services/HomePage";
import { generateSEO } from "@/utility/seo";

export const metadata = generateSEO({
    title: "Agence digitale au Cameroun : sites web, applications, marketing",
    description:
        "Creativ Solutions, agence digitale à Douala : création de sites web et e-commerce, applications web et mobiles, design UI/UX et marketing digital pour les entreprises au Cameroun et en Afrique.",
    url: "/",
    keywords: ["agence digitale Cameroun", "création site web Cameroun", "développement application mobile", "marketing digital Afrique", "e-commerce", "UI/UX design"],
});
// La page d'accueil porte le titre complet : pas de suffixe de template
metadata.title = { absolute: "Agence digitale au Cameroun : sites web, applications, marketing | Creativ Solutions" };

// ISR: Rebuild tous les 60 sec
export const revalidate = 60;

// Derniers articles ; l'accueil doit s'afficher même si l'API est indisponible
async function fetchLatestPosts() {
    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/posts?limit=6`, {
            next: { revalidate },
        });
        if (!res.ok) {
            console.error("Erreur API:", res.status);
            return [];
        }
        const data = await res.json();
        return data.data ?? [];
    } catch (error) {
        console.error("API injoignable:", error.message);
        return [];
    }
}

const Homepage = async () => {
    const posts = await fetchLatestPosts();

    const blogPosts = posts.map((post) => ({
        id: post.id,
        title: post.title,
        slug: post.slug,
        excerpt: post.excerpt,
        created_at: post.created_at,
        comments_count: post.comments_count || 0,
        // Utilisation de la conversion 'thumb' si disponible
        image_url: post.thumb_url || post.image_url || "/assets/images/blog/default.jpg",
    }));


    return (
        <FutxoLayout>
            <HomePage posts={blogPosts} />
        </FutxoLayout>
    );
};

export default Homepage;
