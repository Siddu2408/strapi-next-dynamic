import { DynamicZoneComponent } from "@/types/strapi";
import { componentRegistry, validateComponents, DynamicComponentErrorBoundary } from "./ComponentRegistry";

interface DynamicZoneRendererProps {
  components: DynamicZoneComponent[];
  enableValidation?: boolean;
  showInvalidComponents?: boolean;
}

export default function DynamicZoneRenderer({
  components,
  enableValidation = true,
  showInvalidComponents = process.env.NODE_ENV === "development",
}: DynamicZoneRendererProps) {
  if (!components || components.length === 0) {
    return null;
  }

  // Validate components if enabled
  const { valid, invalid } = enableValidation ? validateComponents(components) : { valid: components, invalid: [] };

  // Log invalid components in development
  if (invalid.length > 0 && process.env.NODE_ENV === "development") {
    console.warn("Invalid dynamic zone components found:", invalid);
  }

  return (
    <div className="dynamic-zones">
      {/* Render valid components */}
      {valid.map((component, index) => {
        const key = `${component.__component}-${component.id}-${index}`;
        const Component = componentRegistry[component.__component];

        if (!Component) {
          console.warn(`No component found for type: ${component.__component}`);
          return null;
        }

        return (
          <DynamicComponentErrorBoundary key={key} componentType={component.__component}>
            <Component data={component as any} index={index} />
          </DynamicComponentErrorBoundary>
        );
      })}

      {/* Render invalid components in development */}
      {showInvalidComponents && invalid.length > 0 && (
        <div className="invalid-components">
          {invalid.map((item, index) => (
            <div key={`invalid-${index}`} className="border-2 border-yellow-300 bg-yellow-50 p-4 rounded-lg my-4">
              <h3 className="text-yellow-800 font-semibold mb-2">Invalid Component</h3>
              <p className="text-yellow-700 text-sm mb-2">
                <strong>Reason:</strong> {item.reason}
              </p>
              <details className="text-yellow-600">
                <summary className="cursor-pointer">Component Data</summary>
                <pre className="text-xs mt-2 bg-yellow-100 p-2 rounded overflow-auto">{JSON.stringify(item.component, null, 2)}</pre>
              </details>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
