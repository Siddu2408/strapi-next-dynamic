import { TextSection as TextSectionType } from "@/types/strapi";

interface TextSectionProps {
  data: TextSectionType;
}

export default function TextSection({ data }: TextSectionProps) {
  const alignmentClasses = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
  };

  const textAlignment = alignmentClasses[data.alignment || "left"];

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {data.title && <h2 className={`text-3xl md:text-4xl font-bold mb-8 text-gray-900 ${textAlignment}`}>{data.title}</h2>}

        <div className={`prose prose-lg max-w-none ${textAlignment}`} dangerouslySetInnerHTML={{ __html: data.content }} />
      </div>
    </section>
  );
}
