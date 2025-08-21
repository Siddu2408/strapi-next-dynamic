import Image from "next/image";
import { getStrapiMedia } from "@/lib/strapi";
import { HeroSection as HeroSectionType } from "@/types/strapi";

interface HeroSectionProps {
  data: HeroSectionType;
}

export default function HeroSection({ data }: HeroSectionProps) {
  const backgroundImageUrl = data.backgroundImage?.data ? getStrapiMedia(data.backgroundImage.data.attributes.url) : null;

  return (
    <section className="relative min-h-screen flex items-center justify-center text-white">
      {/* Background Image */}
      {backgroundImageUrl && (
        <div className="absolute inset-0 z-0">
          <Image src={backgroundImageUrl} alt={data.backgroundImage?.data?.attributes.alternativeText || data.title} fill className="object-cover" priority />
          <div className="absolute inset-0 bg-black bg-opacity-40" />
        </div>
      )}

      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">{data.title}</h1>

        {data.subtitle && <h2 className="text-xl md:text-2xl font-medium mb-6 text-gray-200">{data.subtitle}</h2>}

        {data.description && <p className="text-lg md:text-xl mb-8 text-gray-300 max-w-2xl mx-auto">{data.description}</p>}

        {data.ctaText && data.ctaLink && (
          <a
            href={data.ctaLink}
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-200"
          >
            {data.ctaText}
          </a>
        )}
      </div>

      {/* No background image fallback */}
      {!backgroundImageUrl && <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-purple-700" />}
    </section>
  );
}
