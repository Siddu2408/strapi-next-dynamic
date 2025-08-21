import axios from "axios";
import qs from "qs";
import { StrapiResponse, StrapiPage, StrapiNavigation, StrapiGlobal } from "@/types/strapi";

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337";
const STRAPI_API_TOKEN = process.env.STRAPI_API_TOKEN;

// Create axios instance
const strapiApi = axios.create({
  baseURL: `${STRAPI_URL}/api`,
  headers: {
    "Content-Type": "application/json",
    ...(STRAPI_API_TOKEN && { Authorization: `Bearer ${STRAPI_API_TOKEN}` }),
  },
});

// Helper function to build query parameters
const buildQuery = (params: Record<string, any> = {}) => {
  return qs.stringify(params, {
    encodeValuesOnly: true,
  });
};

// Helper function to handle Strapi responses
const handleStrapiResponse = <T>(response: any): T => {
  if (response.data?.error) {
    throw new Error(response.data.error.message || "Strapi API Error");
  }
  return response.data;
};

// API functions
export const strapiClient = {
  // Get all pages
  async getPages(): Promise<StrapiResponse<StrapiPage[]>> {
    try {
      const query = buildQuery({
        populate: {
          content: {
            populate: "*",
          },
          ogImage: {
            populate: "*",
          },
        },
        sort: ["createdAt:desc"],
      });

      const response = await strapiApi.get(`/pages?${query}`);
      return handleStrapiResponse(response);
    } catch (error) {
      console.error("Error fetching pages:", error);
      throw error;
    }
  },

  // Get page by slug
  async getPageBySlug(slug: string): Promise<StrapiPage | null> {
    try {
      const query = buildQuery({
        filters: {
          slug: {
            $eq: slug,
          },
        },
        populate: {
          content: {
            populate: "*",
          },
          ogImage: {
            populate: "*",
          },
        },
      });

      const response = await strapiApi.get(`/pages?${query}`);
      const data = handleStrapiResponse<StrapiResponse<StrapiPage[]>>(response);

      return data.data.length > 0 ? data.data[0] : null;
    } catch (error) {
      console.error("Error fetching page by slug:", error);
      throw error;
    }
  },

  // Get page by ID
  async getPageById(id: number): Promise<StrapiPage> {
    try {
      const query = buildQuery({
        populate: {
          content: {
            populate: "*",
          },
          ogImage: {
            populate: "*",
          },
        },
      });

      const response = await strapiApi.get(`/pages/${id}?${query}`);
      return handleStrapiResponse(response);
    } catch (error) {
      console.error("Error fetching page by ID:", error);
      throw error;
    }
  },

  // Get navigation
  async getNavigation(slug: string = "main-navigation"): Promise<StrapiNavigation | null> {
    try {
      const query = buildQuery({
        filters: {
          slug: {
            $eq: slug,
          },
        },
        populate: {
          items: {
            populate: "*",
          },
        },
      });

      const response = await strapiApi.get(`/navigations?${query}`);
      const data = handleStrapiResponse<StrapiResponse<StrapiNavigation[]>>(response);

      return data.data.length > 0 ? data.data[0] : null;
    } catch (error) {
      console.error("Error fetching navigation:", error);
      throw error;
    }
  },

  // Get global settings
  async getGlobal(): Promise<StrapiGlobal | null> {
    try {
      const query = buildQuery({
        populate: {
          defaultSeo: {
            populate: "*",
          },
          logo: {
            populate: "*",
          },
          favicon: {
            populate: "*",
          },
        },
      });

      const response = await strapiApi.get(`/global?${query}`);
      return handleStrapiResponse(response);
    } catch (error) {
      console.error("Error fetching global settings:", error);
      throw error;
    }
  },

  // Get all page slugs (for static generation)
  async getAllPageSlugs(): Promise<string[]> {
    try {
      const query = buildQuery({
        fields: ["slug"],
        pagination: {
          limit: 100, // Adjust as needed
        },
      });

      const response = await strapiApi.get(`/pages?${query}`);
      const data = handleStrapiResponse<StrapiResponse<StrapiPage[]>>(response);

      return data.data.map((page) => page.attributes.slug);
    } catch (error) {
      console.error("Error fetching page slugs:", error);
      throw error;
    }
  },

  // Search pages
  async searchPages(searchTerm: string): Promise<StrapiPage[]> {
    try {
      const query = buildQuery({
        filters: {
          $or: [
            {
              title: {
                $containsi: searchTerm,
              },
            },
            {
              description: {
                $containsi: searchTerm,
              },
            },
          ],
        },
        populate: {
          content: {
            populate: "*",
          },
          ogImage: {
            populate: "*",
          },
        },
      });

      const response = await strapiApi.get(`/pages?${query}`);
      const data = handleStrapiResponse<StrapiResponse<StrapiPage[]>>(response);

      return data.data;
    } catch (error) {
      console.error("Error searching pages:", error);
      throw error;
    }
  },
};

// Helper function to get media URL
export const getStrapiMedia = (url: string | undefined): string => {
  if (!url) return "";

  // If it's already a full URL, return as is
  if (url.startsWith("http")) {
    return url;
  }

  // Otherwise, prepend the Strapi URL
  return `${STRAPI_URL}${url}`;
};

// Helper function to format Strapi date
export const formatStrapiDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

export default strapiClient;
