import { useMemo } from "react";
import { DynamicZoneComponent } from "@/types/strapi";
import { componentRegistry, validateComponents, getRegisteredComponentTypes } from "./ComponentRegistry";

interface UseDynamicComponentsOptions {
  enableValidation?: boolean;
  logErrors?: boolean;
}

interface UseDynamicComponentsReturn {
  validComponents: DynamicZoneComponent[];
  invalidComponents: { component: DynamicZoneComponent; reason: string }[];
  registeredTypes: string[];
  hasErrors: boolean;
  getComponentByType: (type: string) => React.ComponentType<any> | null;
}

/**
 * Custom hook for managing dynamic zone components
 * Provides validation, filtering, and utilities for working with dynamic components
 */
export function useDynamicComponents(components: DynamicZoneComponent[], options: UseDynamicComponentsOptions = {}): UseDynamicComponentsReturn {
  const { enableValidation = true, logErrors = process.env.NODE_ENV === "development" } = options;

  const validationResult = useMemo(() => {
    if (!enableValidation) {
      return { valid: components, invalid: [] };
    }
    return validateComponents(components);
  }, [components, enableValidation]);

  const registeredTypes = useMemo(() => {
    return getRegisteredComponentTypes();
  }, []);

  const getComponentByType = useMemo(() => {
    return (type: string) => componentRegistry[type] || null;
  }, []);

  // Log errors in development
  useMemo(() => {
    if (logErrors && validationResult.invalid.length > 0) {
      console.group("🚨 Dynamic Component Validation Errors");
      validationResult.invalid.forEach((item, index) => {
        console.warn(`Error ${index + 1}:`, item.reason, item.component);
      });
      console.groupEnd();
    }
  }, [validationResult.invalid, logErrors]);

  return {
    validComponents: validationResult.valid,
    invalidComponents: validationResult.invalid,
    registeredTypes,
    hasErrors: validationResult.invalid.length > 0,
    getComponentByType,
  };
}

/**
 * Hook for getting component statistics and debugging info
 */
export function useDynamicComponentStats(components: DynamicZoneComponent[]) {
  return useMemo(() => {
    const stats = {
      total: components.length,
      byType: {} as Record<string, number>,
      uniqueTypes: new Set<string>(),
      registeredTypes: getRegisteredComponentTypes(),
      unregisteredTypes: new Set<string>(),
    };

    components.forEach((component) => {
      const type = component.__component;
      stats.byType[type] = (stats.byType[type] || 0) + 1;
      stats.uniqueTypes.add(type);

      if (!componentRegistry[type]) {
        stats.unregisteredTypes.add(type);
      }
    });

    return {
      ...stats,
      uniqueTypes: Array.from(stats.uniqueTypes),
      unregisteredTypes: Array.from(stats.unregisteredTypes),
      coverage: stats.uniqueTypes.size / stats.registeredTypes.length,
    };
  }, [components]);
}

/**
 * Hook for lazy loading component registry (for performance)
 */
export function useLazyComponentRegistry() {
  const lazyRegistry = useMemo(() => {
    return new Proxy(componentRegistry, {
      get(target, prop: string) {
        if (prop in target) {
          // Dynamically import component if not loaded
          return target[prop];
        }
        console.warn(`Component ${prop} not found in registry`);
        return null;
      },
    });
  }, []);

  return lazyRegistry;
}
