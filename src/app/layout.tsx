import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import { strapiClient } from "@/lib/strapi";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Demo Strapi Next.js",
  description: "Dynamic page creation with Strapi CMS and Next.js",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Fetch navigation and global settings
  let navigation = null;
  let globalSettings = null;

  try {
    [navigation, globalSettings] = await Promise.all([strapiClient.getNavigation("main-navigation"), strapiClient.getGlobal()]);
  } catch (error) {
    console.error("Error fetching layout data:", error);
  }

  return (
    <html lang="en">
      <body className={inter.className}>
        <Navigation items={navigation?.attributes.items || []} logo={globalSettings?.attributes.logo} siteName={globalSettings?.attributes.siteName} />
        <main>{children}</main>
      </body>
    </html>
  );
}
