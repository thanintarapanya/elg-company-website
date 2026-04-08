"use client";

import Link from "next/link";
import { motion, Variants } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function ServicesPage() {
  const { t } = useLanguage();

  return (
    <main className="pt-32 pb-24">
      {/* Hero Section */}
      <motion.section
        className="max-w-7xl mx-auto px-6 mb-32"
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div variants={fadeUp}>
            <span className="text-primary font-semibold tracking-widest text-xs uppercase mb-4 block">
              {t.services_hero_label}
            </span>
            <h1 className="text-5xl md:text-7xl font-headline italic leading-[1.1] text-on-surface mb-8 whitespace-pre-line">
              {t.services_hero_title}
            </h1>
            <p className="text-xl text-on-surface-variant max-w-lg leading-relaxed font-body">
              {t.services_hero_desc}
            </p>
          </motion.div>
          <motion.div variants={fadeUp} className="relative h-[300px] md:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
            <img
              alt="Macro view of a gold-plated circuit board"
              className="w-full h-full object-cover"
              src="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2670&auto=format&fit=crop"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent" />
          </motion.div>
        </div>
      </motion.section>

      {/* Services Grid — Bento Style */}
      <motion.section
        className="max-w-7xl mx-auto px-6"
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* 01 Embedded Linux & RTOS */}
          <motion.div
            variants={fadeUp}
            className="md:col-span-7 bg-surface-container-low p-10 md:p-12 rounded-2xl group hover:shadow-xl transition-all duration-500 border border-outline-variant/30 flex flex-col justify-between"
          >
            <div>
              <span className="material-symbols-outlined text-4xl text-primary mb-8 block">memory</span>
              <h2 className="text-3xl md:text-4xl font-headline mb-6">{t.services_s1_title}</h2>
              <p className="text-on-surface-variant font-body mb-8 max-w-md leading-relaxed">
                {t.services_s1_desc}
              </p>
              <ul className="space-y-3 border-t border-outline-variant/40 pt-8 font-body text-sm text-on-surface mb-10">
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                  {t.services_s1_f1}
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                  {t.services_s1_f2}
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                  {t.services_s1_f3}
                </li>
              </ul>
            </div>
            <Link href="/showcase" className="inline-flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all group/link w-fit">
              {t.services_s1_cta} <span className="material-symbols-outlined text-xl">arrow_forward</span>
            </Link>
          </motion.div>

          {/* 02 Edge AI */}
          <motion.div
            variants={fadeUp}
            className="md:col-span-5 bg-tertiary-container/5 p-10 md:p-12 rounded-2xl border border-tertiary-container/20 flex flex-col"
          >
            <span className="material-symbols-outlined text-4xl text-tertiary mb-8 block">psychology</span>
            <h2 className="text-3xl md:text-4xl font-headline mb-6">{t.services_s2_title}</h2>
            <p className="text-on-surface-variant font-body mb-8 leading-relaxed">
              {t.services_s2_desc}
            </p>
            <div className="aspect-video bg-surface-container rounded-lg mb-10 overflow-hidden">
              <img
                alt="Abstract neural network pathways"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                src="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1000&auto=format&fit=crop"
              />
            </div>
            <div className="mt-auto">
              <Link href="/products" className="inline-flex items-center gap-2 text-tertiary font-bold hover:gap-3 transition-all w-fit">
                {t.services_s2_cta} <span className="material-symbols-outlined text-xl">arrow_forward</span>
              </Link>
            </div>
          </motion.div>

          {/* 03 Software Development & UX/UI */}
          <motion.div
            variants={fadeUp}
            className="md:col-span-12 bg-surface-container-high p-10 lg:p-16 rounded-2xl border border-outline-variant/30 flex flex-col lg:flex-row gap-12 items-center"
          >
            <div className="lg:w-1/2">
              <span className="material-symbols-outlined text-4xl text-primary mb-8 block">edit_note</span>
              <h2 className="text-4xl md:text-5xl font-headline italic mb-8 leading-tight text-on-surface">
                {t.services_s3_title}
              </h2>
              <p className="text-on-surface-variant font-body mb-8 text-lg leading-relaxed max-w-xl">
                {t.services_s3_desc}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8 mb-10">
                {[
                  t.services_s3_f1,
                  t.services_s3_f2,
                  t.services_s3_f3,
                  t.services_s3_f4,
                ].map((feat) => (
                  <div key={feat} className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary">check_circle</span>
                    <span className="font-body font-medium text-on-surface">{feat}</span>
                  </div>
                ))}
              </div>
              <Link href="/showcase" className="inline-flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all w-fit">
                {t.services_s3_cta} <span className="material-symbols-outlined text-xl">arrow_forward</span>
              </Link>
            </div>
            <div className="lg:w-1/2 w-full">
              <div className="relative rounded-xl overflow-hidden shadow-2xl bg-surface-container-high aspect-[16/9] flex items-center justify-center border border-outline-variant/40">
                <img
                  alt="Software Development"
                  className="w-full h-full object-cover opacity-90 transition-transform hover:scale-105 duration-1000"
                  src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2670&auto=format&fit=crop"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 to-transparent" />
              </div>
            </div>
          </motion.div>

          {/* 04 Hardware Design */}
          <motion.div
            variants={fadeUp}
            className="md:col-span-5 bg-surface-container-high p-10 md:p-12 rounded-2xl border border-outline-variant/50 flex flex-col justify-between"
          >
            <div>
              <span className="material-symbols-outlined text-4xl text-primary mb-8 block">developer_board</span>
              <h2 className="text-3xl md:text-4xl font-headline mb-6">{t.services_s4_title}</h2>
              <p className="text-on-surface-variant font-body mb-8 leading-relaxed">
                {t.services_s4_desc}
              </p>
              <div className="flex gap-4 mb-10">
                <span className="px-4 py-2 bg-surface-container-lowest rounded-full text-xs font-semibold uppercase tracking-wider text-secondary">
                  {t.services_s4_tag1}
                </span>
                <span className="px-4 py-2 bg-surface-container-lowest rounded-full text-xs font-semibold uppercase tracking-wider text-secondary">
                  {t.services_s4_tag2}
                </span>
              </div>
            </div>
            <Link href="/showcase" className="inline-flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all w-fit">
              {t.services_s4_cta} <span className="material-symbols-outlined text-xl">arrow_forward</span>
            </Link>
          </motion.div>

          {/* 05 IoT & Digital Twin */}
          <motion.div
            variants={fadeUp}
            className="md:col-span-7 bg-on-surface text-surface p-10 md:p-12 rounded-2xl flex flex-col justify-between relative overflow-hidden"
          >
            <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-primary/20 blur-3xl rounded-full pointer-events-none" />
            <div className="relative z-10">
              <span className="material-symbols-outlined text-4xl text-primary-fixed-dim mb-8 block">hub</span>
              <h2 className="text-3xl md:text-4xl font-headline mb-6 text-surface">{t.services_s5_title}</h2>
              <p className="text-secondary-fixed-dim font-body mb-8 max-w-xl leading-relaxed">
                {t.services_s5_desc}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
                <div className="p-4 rounded-xl bg-surface/5 border border-surface/10 text-center backdrop-blur-sm">
                  <span className="block text-2xl font-bold mb-1">99.9%</span>
                  <span className="text-[10px] uppercase tracking-widest text-secondary-fixed-dim">{t.services_s5_stat1}</span>
                </div>
                <div className="p-4 rounded-xl bg-surface/5 border border-surface/10 text-center backdrop-blur-sm">
                  <span className="block text-2xl font-bold mb-1">256-bit</span>
                  <span className="text-[10px] uppercase tracking-widest text-secondary-fixed-dim">{t.services_s5_stat2}</span>
                </div>
                <div className="p-4 rounded-xl bg-surface/5 border border-surface/10 text-center backdrop-blur-sm">
                  <span className="block text-2xl font-bold mb-1">0ms</span>
                  <span className="text-[10px] uppercase tracking-widest text-secondary-fixed-dim">{t.services_s5_stat3}</span>
                </div>
              </div>
            </div>
            <Link href="/products" className="inline-flex items-center gap-2 text-primary-fixed-dim font-bold hover:gap-3 transition-all w-fit relative z-10">
              {t.services_s5_cta} <span className="material-symbols-outlined text-xl">arrow_forward</span>
            </Link>
          </motion.div>
        </div>
      </motion.section>

      {/* Process / Methodology Section */}
      <motion.section
        className="max-w-7xl mx-auto px-6 mt-48"
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
      >
        <motion.div variants={fadeUp} className="text-center mb-24">
          <h2 className="text-4xl md:text-5xl font-headline italic mb-4">{t.services_method_title}</h2>
          <div className="w-24 h-px bg-primary mx-auto" />
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12">
          {[
            { step: "01", title: t.services_step1_title, desc: t.services_step1_desc },
            { step: "02", title: t.services_step2_title, desc: t.services_step2_desc },
            { step: "03", title: t.services_step3_title, desc: t.services_step3_desc },
            { step: "04", title: t.services_step4_title, desc: t.services_step4_desc },
          ].map((item) => (
            <motion.div key={item.step} variants={fadeUp} className="space-y-6">
              <span className="text-6xl font-headline text-surface-container-highest">{item.step}</span>
              <h3 className="text-xl font-bold font-body">{item.title}</h3>
              <p className="text-on-surface-variant font-body leading-relaxed text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        className="max-w-7xl mx-auto px_6 mt-48 px-6"
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="bg-primary-fixed rounded-3xl p-10 md:p-16 relative overflow-hidden shadow-2xl">
          <div className="absolute -right-24 -top-24 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-headline italic text-on-primary-fixed mb-8 leading-tight">
              {t.services_cta_title}
            </h2>
            <p className="text-on-primary-fixed-variant font-body mb-12 text-lg">
              {t.services_cta_desc}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="bg-primary text-on-primary px-8 md:px-10 py-4 rounded-xl font-bold text-lg hover:brightness-110 active:scale-95 transition-all shadow-lg shadow-primary/20 text-center"
              >
                {t.services_cta_btn1}
              </Link>
              <Link
                href="/showcase"
                className="border border-on-primary-fixed-variant text-on-primary-fixed-variant px-8 md:px-10 py-4 rounded-xl font-bold text-lg hover:bg-on-primary-fixed/5 active:scale-95 transition-all text-center"
              >
                {t.services_cta_btn2}
              </Link>
            </div>
          </div>
        </div>
      </motion.section>
    </main>
  );
}
