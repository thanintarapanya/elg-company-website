"use client";

import Link from "next/link";
import { motion, Variants } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const ARTICLES = [
  {
    id: "optimizing-linux-kernels-ai",
    categoryEN: "Intelligence",
    categoryTH: "ปัญญาประดิษฐ์",
    date: "Oct 12, 2024",
    titleEN: "Optimizing Linux Kernels for Low-Latency AI",
    titleTH: "การปรับแต่ง Linux Kernel สำหรับ AI เวลาตอบสนองต่ำ",
    excerptEN: "Techniques for minimizing context-switching overhead in real-time AI inference at the edge using custom kernel modules.",
    excerptTH: "เทคนิคในการลด overhead ของ context-switching ใน real-time AI inference ที่ edge ด้วย kernel module กำหนดเอง",
    img: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=2000&auto=format&fit=crop",
  },
  {
    id: "secure-iot-infrastructure",
    categoryEN: "Infrastructure",
    categoryTH: "โครงสร้างพื้นฐาน",
    date: "Oct 05, 2024",
    titleEN: "Building Secure IoT Infrastructure",
    titleTH: "การสร้างโครงสร้างพื้นฐาน IoT ที่ปลอดภัย",
    excerptEN: "Why hardware-rooted trust is the only path forward for the next generation of smart city and utility management.",
    excerptTH: "เหตุใด hardware-rooted trust จึงเป็นเส้นทางเดียวสำหรับการจัดการเมืองอัจฉริยะและสาธารณูปโภครุ่นต่อไป",
    img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2672&auto=format&fit=crop",
  },
  {
    id: "thermal-dynamics-computing",
    categoryEN: "Hardware",
    categoryTH: "ฮาร์ดแวร์",
    date: "Sep 28, 2024",
    titleEN: "Thermal Dynamics in High-Density Computing",
    titleTH: "พลศาสตร์ความร้อนในการประมวลผลความหนาแน่นสูง",
    excerptEN: "Managing heat dissipation in compact embedded environments without sacrificing performance reliability.",
    excerptTH: "การจัดการการระบายความร้อนในสภาพแวดล้อม embedded ขนาดกะทัดรัดโดยไม่สูญเสียประสิทธิภาพ",
    img: "https://images.unsplash.com/photo-1544256718-3bcf237f3974?q=80&w=2671&auto=format&fit=crop",
  },
];

const CURATED_SERIES = [
  {
    vol: "Vol. 01",
    titleEN: "The Edge Intelligence Report",
    titleTH: "รายงาน Edge Intelligence",
  },
  {
    vol: "Vol. 02",
    titleEN: "Silicon Sovereignty in 2025",
    titleTH: "Silicon Sovereignty ในปี 2025",
  },
  {
    vol: "Vol. 03",
    titleEN: "Post-Quantum Cryptography",
    titleTH: "Post-Quantum Cryptography",
  },
];

