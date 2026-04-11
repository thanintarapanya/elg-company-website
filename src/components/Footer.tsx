"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-surface border-t border-outline-variant mt-auto">
      {/* Orange top bar */}
      <div className="h-[3px] bg-primary w-full" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Main footer content */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand column */}
          <div className="md:col-span-4">
            <Link href="/" className="flex items-center gap-2.5 mb-5 w-fit group">
              <span className="w-7 h-7 bg-primary rounded-md flex items-center justify-center text-white font-headline font-bold text-xs group-hover:scale-110 transition-transform shadow-sm">
                E
              </span>
              <span className="font-headline font-bold text-on-surface text-base tracking-tight">
                Embedded Linux Group
              </span>
            </Link>
            <p className="text-on-surface-variant text-sm leading-relaxed max-w-[280px] mb-6">
              {t.footer_tagline}
            </p>
            <div className="flex items-center gap-3">
              <Link
                href="#"
                className="w-8 h-8 rounded-lg bg-surface-container border border-outline-variant flex items-center justify-center text-on-surface-variant hover:text-primary hover:border-primary transition-colors"
                aria-label="LinkedIn"
              >
                <span className="material-symbols-outlined text-base">language</span>
              </Link>
              <Link
                href="#"
                className="w-8 h-8 rounded-lg bg-surface-container border border-outline-variant flex items-center justify-center text-on-surface-variant hover:text-primary hover:border-primary transition-colors"
                aria-label="GitHub"
              >
                <span className="material-symbols-outlined text-base">code</span>
              </Link>
            </div>
          </div>

          {/* Spacer */}
          <div className="hidden md:block md:col-span-1" />

          {/* Nav columns */}
          <div className="md:col-span-2">
            <h4 className="font-bold text-on-surface text-[11px] uppercase tracking-[0.12em] mb-5">
              Expertise
            </h4>
            <div className="flex flex-col gap-3">
              <Link href="/services" className="text-on-surface-variant text-sm hover:text-primary transition-colors">
                {t.footer_services}
              </Link>
              <Link href="/showcase" className="text-on-surface-variant text-sm hover:text-primary transition-colors">
                {t.footer_showcase}
              </Link>
              <Link href="/products" className="text-on-surface-variant text-sm hover:text-primary transition-colors">
                {t.footer_products}
              </Link>
            </div>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-bold text-on-surface text-[11px] uppercase tracking-[0.12em] mb-5">
              Resources
            </h4>
            <div className="flex flex-col gap-3">
              <Link href="/academy" className="text-on-surface-variant text-sm hover:text-primary transition-colors">
                {t.footer_academy}
              </Link>
              <Link href="/blog" className="text-on-surface-variant text-sm hover:text-primary transition-colors">
                {t.footer_blog}
              </Link>
            </div>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-bold text-on-surface text-[11px] uppercase tracking-[0.12em] mb-5">
              Connect
            </h4>
            <div className="flex flex-col gap-3">
              <Link href="/contact" className="text-on-surface-variant text-sm hover:text-primary transition-colors">
                {t.footer_contact}
              </Link>
              <Link href="#" className="text-on-surface-variant text-sm hover:text-primary transition-colors">
                LinkedIn
              </Link>
              <Link href="#" className="text-on-surface-variant text-sm hover:text-primary transition-colors">
                GitHub
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-6 border-t border-outline-variant flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-outline text-xs">
            © 2025 Embedded Linux Group Co., Ltd. — {t.footer_rights}
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-xs text-outline hover:text-on-surface transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="text-xs text-outline hover:text-on-surface transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
