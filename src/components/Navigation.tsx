"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { NavigationItem } from "@/types/strapi";
import { getStrapiMedia } from "@/lib/strapi";

interface NavigationProps {
  items: NavigationItem[];
  logo?: {
    data: any;
  };
  siteName?: string;
}

export default function Navigation({ items, logo, siteName }: NavigationProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const logoUrl = logo?.data ? getStrapiMedia(logo.data.attributes.url) : null;

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const renderNavItem = (item: NavigationItem, isMobile = false) => {
    const baseClasses = isMobile
      ? "block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md"
      : "text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors";

    if (item.isExternal || item.url.startsWith("http")) {
      return (
        <a key={item.id} href={item.url} target={item.target || "_blank"} rel="noopener noreferrer" className={baseClasses}>
          {item.title}
        </a>
      );
    }

    return (
      <Link key={item.id} href={item.url} className={baseClasses}>
        {item.title}
      </Link>
    );
  };

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo/Brand */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              {logoUrl ? (
                <Image src={logoUrl} alt={logo?.data?.attributes.alternativeText || siteName || "Logo"} width={40} height={40} className="h-10 w-auto" />
              ) : (
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">{siteName ? siteName.charAt(0).toUpperCase() : "S"}</span>
                </div>
              )}
              {siteName && <span className="text-xl font-bold text-gray-900">{siteName}</span>}
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">{items.map((item) => renderNavItem(item))}</div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={toggleMobileMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {/* Hamburger icon */}
              <svg
                className={`${isMobileMenuOpen ? "hidden" : "block"} h-6 w-6`}
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              {/* Close icon */}
              <svg
                className={`${isMobileMenuOpen ? "block" : "hidden"} h-6 w-6`}
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className={`md:hidden ${isMobileMenuOpen ? "block" : "hidden"}`}>
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t border-gray-200">{items.map((item) => renderNavItem(item, true))}</div>
      </div>
    </nav>
  );
}
