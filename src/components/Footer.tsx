"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="bg-background py-24 border-t border-outline-variant/20 mt-auto">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-16">
        <div className="col-span-1 md:col-span-1">
          <div className="text-2xl font-headline italic text-primary mb-8 drop-shadow-sm">
            Embedded Linux Group
          </div>
          <p className="text-on-surface-variant text-sm leading-relaxed max-w-xs">
            {t.footer_tagline}
          </p>
        </div>
        <div className="flex flex-col space-y-5">
          <h4 className="font-bold text-on-surface text-xs uppercase tracking-widest mb-2">
            Expertise
          </h4>
          <Link href="/services" className="text-on-surface-variant text-sm hover:text-primary transition-colors hover:translate-x-1 inline-block w-fit">
            {t.footer_services}
          </Link>
          <Link href="/showcase" className="text-on-surface-variant text-sm hover:text-primary transition-colors hover:translate-x-1 inline-block w-fit">
            {t.footer_showcase}
          </Link>
          <Link href="/products" className="text-on-surface-variant text-sm hover:text-primary transition-colors hover:translate-x-1 inline-block w-fit">
            {t.footer_products}
          </Link>
        </div>
        <div className="flex flex-col space-y-5">
          <h4 className="font-bold text-on-surface text-xs uppercase tracking-widest mb-2">
            Resources
          </h4>
          <Link href="/academy" className="text-on-surface-variant text-sm hover:text-primary transition-colors hover:translate-x-1 inline-block w-fit">
            {t.footer_academy}
          </Link>
          <Link href="/blog" className="text-on-surface-variant text-sm hover:text-primary transition-colors hover:translate-x-1 inline-block w-fit">
            {t.footer_blog}
          </Link>
        </div>
        <div className="flex flex-col space-y-5">
          <h4 className="font-bold text-on-surface text-xs uppercase tracking-widest mb-2">
            Connect
          </h4>
          <Link href="/contact" className="text-on-surface-variant text-sm hover:text-primary transition-colors hover:translate-x-1 inline-block w-fit">
            {t.footer_contact}
          </Link>
          <Link href="#" className="text-on-surface-variant text-sm hover:text-primary transition-colors hover:translate-x-1 inline-block w-fit">
            LinkedIn
          </Link>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 mt-24 pt-10 border-t border-outline-variant/10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-outline text-xs text-center md:text-left">
            © 2025 Embedded Linux Group Co., Ltd. — {t.footer_rights}
          </p>
          <div className="flex gap-8">
            <Link href="#" className="text-xs text-outline hover:text-on-surface transition-colors">Privacy Policy</Link>
            <Link href="#" className="text-xs text-outline hover:text-on-surface transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
