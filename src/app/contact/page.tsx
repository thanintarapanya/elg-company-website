"use client";

import { motion, Variants } from "framer-motion";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function ContactPage() {
  const { t } = useLanguage();

  return (
    <main className="min-h-screen pt-24 pb-12 max-w-7xl mx-auto px-6 lg:px-12">
      {/* Hero Section */}
      <motion.section
        className="py-16 lg:py-24 max-w-4xl"
        variants={staggerContainer}
        initial="hidden"
        animate="show"
      >
        <motion.h1
          className="text-5xl lg:text-7xl font-headline leading-tight text-on-surface mb-6"
          variants={fadeUp}
        >
          {t.contact_title}
        </motion.h1>
        <motion.p
          className="text-xl lg:text-2xl font-body text-on-surface-variant font-light leading-relaxed max-w-2xl"
          variants={fadeUp}
        >
          {t.contact_subtitle}
        </motion.p>
      </motion.section>

      {/* Project Intake Form & Visual (Bento Style) */}
      <section className="pb-24 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <motion.div
          className="lg:col-span-8 bg-surface-container-low p-8 lg:p-12 rounded-2xl border border-outline-variant/40 shadow-sm"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="block text-xs uppercase tracking-widest font-bold text-on-surface-variant">
                  {t.contact_form_name}
                </label>
                <input
                  className="w-full bg-white border border-outline-variant/50 focus:border-primary focus:ring-1 focus:ring-primary rounded-xl p-4 text-on-surface font-body outline-none transition-all"
                  placeholder="John Doe"
                  type="text"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="block text-xs uppercase tracking-widest font-bold text-on-surface-variant">
                  {t.contact_form_company}
                </label>
                <input
                  className="w-full bg-white border border-outline-variant/50 focus:border-primary focus:ring-1 focus:ring-primary rounded-xl p-4 text-on-surface font-body outline-none transition-all"
                  placeholder="Acme Engineering"
                  type="text"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="block text-xs uppercase tracking-widest font-bold text-on-surface-variant">
                  {t.contact_form_email}
                </label>
                <input
                  className="w-full bg-white border border-outline-variant/50 focus:border-primary focus:ring-1 focus:ring-primary rounded-xl p-4 text-on-surface font-body outline-none transition-all"
                  placeholder="john@acme.com"
                  type="email"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="block text-xs uppercase tracking-widest font-bold text-on-surface-variant">
                  {t.contact_form_industry}
                </label>
                <select className="w-full bg-white border border-outline-variant/50 focus:border-primary focus:ring-1 focus:ring-primary rounded-xl p-4 text-on-surface font-body outline-none transition-all appearance-none cursor-pointer">
                  <option>{t.contact_ind_auto}</option>
                  <option>{t.contact_ind_iot}</option>
                  <option>{t.contact_ind_consumer}</option>
                  <option>{t.contact_ind_medical}</option>
                  <option>{t.contact_ind_agri}</option>
                  <option>{t.contact_ind_smarthome}</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-xs uppercase tracking-widest font-bold text-on-surface-variant">
                {t.contact_form_desc}
              </label>
              <textarea
                className="w-full bg-white border border-outline-variant/50 focus:border-primary focus:ring-1 focus:ring-primary rounded-xl p-4 text-on-surface font-body outline-none transition-all resize-y"
                placeholder={t.contact_form_desc_placeholder}
                rows={5}
                required
              />
            </div>

            <div className="space-y-4">
              <label className="block text-xs uppercase tracking-widest font-bold text-on-surface-variant">
                {t.contact_form_budget}
              </label>
              <div className="flex flex-wrap gap-4">
                {["$10k – $25k", "$25k – $100k", "$100k+"].map((range, i) => (
                  <label
                    key={range}
                    className="flex items-center gap-2 px-5 py-3 rounded-xl border border-outline-variant/50 cursor-pointer hover:border-primary hover:bg-primary/5 transition-all text-sm font-bold text-on-surface bg-white shadow-sm"
                  >
                    <input
                      className="text-primary focus:ring-primary w-4 h-4 accent-primary"
                      name="budget"
                      type="radio"
                      defaultChecked={i === 1}
                    />
                    {range}
                  </label>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-outline-variant/30">
              <button
                className="w-full md:w-auto bg-primary text-white px-10 py-4 rounded-xl font-bold font-body text-lg hover:shadow-lg hover:shadow-primary/20 active:scale-95 transition-all"
                type="submit"
              >
                {t.contact_form_submit}
              </button>
            </div>
          </form>
        </motion.div>

        {/* Side Accent / Visual */}
        <motion.div
          className="lg:col-span-4 hidden lg:block"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <div className="h-full w-full rounded-2xl overflow-hidden relative group">
            <img
              alt="Embedded Systems Circuitry"
              className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
              src="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2670&auto=format&fit=crop"
            />
            <div className="absolute inset-0 bg-primary/10 mix-blend-multiply transition-opacity duration-700 group-hover:opacity-0" />
            <div className="absolute inset-0 border border-outline-variant/20 rounded-2xl pointer-events-none" />
          </div>
        </motion.div>
      </section>

      {/* Direct Contact & Offices */}
      <motion.section
        className="py-24 border-t border-outline-variant/40 grid grid-cols-1 lg:grid-cols-2 gap-16"
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
      >
        {/* Left: Direct Contact */}
        <div className="space-y-16">
          <div>
            <h2 className="text-4xl font-headline text-on-surface mb-10">{t.contact_direct_title}</h2>
            <div className="space-y-8">
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <span className="material-symbols-outlined text-2xl">mail</span>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest font-bold text-on-surface-variant mb-1">
                    {t.contact_inquiries_label}
                  </p>
                  <a
                    className="text-2xl font-body text-on-surface hover:text-primary transition-colors font-medium"
                    href="mailto:solutions@elg-th.com"
                  >
                    solutions@elg-th.com
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-white transition-colors duration-300">
                  <span className="material-symbols-outlined text-2xl">call</span>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest font-bold text-on-surface-variant mb-1">
                    {t.contact_support_label}
                  </p>
                  <a
                    className="text-2xl font-body text-on-surface hover:text-secondary transition-colors font-medium"
                    href="tel:+6621234567"
                  >
                    +66 (0) 2 123 4567
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-widest font-bold text-on-surface-variant mb-6">
              {t.contact_social_label}
            </h3>
            <div className="flex flex-wrap gap-8 font-body font-bold text-on-surface">
              {["LinkedIn", "GitHub", "Medium"].map((platform) => (
                <Link
                  key={platform}
                  href="#"
                  className="hover:text-primary transition-colors flex items-center gap-2 group"
                >
                  <span className="w-8 h-[2px] bg-outline-variant group-hover:bg-primary transition-all" />
                  {platform}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Office & Map */}
        <div className="space-y-10">
          <div>
            <h2 className="text-4xl font-headline text-on-surface mb-10">{t.contact_hq_title}</h2>
            <div className="flex items-start gap-6">
              <div className="w-14 h-14 rounded-2xl bg-surface-container-high flex items-center justify-center text-on-surface shrink-0 border border-outline-variant/30">
                <span className="material-symbols-outlined text-2xl">location_on</span>
              </div>
              <div>
                <p className="text-xl font-body text-on-surface leading-relaxed font-medium whitespace-pre-line">
                  {t.contact_hq_address}
                </p>
                <p className="text-on-surface-variant text-sm mt-3 font-bold uppercase tracking-wider">
                  {t.contact_hq_hours}
                </p>
              </div>
            </div>
          </div>

          <div className="aspect-video w-full rounded-2xl overflow-hidden border border-outline-variant/30 bg-surface-container-high relative group shadow-sm hover:shadow-xl transition-all duration-500">
            <div className="absolute inset-0 flex items-center justify-center opacity-40 group-hover:opacity-20 transition-opacity">
              <span className="material-symbols-outlined text-6xl">map</span>
            </div>
            <img
              alt="Bangkok Cityscape Map Backdrop"
              className="w-full h-full object-cover mix-blend-multiply opacity-20 filter grayscale transition-all duration-700 group-hover:scale-105 group-hover:opacity-40"
              src="https://images.unsplash.com/photo-1583301286816-f4f05e1e8b25?q=80&w=2670&auto=format&fit=crop"
            />
            {/* Map Pin */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
              <div className="w-4 h-4 bg-primary rounded-full shadow-[0_0_0_4px_rgba(194,101,42,0.2)] animate-pulse" />
              <div className="mt-2 bg-white px-3 py-1 rounded shadow text-xs font-bold text-primary">ELG HQ</div>
            </div>
          </div>
        </div>
      </motion.section>
    </main>
  );
}
