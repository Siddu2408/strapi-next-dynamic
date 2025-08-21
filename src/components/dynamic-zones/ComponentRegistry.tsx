import { ComponentType } from "react";
import { DynamicZoneComponent } from "@/types/strapi";
import HeroSection from "./HeroSection";
import TextSection from "./TextSection";
import ImageGallery from "./ImageGallery";
import FeatureSection from "./FeatureSection";
import ContactForm from "./ContactForm";

// Base interface for all dynamic zone component props
interface BaseDynamicComponentProps {
  data: any; // More flexible typing for the registry
  index?: number;
}

// Specific prop types for each component
interface HeroSectionProps {
  data: Extract<DynamicZoneComponent, { __component: "sections.hero" }>;
  index?: number;
}

interface TextSectionProps {
  data: Extract<DynamicZoneComponent, { __component: "sections.text" }>;
  index?: number;
}

interface ImageGalleryProps {
  data: Extract<DynamicZoneComponent, { __component: "sections.image-gallery" }>;
  index?: number;
}

interface FeatureSectionProps {
  data: Extract<DynamicZoneComponent, { __component: "sections.features" }>;
  index?: number;
}

interface ContactFormProps {
  data: Extract<DynamicZoneComponent, { __component: "sections.contact-form" }>;
  index?: number;
}

// Component registry type with more flexible typing
type ComponentRegistry = {
  [key: string]: ComponentType<BaseDynamicComponentProps>;
};

// Registry mapping component types to their React components
export const componentRegistry: ComponentRegistry = {
  "sections.hero": HeroSection as ComponentType<BaseDynamicComponentProps>,
  "sections.text": TextSection as ComponentType<BaseDynamicComponentProps>,
  "sections.image-gallery": ImageGallery as ComponentType<BaseDynamicComponentProps>,
  "sections.features": FeatureSection as ComponentType<BaseDynamicComponentProps>,
  "sections.contact-form": ContactForm as ComponentType<BaseDynamicComponentProps>,
} as const;

// Type guard to check if a component type is registered
export function isRegisteredComponent(componentType: string): componentType is string {
  return componentType in componentRegistry;
}

// Get component from registry with type safety
export function getComponent(componentType: string) {
  if (isRegisteredComponent(componentType)) {
    return componentRegistry[componentType];
  }
  return null;
}

// Utility to get all registered component types
export function getRegisteredComponentTypes(): string[] {
  return Object.keys(componentRegistry);
}

// Utility to validate if all components in data are registered
export function validateComponents(components: DynamicZoneComponent[]): {
  valid: DynamicZoneComponent[];
  invalid: { component: DynamicZoneComponent; reason: string }[];
} {
  const valid: DynamicZoneComponent[] = [];
  const invalid: { component: DynamicZoneComponent; reason: string }[] = [];

  components.forEach((component) => {
    if (!component.__component) {
      invalid.push({
        component,
        reason: "Missing __component property",
      });
    } else if (!isRegisteredComponent(component.__component)) {
      invalid.push({
        component,
        reason: `Unknown component type: ${component.__component}`,
      });
    } else {
      valid.push(component);
    }
  });

  return { valid, invalid };
}

// Error boundary component for dynamic zone components
export function DynamicComponentErrorBoundary({
  children,
  componentType,
  fallback,
}: {
  children: React.ReactNode;
  componentType: string;
  fallback?: React.ReactNode;
}) {
  try {
    return <>{children}</>;
  } catch (error) {
    console.error(`Error rendering component ${componentType}:`, error);

    if (fallback) {
      return <>{fallback}</>;
    }

    return (
      <div className="border-2 border-red-300 bg-red-50 p-4 rounded-lg my-4">
        <h3 className="text-red-800 font-semibold mb-2">Component Error</h3>
        <p className="text-red-600 text-sm">
          Failed to render component: <code className="bg-red-100 px-1 rounded">{componentType}</code>
        </p>
        {process.env.NODE_ENV === "development" && (
          <details className="mt-2">
            <summary className="text-red-700 cursor-pointer">Error Details</summary>
            <pre className="text-xs mt-2 text-red-600 whitespace-pre-wrap">{error instanceof Error ? error.message : String(error)}</pre>
          </details>
        )}
      </div>
    );
  }
}

// Factory function to create a component with error boundary
export function createDynamicComponent(Component: ComponentType<BaseDynamicComponentProps>, componentType: string) {
  return function DynamicComponentWrapper(props: BaseDynamicComponentProps) {
    return (
      <DynamicComponentErrorBoundary componentType={componentType}>
        <Component {...props} />
      </DynamicComponentErrorBoundary>
    );
  };
}

// Registry with error boundaries
export const safeComponentRegistry = Object.fromEntries(
  Object.entries(componentRegistry).map(([type, Component]) => [type, createDynamicComponent(Component, type)])
) as ComponentRegistry;

// Helper function to render a component safely
export function renderDynamicComponent(component: DynamicZoneComponent, index: number = 0): React.ReactElement | null {
  const Component = getComponent(component.__component);

  if (!Component) {
    console.warn(`No component found for type: ${component.__component}`);
    return null;
  }

  const SafeComponent = safeComponentRegistry[component.__component];
  const key = `${component.__component}-${component.id}-${index}`;

  return <SafeComponent key={key} data={component} index={index} />;
}
