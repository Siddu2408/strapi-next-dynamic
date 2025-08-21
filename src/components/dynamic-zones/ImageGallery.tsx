import Image from "next/image";
import { getStrapiMedia } from "@/lib/strapi";
import { ImageGallery as ImageGalleryType } from "@/types/strapi";

interface ImageGalleryProps {
  data: ImageGalleryType;
}

export default function ImageGallery({ data }: ImageGalleryProps) {
  const images = data.images?.data || [];

  if (images.length === 0) {
    return null;
  }

  const layoutClasses = {
    grid: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",
    carousel: "flex overflow-x-auto space-x-6 pb-4",
    masonry: "columns-1 md:columns-2 lg:columns-3 gap-6",
  };

  const layout = data.layout || "grid";
  const containerClasses = layoutClasses[layout];

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {data.title && <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">{data.title}</h2>}

        <div className={containerClasses}>
          {images.map((image, index) => {
            const imageUrl = getStrapiMedia(image.attributes.url);

            return (
              <div
                key={image.id}
                className={`
                  ${layout === "carousel" ? "flex-shrink-0 w-80" : ""}
                  ${layout === "masonry" ? "break-inside-avoid mb-6" : ""}
                  ${layout === "grid" ? "aspect-square" : ""}
                `}
              >
                <div className="relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <Image
                    src={imageUrl}
                    alt={image.attributes.alternativeText || `Gallery image ${index + 1}`}
                    width={image.attributes.width}
                    height={image.attributes.height}
                    className={`
                      w-full h-full object-cover hover:scale-105 transition-transform duration-300
                      ${layout === "grid" ? "aspect-square" : "h-auto"}
                    `}
                  />

                  {image.attributes.caption && (
                    <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-60 text-white p-4">
                      <p className="text-sm">{image.attributes.caption}</p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
