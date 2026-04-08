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
      <header className="bg-background/80 backdrop-blur-md sticky top-0 z-50 border-b border-outline-variant/30">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="text-2xl font-headline italic text-primary shrink-0">
            Embedded Linux Group
          </Link>
          <nav className="hidden md:flex flex-1 justify-center items-center space-x-10">
            {NAV_LINKS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`${
                    isActive ? "text-primary font-bold" : "text-on-surface-variant font-medium"
                  } hover:text-primary transition-colors duration-200`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>
          <div className="hidden md:flex shrink-0 items-center gap-3">
            {/* Language Toggle */}
            <div className="flex items-center bg-surface-container rounded-full p-1 border border-outline-variant/30">
              <button
                onClick={() => setLang("en")}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all duration-200 ${
                  lang === "en"
                    ? "bg-primary text-on-primary shadow-sm"
                    : "text-on-surface-variant hover:text-on-surface"
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLang("th")}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all duration-200 ${
                  lang === "th"
                    ? "bg-primary text-on-primary shadow-sm"
                    : "text-on-surface-variant hover:text-on-surface"
                }`}
              >
                TH
              </button>
            </div>
            <Link href="/contact" className="bg-primary text-on-primary px-5 py-2 rounded-lg font-medium hover:opacity-90 active:scale-95 transition-all text-sm shadow-md whitespace-nowrap">
              {t.nav_quote}
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-on-surface flex items-center"
            onClick={() => setIsOpen(!isOpen)}
          >
            <span className="material-symbols-outlined text-3xl">
              {isOpen ? "close" : "menu"}
            </span>
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-background border-b border-outline-variant/30 overflow-hidden"
            >
              <nav className="flex flex-col px-6 py-4 space-y-4">
                {NAV_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="text-on-surface-variant font-medium text-lg hover:text-primary transition-colors"
                  >
                    {item.name}
                  </Link>
                ))}
                {/* Language toggle in mobile */}
                <div className="flex items-center gap-2 pt-2">
                  <span className="text-xs text-on-surface-variant font-bold uppercase tracking-widest">Language:</span>
                  <div className="flex items-center bg-surface-container rounded-full p-1 border border-outline-variant/30">
                    <button
                      onClick={() => setLang("en")}
                      className={`px-3 py-1 rounded-full text-xs font-bold transition-all duration-200 ${
                        lang === "en"
                          ? "bg-primary text-on-primary shadow-sm"
                          : "text-on-surface-variant"
                      }`}
                    >
                      EN
                    </button>
                    <button
                      onClick={() => setLang("th")}
                      className={`px-3 py-1 rounded-full text-xs font-bold transition-all duration-200 ${
                        lang === "th"
                          ? "bg-primary text-on-primary shadow-sm"
                          : "text-on-surface-variant"
                      }`}
                    >
                      TH
                    </button>
                  </div>
                </div>
                <div className="pt-4 border-t border-outline-variant/20">
                  <Link
                    href="/contact"
                    onClick={() => setIsOpen(false)}
                    className="bg-primary text-on-primary px-5 py-3 rounded-lg font-medium hover:opacity-90 transition-all text-center block shadow-md"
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
