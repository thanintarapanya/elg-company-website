"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const { lang, setLang, t } = useLanguage();

  const NAV_LINKS = [
    { name: t.nav_services, href: "/services" },
    { name: t.nav_showcase, href: "/showcase" },
    { name: t.nav_products, href: "/products" },
    { name: t.nav_academy, href: "/academy" },
    { name: t.nav_blog, href: "/blog" },
    { name: t.nav_contact, href: "/contact" },
  ];

  return (
    <>
      <header className="bg-surface/95 backdrop-blur-md sticky top-0 z-50 border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-6 h-[60px] flex items-center justify-between gap-8">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
            <span className="w-7 h-7 bg-primary rounded-md flex items-center justify-center text-white font-headline font-bold text-xs shadow-sm group-hover:scale-110 transition-transform">
              E
            </span>
            <span className="font-headline font-bold text-on-surface text-base tracking-tight leading-none">
              Embedded Linux Group
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex flex-1 justify-center items-center gap-0.5">
            {NAV_LINKS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative px-3.5 py-2 text-sm font-medium transition-colors duration-150 rounded-lg ${
                    isActive
                      ? "text-primary"
                      : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container"
                  }`}
                >
                  {item.name}
                  {isActive && (
                    <span className="absolute bottom-1 left-3.5 right-3.5 h-0.5 bg-primary rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right: lang + CTA */}
          <div className="hidden md:flex shrink-0 items-center gap-4">
            <div className="flex items-center gap-0">
              <button
                onClick={() => setLang("en")}
                className={`px-2 py-1 text-xs font-bold transition-colors ${
                  lang === "en" ? "text-primary" : "text-on-surface-variant hover:text-on-surface"
                }`}
              >
                EN
              </button>
              <span className="text-outline-variant text-xs select-none">/</span>
              <button
                onClick={() => setLang("th")}
                className={`px-2 py-1 text-xs font-bold transition-colors ${
                  lang === "th" ? "text-primary" : "text-on-surface-variant hover:text-on-surface"
                }`}
              >
                TH
              </button>
            </div>
            <Link
              href="/contact"
              className="bg-primary text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-tertiary active:scale-95 transition-all shadow-sm whitespace-nowrap"
            >
              {t.nav_quote}
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-on-surface flex items-center"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            <span className="material-symbols-outlined text-[28px]">{isOpen ? "close" : "menu"}</span>
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden bg-surface border-b border-outline-variant overflow-hidden"
            >
              <nav className="flex flex-col px-4 py-3 gap-0.5">
                {NAV_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`py-3 px-4 rounded-xl font-medium text-base transition-colors ${
                      pathname === item.href
                        ? "text-primary bg-primary-fixed"
                        : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container"
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
                <div className="flex items-center gap-1 px-4 py-2 mt-1">
                  <span className="text-xs text-on-surface-variant font-medium mr-1">Language:</span>
                  <button
                    onClick={() => setLang("en")}
                    className={`px-2 py-0.5 rounded text-xs font-bold transition-colors ${lang === "en" ? "text-primary" : "text-on-surface-variant"}`}
                  >
                    EN
                  </button>
                  <span className="text-outline-variant text-xs">/</span>
                  <button
                    onClick={() => setLang("th")}
                    className={`px-2 py-0.5 rounded text-xs font-bold transition-colors ${lang === "th" ? "text-primary" : "text-on-surface-variant"}`}
                  >
                    TH
                  </button>
                </div>
                <div className="px-4 pt-2 pb-3 mt-1 border-t border-outline-variant">
                  <Link
                    href="/contact"
                    onClick={() => setIsOpen(false)}
                    className="bg-primary text-white px-5 py-3 rounded-xl font-semibold hover:bg-tertiary transition-all text-center block shadow-sm"
                  >
                    {t.nav_quote}
                  </Link>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
