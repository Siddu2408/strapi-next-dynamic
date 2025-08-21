import Image from "next/image";
import { getStrapiMedia } from "@/lib/strapi";
import { FeatureSection as FeatureSectionType } from "@/types/strapi";

interface FeatureSectionProps {
  data: FeatureSectionType;
}

export default function FeatureSection({ data }: FeatureSectionProps) {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{data.title}</h2>

          {data.subtitle && <p className="text-xl text-gray-600 max-w-2xl mx-auto">{data.subtitle}</p>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.features.map((feature) => {
            const iconUrl = feature.icon?.data ? getStrapiMedia(feature.icon.data.attributes.url) : null;

            return (
              <div key={feature.id} className="bg-white rounded-lg p-8 shadow-md hover:shadow-lg transition-shadow duration-300">
                {iconUrl && (
                  <div className="mb-6">
                    <Image
                      src={iconUrl}
                      alt={feature.icon?.data?.attributes.alternativeText || feature.title}
                      width={64}
                      height={64}
                      className="w-16 h-16 object-contain"
                    />
                  </div>
                )}

                <h3 className="text-xl font-semibold text-gray-900 mb-4">{feature.title}</h3>

                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
