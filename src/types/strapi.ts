// Base Strapi types
export interface StrapiResponse<T> {
  data: T;
  meta: {
    pagination?: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

export interface StrapiItem {
  id: number;
  attributes: Record<string, any>;
}

// Media/Image types
export interface StrapiMedia {
  id: number;
  attributes: {
    name: string;
    alternativeText?: string;
    caption?: string;
    width: number;
    height: number;
    formats?: {
      large?: StrapiImageFormat;
      medium?: StrapiImageFormat;
      small?: StrapiImageFormat;
      thumbnail?: StrapiImageFormat;
    };
    hash: string;
    ext: string;
    mime: string;
    size: number;
    url: string;
    previewUrl?: string;
    provider: string;
    provider_metadata?: any;
    createdAt: string;
    updatedAt: string;
  };
}

export interface StrapiImageFormat {
  ext: string;
  url: string;
  hash: string;
  mime: string;
  name: string;
  path?: string;
  size: number;
  width: number;
  height: number;
}

// Dynamic Zone Component Types
export interface HeroSection {
  id: number;
  __component: "sections.hero";
  title: string;
  subtitle?: string;
  description?: string;
  backgroundImage?: {
    data: StrapiMedia | null;
  };
  ctaText?: string;
  ctaLink?: string;
}

export interface TextSection {
  id: number;
  __component: "sections.text";
  title?: string;
  content: string;
  alignment?: "left" | "center" | "right";
}

export interface ImageGallery {
  id: number;
  __component: "sections.image-gallery";
  title?: string;
  images: {
    data: StrapiMedia[];
  };
  layout?: "grid" | "carousel" | "masonry";
}

export interface FeatureSection {
  id: number;
  __component: "sections.features";
  title: string;
  subtitle?: string;
  features: Array<{
    id: number;
    title: string;
    description: string;
    icon?: {
      data: StrapiMedia | null;
    };
  }>;
}

export interface ContactForm {
  id: number;
  __component: "sections.contact-form";
  title: string;
  description?: string;
  submitText?: string;
  fields: Array<{
    id: number;
    name: string;
    label: string;
    type: "text" | "email" | "textarea" | "select";
    required: boolean;
    placeholder?: string;
    options?: string[]; // For select fields
  }>;
}

// Union type for all dynamic zone components
export type DynamicZoneComponent = HeroSection | TextSection | ImageGallery | FeatureSection | ContactForm;

// Page type with dynamic zones
export interface StrapiPage {
  id: number;
  attributes: {
    title: string;
    slug: string;
    description?: string;
    metaTitle?: string;
    metaDescription?: string;
    ogImage?: {
      data: StrapiMedia | null;
    };
    content: DynamicZoneComponent[];
    publishedAt: string;
    createdAt: string;
    updatedAt: string;
  };
}

// Navigation types
export interface NavigationItem {
  id: number;
  title: string;
  url: string;
  target?: "_blank" | "_self";
  isExternal?: boolean;
  children?: NavigationItem[];
}

export interface StrapiNavigation {
  id: number;
  attributes: {
    title: string;
    slug: string;
    items: NavigationItem[];
    createdAt: string;
    updatedAt: string;
  };
}

// SEO types
export interface SeoData {
  metaTitle?: string;
  metaDescription?: string;
  metaImage?: {
    data: StrapiMedia | null;
  };
  keywords?: string;
  metaRobots?: string;
  structuredData?: any;
  metaViewport?: string;
  canonicalURL?: string;
}

// Global site settings
export interface StrapiGlobal {
  id: number;
  attributes: {
    siteName: string;
    siteDescription: string;
    defaultSeo: SeoData;
    logo?: {
      data: StrapiMedia | null;
    };
    favicon?: {
      data: StrapiMedia | null;
    };
    createdAt: string;
    updatedAt: string;
  };
}