export default function BlogPage() {
  const { lang, t } = useLanguage();

  return (
    <main className="min-h-screen pt-24">
      {/* Editorial Hero Section */}
      <motion.section
        className="relative pt-20 pb-24 px-6 overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          <motion.div
            className="lg:col-span-8"
            variants={staggerContainer}
            initial="hidden"
            animate="show"
          >
            <motion.span variants={fadeUp} className="uppercase tracking-widest text-sm font-bold text-primary mb-6 block">
              {t.blog_label}
            </motion.span>
            <motion.h1 variants={fadeUp} className="text-5xl md:text-7xl font-headline leading-[1.1] text-on-surface mb-8">
              {lang === "en" ? (
                <>Technical Insights &amp; <br className="hidden md:block" />Engineering Leadership.</>
              ) : (
                <>ข้อมูลเชิงลึกทางเทคนิค <br className="hidden md:block" />&amp; ความเป็นผู้นำด้านวิศวกรรม</>
              )}
            </motion.h1>
            <motion.p variants={fadeUp} className="text-lg md:text-xl text-on-surface-variant max-w-2xl leading-relaxed font-body">
              {t.blog_subtitle}
            </motion.p>
          </motion.div>
          <motion.div
            className="lg:col-span-4 lg:text-right"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="inline-flex flex-col items-start lg:items-end gap-2 border-t border-outline-variant/30 pt-6 w-full">
              <span className="text-sm font-label text-secondary uppercase tracking-wider">{t.blog_last_updated}</span>
              <span className="text-lg font-medium font-headline italic">October 24, 2024</span>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Featured Article */}
      <motion.section
        className="px-6 py-12"
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="relative group bg-surface-container-low rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-2 shadow-sm hover:shadow-xl transition-shadow border border-outline-variant/30">
            <div className="aspect-[16/10] lg:aspect-auto overflow-hidden">
              <img
                alt={lang === "en" ? "The Future of RISC-V" : "อนาคตของ RISC-V"}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 group-hover:rotate-1"
                src="https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?q=80&w=2669&auto=format&fit=crop"
              />
            </div>
            <div className="p-8 md:p-16 flex flex-col justify-center">
              <div className="flex items-center gap-4 mb-6">
                <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold uppercase tracking-wider">
                  {lang === "en" ? "Architecture" : "สถาปัตยกรรม"}
                </span>
                <span className="text-sm text-secondary font-medium">12 {lang === "en" ? "min read" : "นาที"}</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-headline leading-tight mb-6 group-hover:text-primary transition-colors">
                {lang === "en"
                  ? "The Future of RISC-V in Embedded Systems"
                  : "อนาคตของ RISC-V ในระบบ Embedded"}
              </h2>
              <p className="text-lg text-on-surface-variant mb-8 leading-relaxed font-body">
                {lang === "en"
                  ? "A deep dive into how open-standard instruction set architectures are disrupting the proprietary landscape of industrial embedded computing."
                  : "การเจาะลึกว่าสถาปัตยกรรมชุดคำสั่งมาตรฐานเปิดกำลังเปลี่ยนแปลงภูมิทัศน์ของ embedded computing อุตสาหกรรมแบบ proprietary อย่างไร"}
              </p>
              <div className="mt-auto">
                <Link href="/blog/future-of-riscv" className="flex items-center gap-2 text-primary font-bold hover:gap-4 transition-all duration-300 w-fit">
                  {lang === "en" ? "Read Full Thesis" : "อ่านบทความเต็ม"}
                  <span className="material-symbols-outlined">arrow_forward</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Article Grid */}
      <section className="px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="flex justify-between items-end mb-12 border-b border-outline-variant/30 pb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-headline italic text-on-background">{t.blog_recent}</h3>
            <div className="flex gap-4">
              <button className="p-2 border border-outline-variant rounded-full text-primary bg-primary/5 transition-colors shadow-sm">
                <span className="material-symbols-outlined">grid_view</span>
              </button>
              <button className="p-2 text-secondary hover:text-primary transition-colors">
                <span className="material-symbols-outlined">list</span>
              </button>
            </div>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
          >
            {ARTICLES.map((article) => (
              <motion.article key={article.id} variants={fadeUp} className="flex flex-col group">
                <div className="aspect-[4/3] rounded-lg overflow-hidden mb-6 bg-surface-container-high border border-outline-variant/20 relative shadow-sm">
                  <img
                    alt={lang === "en" ? article.titleEN : article.titleTH}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                    src={article.img}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div className="flex items-center gap-3 mb-4 text-xs font-bold text-primary uppercase tracking-tighter">
                  <span>{lang === "en" ? article.categoryEN : article.categoryTH}</span>
                  <span className="w-1 h-1 bg-outline rounded-full"></span>
                  <span className="text-secondary font-medium">{article.date}</span>
                </div>
                <h4 className="text-2xl font-headline mb-4 group-hover:text-primary transition-colors leading-snug">
                  {lang === "en" ? article.titleEN : article.titleTH}
                </h4>
                <p className="text-on-surface-variant text-sm font-body leading-relaxed mb-6 line-clamp-3">
                  {lang === "en" ? article.excerptEN : article.excerptTH}
                </p>
                <Link
                  href={`/blog/${article.id}`}
                  className="mt-auto inline-flex items-center gap-1 text-sm font-bold border-b border-transparent hover:border-primary text-primary transition-all self-start pb-0.5"
                >
                  {t.blog_read}
                </Link>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Editorial Sidebar & Main Content */}
      <section className="px-6 py-20 bg-surface-container-lowest border-t border-outline-variant/20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16">
          <motion.div
            className="lg:col-span-4"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="sticky top-32">
              <h3 className="text-lg font-bold text-primary uppercase tracking-widest mb-8">{t.blog_curated}</h3>
              <ul className="space-y-6">
                {CURATED_SERIES.map((s) => (
                  <li key={s.vol}>
                    <Link href="#" className="group block">
                      <p className="text-xs text-secondary font-bold tracking-wider uppercase mb-1">{s.vol}</p>
                      <p className="text-xl font-headline italic group-hover:text-primary transition-colors">
                        {lang === "en" ? s.titleEN : s.titleTH}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-16 p-8 bg-primary rounded-2xl text-on-primary shadow-xl shadow-primary/20 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
                <h4 className="text-2xl font-headline italic mb-4 relative z-10">{t.blog_join_desc}</h4>
                <p className="text-sm font-body opacity-90 mb-6 leading-relaxed relative z-10">{t.blog_join_engineers}</p>
                <form className="space-y-4 relative z-10" onSubmit={(e) => e.preventDefault()}>
                  <input
                    className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder:text-white/60 focus:ring-2 focus:ring-white/50 transition-all outline-none font-body"
                    placeholder={lang === "en" ? "Email Address" : "อีเมลของคุณ"}
                    type="email"
                    required
                  />
                  <button className="w-full bg-white text-primary font-bold font-body py-3 rounded-lg hover:bg-opacity-90 active:scale-95 transition-all shadow-md">
                    {t.blog_subscribe}
                  </button>
                </form>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="lg:col-span-8 prose prose-stone lg:prose-xl max-w-none"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-headline mb-8 italic text-on-background leading-tight">
              {t.blog_editorial_title}
            </h2>
            <p className="text-on-surface-variant font-body leading-relaxed mb-8 text-lg md:text-xl">
              {t.blog_editorial_body1}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12">
              <div className="p-8 border-l-4 border-primary bg-surface rounded-r-xl shadow-sm">
                <p className="font-bold font-body text-primary mb-3 uppercase text-xs tracking-widest">{t.blog_philosophy_label}</p>
                <p className="italic font-headline text-xl text-on-surface leading-snug">{t.blog_philosophy_quote}</p>
              </div>
              <div className="p-8 border-l-4 border-tertiary bg-surface rounded-r-xl shadow-sm">
                <p className="font-bold font-body text-tertiary mb-3 uppercase text-xs tracking-widest">{t.blog_edge_label}</p>
                <p className="italic font-headline text-xl text-on-surface leading-snug">{t.blog_edge_quote}</p>
              </div>
            </div>

            <p className="text-on-surface-variant font-body leading-relaxed text-lg pb-10">
              {t.blog_editorial_body2}
            </p>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
