import React from "react";
import { DynamicZoneComponent } from "@/types/strapi";
import { useDynamicComponents, useDynamicComponentStats } from "./useDynamicComponents";
import { DynamicComponentErrorBoundary } from "./ComponentRegistry";

interface AdvancedDynamicZoneRendererProps {
  components: DynamicZoneComponent[];
  enableValidation?: boolean;
  showInvalidComponents?: boolean;
  showStats?: boolean;
  className?: string;
  fallbackComponent?: React.ComponentType<{ component: DynamicZoneComponent }>;
  onError?: (error: Error, componentType: string) => void;
}

/**
 * Advanced Dynamic Zone Renderer with enhanced features
 * - Built-in validation and error handling
 * - Component statistics and debugging
 * - Flexible fallback options
 * - Performance optimizations
 */
export default function AdvancedDynamicZoneRenderer({
  components,
  enableValidation = true,
  showInvalidComponents = process.env.NODE_ENV === "development",
  showStats = process.env.NODE_ENV === "development",
  className = "dynamic-zones",
  fallbackComponent: FallbackComponent,
  onError,
}: AdvancedDynamicZoneRendererProps) {
  const { validComponents, invalidComponents, hasErrors, getComponentByType } = useDynamicComponents(components, { enableValidation });

  const stats = useDynamicComponentStats(components);

  if (!components || components.length === 0) {
    return (
      <div className={`${className} empty-state`}>
        <div className="text-center py-8 text-gray-500">
          <p>No dynamic components to display</p>
        </div>
      </div>
    );
  }

  return (
    <div className={className}>
      {/* Debug Stats Panel (Development Only) */}
      {showStats && process.env.NODE_ENV === "development" && (
        <div className="debug-stats mb-4 p-4 bg-gray-100 rounded-lg text-sm">
          <h4 className="font-semibold mb-2">🔍 Dynamic Components Debug Info</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <strong>Total:</strong> {stats.total}
            </div>
            <div>
              <strong>Valid:</strong> {validComponents.length}
            </div>
            <div>
              <strong>Invalid:</strong> {invalidComponents.length}
            </div>
            <div>
              <strong>Coverage:</strong> {(stats.coverage * 100).toFixed(1)}%
            </div>
          </div>

          {stats.unregisteredTypes.length > 0 && (
            <div className="mt-2">
              <strong className="text-red-600">Unregistered Types:</strong> {stats.unregisteredTypes.join(", ")}
            </div>
          )}

          <details className="mt-2">
            <summary className="cursor-pointer">Component Distribution</summary>
            <div className="mt-2 space-y-1">
              {Object.entries(stats.byType).map(([type, count]) => (
                <div key={type} className="flex justify-between">
                  <span>{type}:</span>
                  <span>{count}</span>
                </div>
              ))}
            </div>
          </details>
        </div>
      )}

      {/* Valid Components */}
      <div className="valid-components">
        {validComponents.map((component, index) => {
          const key = `${component.__component}-${component.id}-${index}`;
          const Component = getComponentByType(component.__component);

          if (!Component) {
            // Use fallback component if provided
            if (FallbackComponent) {
              return <FallbackComponent key={key} component={component} />;
            }

            // Default fallback
            return (
              <div key={key} className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg my-4">
                <h4 className="text-yellow-800 font-semibold">Unknown Component: {component.__component}</h4>
                <p className="text-yellow-600 text-sm mt-2">This component type is not registered in the component registry.</p>
              </div>
            );
          }

          return (
            <DynamicComponentErrorBoundary
              key={key}
              componentType={component.__component}
              fallback={FallbackComponent ? <FallbackComponent component={component} /> : undefined}
            >
              <Component data={component as any} index={index} />
            </DynamicComponentErrorBoundary>
          );
        })}
      </div>

      {/* Invalid Components (Development Only) */}
      {showInvalidComponents && invalidComponents.length > 0 && (
        <div className="invalid-components mt-8">
          <h3 className="text-lg font-semibold text-red-800 mb-4">⚠️ Invalid Components ({invalidComponents.length})</h3>

          {invalidComponents.map((item, index) => (
            <div key={`invalid-${index}`} className="border-2 border-red-300 bg-red-50 p-4 rounded-lg mb-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h4 className="text-red-800 font-semibold">Invalid Component #{index + 1}</h4>
                  <p className="text-red-700 text-sm mt-1">
                    <strong>Reason:</strong> {item.reason}
                  </p>
                  <p className="text-red-600 text-sm">
                    <strong>Type:</strong> {item.component.__component || "Unknown"}
                  </p>
                  <p className="text-red-600 text-sm">
                    <strong>ID:</strong> {item.component.id || "Unknown"}
                  </p>
                </div>

                <details className="ml-4">
                  <summary className="text-red-700 cursor-pointer text-sm">View Data</summary>
                  <pre className="text-xs mt-2 bg-red-100 p-2 rounded overflow-auto max-w-md">{JSON.stringify(item.component, null, 2)}</pre>
                </details>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Error Summary */}
      {hasErrors && showInvalidComponents && (
        <div className="error-summary mt-4 p-3 bg-orange-50 border border-orange-200 rounded">
          <p className="text-orange-800 text-sm">
            <strong>Notice:</strong> {invalidComponents.length} component(s) could not be rendered. This is only visible in development mode.
          </p>
        </div>
      )}
    </div>
  );
}

// Export both renderers for flexibility
export { default as DynamicZoneRenderer } from "./DynamicZoneRenderer";
