import { Metadata } from "next";
import { notFound } from "next/navigation";
import { strapiClient, getStrapiMedia } from "@/lib/strapi";
import DynamicZoneRenderer from "@/components/dynamic-zones/DynamicZoneRenderer";

interface PageProps {
  params: {
    slug: string[];
  };
}

// Generate static params for all pages
export async function generateStaticParams() {
  try {
    const slugs = await strapiClient.getAllPageSlugs();

    return slugs.map((slug) => ({
      slug: slug.split("/").filter(Boolean), // Split slug into segments for nested routes
    }));
  } catch (error) {
    console.error("Error generating static params:", error);
    return [];
  }
}

// Generate metadata for each page
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const slug = params.slug?.join("/") || "home";

  try {
    const page = await strapiClient.getPageBySlug(slug);

    if (!page) {
      return {
        title: "Page Not Found",
      };
    }

    const { attributes } = page;
    const ogImageUrl = attributes.ogImage?.data ? getStrapiMedia(attributes.ogImage.data.attributes.url) : null;

    return {
      title: attributes.metaTitle || attributes.title,
      description: attributes.metaDescription || attributes.description,
      openGraph: {
        title: attributes.metaTitle || attributes.title,
        description: attributes.metaDescription || attributes.description,
        ...(ogImageUrl && {
          images: [
            {
              url: ogImageUrl,
              width: attributes.ogImage?.data?.attributes.width,
              height: attributes.ogImage?.data?.attributes.height,
              alt: attributes.ogImage?.data?.attributes.alternativeText || attributes.title,
            },
          ],
        }),
      },
      twitter: {
        card: "summary_large_image",
        title: attributes.metaTitle || attributes.title,
        description: attributes.metaDescription || attributes.description,
        ...(ogImageUrl && {
          images: [ogImageUrl],
        }),
      },
    };
  } catch (error) {
    console.error("Error generating metadata:", error);
    return {
      title: "Error",
    };
  }
}

export default async function DynamicPage({ params }: PageProps) {
  const slug = params.slug?.join("/") || "home";

  try {
    const page = await strapiClient.getPageBySlug(slug);

    if (!page) {
      notFound();
    }

    const { attributes } = page;

    return (
      <div className="dynamic-page">
        {/* Render dynamic zones */}
        <DynamicZoneRenderer components={attributes.content} />
      </div>
    );
  } catch (error) {
    console.error("Error fetching page:", error);
    notFound();
  }
}
