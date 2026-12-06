"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X, Search, ArrowUpRight } from "lucide-react";
import Logo from "./Logo";
import { SiteSettings, NavigationItem } from "@/lib/types";
import { getWhatsAppLink } from "@/lib/utils";
import { matchesProductSearch } from "@/lib/search-keywords";

interface SearchProductItem {
  id: string;
  name: string;
  slug: string;
  short_description: string;
  main_image: string;
  categoryName: string | null;
  benefits?: string[];
  ingredients?: string[];
  symptoms?: string[];
}

interface HeaderProps {
  settings: SiteSettings;
  navigationItems: NavigationItem[];
  searchProducts?: SearchProductItem[];
}

export default function Header({
  settings,
  navigationItems,
  searchProducts = [],
}: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      const top = Math.max(
        window.scrollY || 0,
        document.documentElement.scrollTop || 0,
        document.body.scrollTop || 0
      );
      setIsScrolled(top > 10);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.documentElement.style.overflow = "hidden";
    } else {
      document.documentElement.style.overflow = "";
    }
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (!searchOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [searchOpen]);

  const trimmedQuery = searchQuery.trim();
  const matchedProducts = trimmedQuery
    ? searchProducts
        .filter((p) => matchesProductSearch(p, trimmedQuery))
        .slice(0, 5)
    : [];

  const navLinks = navigationItems.length > 0
    ? navigationItems
    : [
        { id: "1", label: "Home", path: "/", sort_order: 1, is_active: true },
        { id: "2", label: "About Us", path: "/about", sort_order: 2, is_active: true },
        { id: "3", label: "Products", path: "/products", sort_order: 3, is_active: true },
        { id: "4", label: "Services", path: "/services", sort_order: 4, is_active: true },
        { id: "5", label: "Blog", path: "/blog", sort_order: 5, is_active: true },
        { id: "6", label: "Contact", path: "/contact", sort_order: 6, is_active: true },
      ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setSearchOpen(false);
      setMobileMenuOpen(false);
      router.push(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const isHomePage = pathname === "/";
  const isTransparent = isHomePage && !isScrolled && !searchOpen;

  return (
    <>
      {/* Main Sticky/Transparent Navbar */}
      <header
        className={`${
          isHomePage ? "fixed top-0 left-0 right-0" : "sticky top-0"
        } z-40 w-full transition-all duration-300 ${
          isTransparent
            ? "bg-transparent border-b-0 py-3"
            : "bg-white shadow-sm border-b border-emerald-950/10 py-2.5"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex-shrink-0 py-0.5 sm:py-1 ml-0 sm:ml-4 lg:ml-6">
              <div className="sm:hidden">
                <Logo
                  variant={isTransparent ? "light" : "dark"}
                  height={44}
                  logoUrl={settings.logo_url}
                />
              </div>
              <div className="hidden sm:block">
                <Logo
                  variant={isTransparent ? "light" : "dark"}
                  height={54}
                  logoUrl={settings.logo_url}
                />
              </div>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
              {navLinks.map((item) => {
                const isActive =
                  pathname === item.path || (item.path !== "/" && pathname.startsWith(item.path));
                return (
                  <Link
                    key={item.id}
                    href={item.path}
                    className={`text-[13px] tracking-wide transition-colors relative py-1 ${
                      isTransparent
                        ? isActive
                          ? "text-white font-semibold"
                          : "text-white/85 hover:text-white"
                        : isActive
                          ? "text-[#0d3b27] font-semibold"
                          : "text-stone-600 hover:text-[#0d3b27]"
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span
                        className={`absolute bottom-0 left-0 w-full h-[1.5px] ${
                          isTransparent ? "bg-[#dfba73]" : "bg-[#0d3b27]"
                        }`}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right Action Buttons (Desktop: Icon-only search) */}
            <div className="hidden lg:flex items-center gap-3">
              <button
                type="button"
                onClick={() => setSearchOpen(!searchOpen)}
                aria-expanded={searchOpen}
                aria-label={searchOpen ? "Close search" : "Search products"}
                className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 ${
                  searchOpen
                    ? "bg-[#0d3b27] text-white border-[#0d3b27] shadow-sm"
                    : isTransparent
                      ? "bg-white/15 text-white border-white/30 hover:bg-white/25 backdrop-blur-xs"
                      : "bg-white text-[#0d3b27] border-[#0d3b27]/20 hover:border-[#0d3b27] hover:bg-emerald-50/60"
                }`}
              >
                {searchOpen ? <X className="w-4 h-4" /> : <Search className="w-4 h-4" />}
              </button>
            </div>

            {/* Mobile Header Actions (Icon-only search + Clean editorial menu trigger) */}
            <div className="flex lg:hidden items-center gap-2.5">
              <button
                type="button"
                onClick={() => setSearchOpen(!searchOpen)}
                aria-expanded={searchOpen}
                aria-label={searchOpen ? "Close search" : "Search products"}
                className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all duration-200 active:scale-95 ${
                  searchOpen
                    ? "bg-[#0d3b27] text-white border-[#0d3b27]"
                    : isTransparent
                      ? "bg-white/15 text-white border-white/30 hover:bg-white/25 backdrop-blur-xs"
                      : "bg-white text-[#0d3b27] border-[#0d3b27]/25 hover:bg-emerald-50"
                }`}
              >
                {searchOpen ? <X className="w-4 h-4" /> : <Search className="w-4 h-4" />}
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`w-9 h-9 flex items-center justify-center rounded-lg border active:scale-95 transition-all ${
                  isTransparent
                    ? "text-white border-white/30 bg-white/15 hover:bg-white/25 backdrop-blur-xs"
                    : "text-[#0d3b27] border-[#0d3b27]/20 bg-white hover:bg-emerald-50"
                }`}
                aria-label="Toggle Menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Simple, Minimalist Search Dropdown Bar */}
          {searchOpen && (
            <div className="pt-3 pb-2 border-t border-stone-200/70 mt-2.5 animate-in fade-in slide-in-from-top-1 duration-150">
              <div className="max-w-xl mx-auto">
                <form
                  onSubmit={handleSearchSubmit}
                  className="relative flex items-center bg-[#fcfbf7] border border-stone-200/90 rounded-full px-4 py-1.5 shadow-2xs focus-within:border-[#0d3b27] focus-within:bg-white transition-all"
                >
                  <Search className="w-4 h-4 text-stone-400 flex-shrink-0" />
                  <input
                    type="text"
                    placeholder="Search remedies or symptoms..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full px-3 py-1.5 text-base sm:text-sm bg-transparent text-[#0d3b27] placeholder:text-stone-400 focus:outline-none"
                    autoFocus
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      aria-label="Clear search"
                      className="p-1.5 text-stone-400 hover:text-[#0d3b27] transition-colors"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                  <button
                    type="submit"
                    aria-label="Search"
                    className="w-8 h-8 rounded-full bg-[#0d3b27] hover:bg-[#165b33] text-white flex items-center justify-center flex-shrink-0 transition-colors"
                  >
                    <Search className="w-3.5 h-3.5" />
                  </button>
                </form>

                {/* Minimal Live Results (only shown while typing) */}
                {trimmedQuery && (
                  <div className="mt-2 bg-white border border-stone-200/80 rounded-2xl shadow-lg overflow-hidden divide-y divide-stone-100">
                    {matchedProducts.length > 0 ? (
                      matchedProducts.map((prod) => (
                        <Link
                          key={prod.id}
                          href={`/products/${prod.slug}`}
                          onClick={() => setSearchOpen(false)}
                          className="flex items-center gap-3 px-4 py-2.5 hover:bg-stone-50 transition-colors group"
                        >
                          <div className="relative w-9 h-9 rounded-lg bg-[#fcfbf7] border border-stone-100 flex-shrink-0 overflow-hidden">
                            <Image
                              src={prod.main_image || "/images/products/herbal-hair-oil.jpg"}
                              alt={prod.name}
                              fill
                              className="object-contain p-1"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-[#0d3b27] truncate">
                              {prod.name}
                            </p>
                            {prod.categoryName && (
                              <span className="text-[11px] text-stone-400 block truncate">
                                {prod.categoryName}
                              </span>
                            )}
                          </div>
                          <ArrowUpRight className="w-4 h-4 text-stone-300 group-hover:text-[#0d3b27] transition-colors" />
                        </Link>
                      ))
                    ) : (
                      <div className="px-4 py-3 text-xs text-stone-500 text-center">
                        No products found for &ldquo;{searchQuery.trim()}&rdquo;
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Full-Screen Editorial Mobile Navigation Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden bg-[#0d3b27] text-white flex flex-col justify-between animate-in fade-in duration-200">
          {/* Top Bar */}
          <div className="px-4 py-3.5 border-b border-white/10 flex items-center justify-between">
            <Logo variant="light" height={44} logoUrl={settings.logo_url} />
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
              aria-label="Close Menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Editorial Navigation Links */}
          <div className="flex-1 overflow-y-auto px-6 py-8 flex flex-col justify-between">
            <nav className="space-y-1">
              {navLinks.map((item) => {
                const isActive =
                  pathname === item.path || (item.path !== "/" && pathname.startsWith(item.path));
                return (
                  <Link
                    key={item.id}
                    href={item.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between py-3.5 border-b border-white/10 font-serif-ayur text-2xl transition-colors ${
                      isActive ? "text-[#dfba73]" : "text-white/90 hover:text-white"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-5 h-5 text-white/50" />
                  </Link>
                );
              })}

              <a
                href={getWhatsAppLink(
                  settings.whatsapp_number,
                  "Hello Doctor, I would like to consult regarding my health concern."
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between py-3.5 border-b border-white/10 font-serif-ayur text-2xl text-[#dfba73] hover:text-white transition-colors"
              >
                <span>Chat with Doctor</span>
                <ArrowUpRight className="w-5 h-5 text-[#dfba73]" />
              </a>
            </nav>

            {/* Mobile Search Inside Menu */}
            <div className="pt-6">
              <form onSubmit={handleSearchSubmit} className="relative flex items-center">
                <input
                  type="text"
                  placeholder="Search remedies or symptoms..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-4 pr-12 py-3 text-base sm:text-sm bg-white/10 border border-white/20 rounded-full text-white placeholder:text-white/50 focus:outline-none focus:border-white/50"
                />
                <button
                  type="submit"
                  aria-label="Search"
                  className="absolute right-1.5 w-8 h-8 rounded-full bg-white text-[#0d3b27] flex items-center justify-center"
                >
                  <Search className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>

          {/* Bottom Editorial Tagline */}
          <div className="px-6 py-5 border-t border-white/10 bg-[#072213]/60 text-xs text-emerald-200/75 flex items-center justify-between">
            <span>Traditional care. Right at home.</span>
            <span className="uppercase tracking-widest text-[10px] text-[#dfba73]">Manjeri, Kerala</span>
          </div>
        </div>
      )}
    </>
  );
}
