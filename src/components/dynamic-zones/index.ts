// Main component renderers
export { default as DynamicZoneRenderer } from "./DynamicZoneRenderer";
export { default as AdvancedDynamicZoneRenderer } from "./AdvancedDynamicZoneRenderer";

// Component registry and utilities
export {
  componentRegistry,
  safeComponentRegistry,
  isRegisteredComponent,
  getComponent,
  getRegisteredComponentTypes,
  validateComponents,
  DynamicComponentErrorBoundary,
  createDynamicComponent,
  renderDynamicComponent,
} from "./ComponentRegistry";

// Hooks
export { useDynamicComponents, useDynamicComponentStats, useLazyComponentRegistry } from "./useDynamicComponents";

// Individual components
export { default as HeroSection } from "./HeroSection";
export { default as TextSection } from "./TextSection";
export { default as ImageGallery } from "./ImageGallery";
export { default as FeatureSection } from "./FeatureSection";
export { default as ContactForm } from "./ContactForm";

// Types
export type {
  DynamicZoneComponent,
  HeroSection as HeroSectionType,
  TextSection as TextSectionType,
  ImageGallery as ImageGalleryType,
  FeatureSection as FeatureSectionType,
  ContactForm as ContactFormType,
} from "@/types/strapi";
