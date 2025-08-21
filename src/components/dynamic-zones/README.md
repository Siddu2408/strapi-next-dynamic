# Dynamic Zone Component Registry

This document explains how to use and extend the dynamic zone component registry system.

## Overview

The component registry provides a centralized, type-safe way to manage dynamic zone components in your Strapi Next.js application. It includes:

- **Component Registration**: Centralized mapping of Strapi component types to React components
- **Validation**: Automatic validation of component data
- **Error Handling**: Graceful error boundaries and fallbacks
- **Development Tools**: Debug information and statistics
- **Type Safety**: Full TypeScript support

## Basic Usage

### Simple Rendering

```tsx
import { DynamicZoneRenderer } from "@/components/dynamic-zones";

function MyPage({ pageData }) {
  return (
    <div>
      <h1>{pageData.title}</h1>
      <DynamicZoneRenderer components={pageData.content} />
    </div>
  );
}
```

### Advanced Rendering with Debug Info

```tsx
import { AdvancedDynamicZoneRenderer } from "@/components/dynamic-zones";

function MyPage({ pageData }) {
  return (
    <div>
      <h1>{pageData.title}</h1>
      <AdvancedDynamicZoneRenderer components={pageData.content} enableValidation={true} showStats={true} showInvalidComponents={true} />
    </div>
  );
}
```

## Adding New Components

### 1. Define the Type

Add your component type to `src/types/strapi.ts`:

```typescript
export interface CustomSection {
  id: number;
  __component: "sections.custom";
  title: string;
  content: string;
  // ... other fields
}

// Add to the union type
export type DynamicZoneComponent = HeroSection | TextSection | ImageGallery | FeatureSection | ContactForm | CustomSection; // Add your new type here
```

### 2. Create the React Component

Create `src/components/dynamic-zones/CustomSection.tsx`:

```tsx
import { CustomSection as CustomSectionType } from "@/types/strapi";

interface CustomSectionProps {
  data: CustomSectionType;
  index?: number;
}

export default function CustomSection({ data, index }: CustomSectionProps) {
  return (
    <section className="py-8">
      <h2>{data.title}</h2>
      <p>{data.content}</p>
    </section>
  );
}
```

### 3. Register the Component

Add it to the registry in `src/components/dynamic-zones/ComponentRegistry.tsx`:

```typescript
import CustomSection from "./CustomSection";

export const componentRegistry: ComponentRegistry = {
  "sections.hero": HeroSection as ComponentType<BaseDynamicComponentProps>,
  "sections.text": TextSection as ComponentType<BaseDynamicComponentProps>,
  "sections.image-gallery": ImageGallery as ComponentType<BaseDynamicComponentProps>,
  "sections.features": FeatureSection as ComponentType<BaseDynamicComponentProps>,
  "sections.contact-form": ContactForm as ComponentType<BaseDynamicComponentProps>,
  "sections.custom": CustomSection as ComponentType<BaseDynamicComponentProps>, // Add here
} as const;
```

### 4. Export the Component

Add it to `src/components/dynamic-zones/index.ts`:

```typescript
export { default as CustomSection } from "./CustomSection";
```

## Using Hooks

### Component Validation Hook

```tsx
import { useDynamicComponents } from '@/components/dynamic-zones';

function MyComponent({ components }) {
  const {
    validComponents,
    invalidComponents,
    hasErrors
  } = useDynamicComponents(components);

  if (hasErrors) {
    console.warn('Some components are invalid:', invalidComponents);
  }

  return (
    <div>
      {validComponents.map((component, index) => (
        // Render valid components
      ))}
    </div>
  );
}
```

### Component Statistics Hook

```tsx
import { useDynamicComponentStats } from "@/components/dynamic-zones";

function DebugPanel({ components }) {
  const stats = useDynamicComponentStats(components);

  return (
    <div className="debug-panel">
      <h3>Component Stats</h3>
      <p>Total: {stats.total}</p>
      <p>Unique Types: {stats.uniqueTypes.length}</p>
      <p>Coverage: {(stats.coverage * 100).toFixed(1)}%</p>

      {stats.unregisteredTypes.length > 0 && <div className="error">Unregistered: {stats.unregisteredTypes.join(", ")}</div>}
    </div>
  );
}
```

## Error Handling

### Custom Error Boundaries

```tsx
import { DynamicComponentErrorBoundary } from "@/components/dynamic-zones";

function CustomErrorFallback({ componentType }) {
  return (
    <div className="error-fallback">
      <h3>Oops! Something went wrong</h3>
      <p>The {componentType} component failed to render.</p>
      <button onClick={() => window.location.reload()}>Refresh Page</button>
    </div>
  );
}

// Usage
<DynamicComponentErrorBoundary componentType="sections.custom" fallback={<CustomErrorFallback componentType="sections.custom" />}>
  <MyComponent />
</DynamicComponentErrorBoundary>;
```

### Global Error Handler

```tsx
function MyApp({ pageData }) {
  const handleComponentError = (error, componentType) => {
    // Log to error tracking service
    console.error(`Component error in ${componentType}:`, error);

    // Could send to analytics, show user notification, etc.
  };

  return <AdvancedDynamicZoneRenderer components={pageData.content} onError={handleComponentError} />;
}
```

## Performance Optimization

### Lazy Loading Components

For large applications, you can implement lazy loading:

```typescript
// In ComponentRegistry.tsx
const LazyCustomSection = lazy(() => import("./CustomSection"));

export const componentRegistry = {
  // ... other components
  "sections.custom": LazyCustomSection,
};
```

### Memoization

```tsx
import { memo } from "react";

const MemoizedDynamicZoneRenderer = memo(DynamicZoneRenderer);

// Use memoized version for better performance
<MemoizedDynamicZoneRenderer components={components} />;
```

## Best Practices

### 1. Consistent Naming

- Use descriptive component names: `sections.hero`, `sections.testimonials`
- Keep naming consistent between Strapi and React components

### 2. Prop Validation

- Always define TypeScript interfaces for your component props
- Use optional chaining for optional fields

### 3. Error Handling

- Always wrap components in error boundaries
- Provide meaningful fallback content

### 4. Testing

```tsx
import { render } from "@testing-library/react";
import { DynamicZoneRenderer } from "@/components/dynamic-zones";

test("renders dynamic components correctly", () => {
  const mockComponents = [
    {
      id: 1,
      __component: "sections.text",
      title: "Test Title",
      content: "Test content",
    },
  ];

  render(<DynamicZoneRenderer components={mockComponents} />);

  expect(screen.getByText("Test Title")).toBeInTheDocument();
});
```

### 5. Development vs Production

- Use `showStats` and `showInvalidComponents` only in development
- Implement proper error logging for production

## Troubleshooting

### Common Issues

1. **Component not rendering**: Check if it's registered in the registry
2. **TypeScript errors**: Ensure type is added to `DynamicZoneComponent` union
3. **Invalid component warnings**: Check Strapi component configuration

### Debug Tools

The `AdvancedDynamicZoneRenderer` provides built-in debugging:

- Component statistics
- Validation errors
- Unregistered component types
- Component distribution analysis

Use these tools during development to identify and fix issues quickly.
