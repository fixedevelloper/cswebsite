import FutxoLayout from "@/Layout/FutxoLayout";
import ServicePage from "@/components/services/ServicePage";
import { generateSEO } from "@/utility/seo";
import { getService } from "@/utility/servicesData";

const service = getService("developpement-applications-web-mobile");

export const metadata = generateSEO({
    title: service.metaTitle,
    description: service.metaDescription,
    image: service.image,
    url: `/services/${service.slug}`,
    keywords: service.keywords,
});

export default function Page() {
    return (
        <FutxoLayout>
            <ServicePage service={service} />
        </FutxoLayout>
    );
}
