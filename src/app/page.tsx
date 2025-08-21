import { Metadata } from "next";
import { notFound } from "next/navigation";
import { strapiClient, getStrapiMedia } from "@/lib/strapi";
import DynamicZoneRenderer from "@/components/dynamic-zones/DynamicZoneRenderer";

// Generate metadata for home page
export async function generateMetadata(): Promise<Metadata> {
  try {
    const page = await strapiClient.getPageBySlug("home");

    if (!page) {
      return {
        title: "Home - Demo Strapi Next.js",
        description: "Dynamic page creation with Strapi CMS and Next.js",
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
      title: "Home - Demo Strapi Next.js",
      description: "Dynamic page creation with Strapi CMS and Next.js",
    };
  }
}

export default async function HomePage() {
  try {
    // Try to fetch home page content from Strapi
    const page = await strapiClient.getPageBySlug("home");

    if (page) {
      return (
        <div className="home-page">
          <DynamicZoneRenderer components={page.attributes.content} />
        </div>
      );
    }
  } catch (error) {
    console.error("Error fetching home page from Strapi:", error);
  }

  // Fallback content when Strapi is not available or home page doesn't exist
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">Welcome to Demo Strapi Next.js</h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            A powerful combination of Next.js App Router and Strapi CMS for dynamic page creation with flexible content zones.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="bg-white rounded-lg p-8 shadow-md">
              <div className="w-12 h-12 bg-blue-500 rounded-lg mb-4 mx-auto flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Dynamic Pages</h3>
              <p className="text-gray-600">Create and manage pages dynamically through Strapi CMS with flexible content structures.</p>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-md">
              <div className="w-12 h-12 bg-green-500 rounded-lg mb-4 mx-auto flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Dynamic Zones</h3>
              <p className="text-gray-600">Build flexible page layouts with reusable components through Strapi's dynamic zones.</p>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-md">
              <div className="w-12 h-12 bg-purple-500 rounded-lg mb-4 mx-auto flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">SEO Optimized</h3>
              <p className="text-gray-600">Built-in SEO optimization with metadata management and Open Graph support.</p>
            </div>
          </div>

          <div className="mt-16 p-8 bg-yellow-50 border border-yellow-200 rounded-lg">
            <h2 className="text-2xl font-semibold text-yellow-800 mb-4">Getting Started</h2>
            <p className="text-yellow-700 mb-4">To see dynamic content, you need to set up Strapi CMS and configure your environment variables.</p>
            <div className="text-left max-w-2xl mx-auto">
              <h3 className="font-semibold text-yellow-800 mb-2">Environment Variables:</h3>
              <ul className="list-disc list-inside text-yellow-700 space-y-1">
                <li>
                  <code className="bg-yellow-100 px-2 py-1 rounded">NEXT_PUBLIC_STRAPI_URL</code> - Your Strapi instance URL
                </li>
                <li>
                  <code className="bg-yellow-100 px-2 py-1 rounded">STRAPI_API_TOKEN</code> - Your Strapi API token (optional)
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
