"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
};

const LOGO_NUMS = [19, 20, 21, 22, 23, 24, 25, 26, 27];

const STORIES = [
  {
    id: "omnistack-logistics",
    titleKey: "Modular PLC for Smart Factories",
    titleTH: "PLC โมดูลาร์สำหรับโรงงานอัจฉริยะ",
    industryKey: "Industrial Automation",
    services: ["Embedded Linux & RTOS", "Embedded IoT"],
    img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2670&auto=format&fit=crop",
    stat1: { value: "40%", labelEN: "Latency Reduction", labelTH: "ลดเวลาตอบสนอง" },
    stat2: { value: "Cloud", labelEN: "Direct Sync Ready", labelTH: "ซิงค์ Cloud พร้อมใช้" },
    descEN: "Engineering a high-bandwidth communication hub for a tier-1 supplier, replacing legacy systems with modern Linux-based architecture.",
    descTH: "การออกแบบศูนย์การสื่อสารแบนด์วิดธ์สูงสำหรับซัพพลายเออร์ระดับ 1 แทนที่ระบบเดิมด้วยสถาปัตยกรรม Linux สมัยใหม่",
  },
  {
    id: "neuropath-surgical",
    titleKey: "Next-Gen Patient Monitoring",
    titleTH: "การติดตามผู้ป่วยรุ่นถัดไป",
    industryKey: "Medical Systems",
    services: ["Embedded Linux & RTOS", "Embedded AI"],
    img: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=2000&auto=format&fit=crop",
    stat1: { value: "99.99%", labelEN: "Uptime Precision", labelTH: "ความแม่นยำ Uptime" },
    stat2: { value: "HIPAA", labelEN: "Security Grade", labelTH: "ระดับความปลอดภัย" },
    descEN: "A highly secure, low-latency operating environment for real-time surgical assistance systems with zero-fail redundancy.",
    descTH: "สภาพแวดล้อมการทำงานที่ปลอดภัยสูง เวลาตอบสนองต่ำ สำหรับระบบช่วยผ่าตัดแบบเรียลไทม์",
  },
  {
    id: "vshift-thermal",
    titleKey: "EV Thermal Management System",
    titleTH: "ระบบจัดการความร้อน EV",
    industryKey: "Automotive",
    services: ["Embedded Linux & RTOS", "Embedded AI"],
    img: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?q=80&w=2672&auto=format&fit=crop",
    stat1: { value: "22%", labelEN: "Range Efficiency", labelTH: "ประสิทธิภาพระยะทาง" },
    stat2: { value: "0", labelEN: "Thermal Incidents", labelTH: "เหตุการณ์ความร้อน" },
    descEN: "Predictive thermal control system preventing battery runaway in extreme arid climates for a leading EV manufacturer.",
    descTH: "ระบบควบคุมความร้อนเชิงพยากรณ์ป้องกันแบตเตอรี่ร้อนเกินในสภาพอากาศแห้งแล้งสุดขีด",
  },
  {
    id: "agri-sense-platform",
    titleKey: "AgriSense IoT Platform",
    titleTH: "แพลตฟอร์ม AgriSense IoT",
    industryKey: "Agriculture",
    services: ["Embedded IoT", "Embedded AI"],
    img: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=2670&auto=format&fit=crop",
    stat1: { value: "30%", labelEN: "Water Saved", labelTH: "ประหยัดน้ำ" },
    stat2: { value: "18%", labelEN: "Yield Increase", labelTH: "ผลผลิตเพิ่มขึ้น" },
    descEN: "Solar-powered LoRaWAN sensor nodes with edge AI enabling data-driven precision farming across 200+ paddy fields.",
    descTH: "โหนดเซ็นเซอร์ LoRaWAN ที่ใช้พลังงานแสงอาทิตย์พร้อม edge AI สำหรับการทำเกษตรกรรมที่แม่นยำ",
  },
  {
    id: "nexthome-hub",
    titleKey: "NextHome Central Hub",
    titleTH: "NextHome Hub ส่วนกลาง",
    industryKey: "Smart Home",
    services: ["Embedded IoT", "Software Development with UX/UI"],
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=2670&auto=format&fit=crop",
    stat1: { value: "<20ms", labelEN: "Local Latency", labelTH: "เวลาตอบสนองภายใน" },
    stat2: { value: "PDPA", labelEN: "Compliant", labelTH: "สอดคล้อง" },
    descEN: "On-premise embedded Linux smart home gateway with Matter/Thread stack — zero cloud, full privacy, instant response.",
    descTH: "เกตเวย์บ้านอัจฉริยะ embedded Linux แบบ on-premise พร้อม Matter/Thread stack ไม่ต้องใช้ cloud เลย",
  },
];

const INDUSTRY_KEYS = ["All Industries", "Industrial Automation", "Medical Systems", "Automotive", "Agriculture", "Smart Home", "Educational", "Entertainment", "Energy Management"];
const SERVICE_FILTERS = ["All Services", "Embedded Linux & RTOS", "Embedded AI", "Embedded IoT", "Software Development with UX/UI"];

const HOME_SERVICES = [
  { icon: "developer_board", titleEN: "Embedded Linux & RTOS", titleTH: "Embedded Linux & RTOS", descEN: "Kernel hardening, BSP development, and real-time implementations for industrial-grade embedded Linux deployments.", descTH: "การเพิ่มประสิทธิภาพ kernel และการใช้งาน real-time สำหรับโครงสร้างพื้นฐานอุตสาหกรรม", filter: "Embedded Linux & RTOS" },
  { icon: "memory", titleEN: "Edge AI & TinyML", titleTH: "Edge AI & TinyML", descEN: "On-device neural networks and quantized model inference for real-time decision making at the extreme edge.", descTH: "เครือข่ายประสาทเทียมบนอุปกรณ์และ edge compute อัจฉริยะสำหรับการตัดสินใจแบบเรียลไทม์", filter: "Embedded AI" },
  { icon: "hub", titleEN: "IoT Platform & Firmware", titleTH: "IoT Platform & Firmware", descEN: "Scalable sensor networks and secure device-to-cloud communication with OTA lifecycle management.", descTH: "เครือข่ายเซ็นเซอร์ที่ปรับขนาดได้และการประมวลผลประสิทธิภาพสูงที่ edge สูงสุด", filter: "Embedded IoT" },
  { icon: "brush", titleEN: "Embedded Software & HMI", titleTH: "Embedded Software & HMI", descEN: "Custom application layers and industrial HMI interfaces for complex machine hardware and connected devices.", descTH: "เลเยอร์แอปพลิเคชันกำหนดเองและอินเทอร์เฟซที่ใช้งานง่ายสำหรับฮาร์ดแวร์เครื่องจักรที่ซับซ้อน", filter: "Software Development with UX/UI" },
];

const INDUSTRY_LABELS: Record<string, { en: string; th: string }> = {
  "All Industries": { en: "All Industries", th: "ทุกอุตสาหกรรม" },
  "Industrial Automation": { en: "Industrial Automation", th: "ระบบอัตโนมัติอุตสาหกรรม" },
  "Medical Systems": { en: "Medical Devices", th: "ระบบการแพทย์" },
  "Automotive": { en: "Automotive", th: "ยานยนต์" },
  "Agriculture": { en: "Agriculture Tech", th: "เกษตรกรรม" },
  "Smart Home": { en: "Smart Home", th: "บ้านอัจฉริยะ" },
  "Educational": { en: "Educational", th: "การศึกษา" },
  "Entertainment": { en: "Entertainment", th: "ความบันเทิง" },
  "Energy Management": { en: "Energy Management", th: "การจัดการพลังงาน" },
};

const SERVICE_LABELS: Record<string, { en: string; th: string }> = {
  "All Services": { en: "All Services", th: "ทุกบริการ" },
  "Embedded Linux & RTOS": { en: "Embedded Linux & RTOS", th: "Embedded Linux & RTOS" },
  "Embedded AI": { en: "Edge AI & TinyML", th: "Embedded AI" },
  "Embedded IoT": { en: "IoT Platform & Firmware", th: "Embedded IoT" },
  "Software Development with UX/UI": { en: "Embedded Software & HMI", th: "พัฒนาซอฟต์แวร์พร้อม UX/UI" },
};

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 mb-4">
      <span className="w-2.5 h-2.5 bg-primary rounded-sm flex-shrink-0" />
      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-on-surface-variant">
        {children}
      </span>
    </div>
  );
}

export default function Home() {
  const { lang, t } = useLanguage();
  const [industryFilter, setIndustryFilter] = useState("All Industries");
  const [serviceFilter, setServiceFilter] = useState("All Services");

  const filteredStories = STORIES.filter((s) => {
    const industryMatch = industryFilter === "All Industries" || s.industryKey === industryFilter;
    const serviceMatch = serviceFilter === "All Services" || s.services.includes(serviceFilter);
    return industryMatch && serviceMatch;
  });

  return (
    <>
      <main>

        {/* ─── HERO ─── */}
        <section className="relative overflow-hidden bg-surface dot-grid">
          {/* Faint orange glow top-right */}
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary opacity-[0.04] rounded-full blur-[120px] pointer-events-none" />

          <div className="max-w-7xl mx-auto px-6 pt-20 pb-24 md:pt-28 md:pb-32">
            <motion.div
              className="grid grid-cols-1 xl:grid-cols-5 gap-12 xl:gap-16 items-center"
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
            >
              {/* Left: headline + CTAs */}
              <div className="xl:col-span-3 min-w-0">
                <motion.div variants={fadeUp} className="mb-6">
                  <SectionLabel>Embedded Systems Engineering</SectionLabel>
                </motion.div>

                <motion.h1
                  variants={fadeUp}
                  className="font-headline font-extrabold text-[clamp(2.4rem,4vw,3.8rem)] leading-[1.05] tracking-tight mb-7 break-words"
                >
                  {lang === "en" ? (
                    <>
                      <span className="text-on-surface block">Embedded Linux</span>
                      <span className="text-on-surface block">& Edge AI.</span>
                      <span className="text-primary block">Production-Ready.</span>
                    </>
                  ) : (
                    <span className="text-on-surface">{t.home_hero_title}</span>
                  )}
                </motion.h1>

                <motion.p
                  variants={fadeUp}
                  className="text-lg text-on-surface-variant leading-relaxed mb-10 max-w-xl"
                >
                  {t.home_hero_subtitle}
                </motion.p>

                <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
                  <Link
                    href="/contact"
                    className="bg-primary text-white px-8 py-3.5 rounded-xl font-semibold text-[15px] hover:bg-tertiary hover:shadow-lg hover:-translate-y-0.5 active:scale-95 transition-all shadow-md"
                  >
                    {t.home_hero_cta1}
                  </Link>
                  <Link
                    href="/showcase"
                    className="bg-surface border border-outline-variant text-on-surface px-8 py-3.5 rounded-xl font-semibold text-[15px] hover:border-primary hover:text-primary hover:bg-primary-fixed transition-all"
                  >
                    {t.home_hero_cta2}
                  </Link>
                </motion.div>
              </div>

              {/* Right: stat cards */}
              <motion.div variants={fadeUp} className="xl:col-span-2 min-w-0 flex flex-col gap-3 xl:max-w-none max-w-sm">
                {[
                  { value: "15+", label: lang === "en" ? "Years Avg. Experience" : "ปีประสบการณ์เฉลี่ย", icon: "workspace_premium" },
                  { value: "200+", label: lang === "en" ? "Devices Shipped" : "อุปกรณ์ที่จัดส่ง", icon: "developer_board" },
                  { value: "No MOQ", label: lang === "en" ? "Prototype to Production" : "ต้นแบบสู่การผลิต", icon: "rocket_launch" },
                ].map((stat, i) => (
                  <div
                    key={i}
                    className="bg-surface rounded-2xl p-5 border border-outline-variant flex items-center gap-5 hover:border-primary/40 hover:shadow-md transition-all group"
                  >
                    <div className="w-10 h-10 bg-primary-fixed rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                      <span className="material-symbols-outlined text-primary text-xl group-hover:text-white transition-colors">{stat.icon}</span>
                    </div>
                    <div>
                      <div className="font-headline font-bold text-2xl text-on-surface leading-none mb-0.5">
                        {stat.value}
                      </div>
                      <div className="text-xs text-on-surface-variant font-medium">{stat.label}</div>
                    </div>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ─── TRUSTED BY ─── */}
        <section className="py-14 border-y border-outline-variant bg-surface-container-low overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 mb-7 text-center">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-outline">
              {t.home_trusted}
            </p>
          </div>
          <div className="relative w-full overflow-hidden">
            <div className="flex gap-14 animate-logo-scroll" style={{ width: "max-content" }}>
              {[...LOGO_NUMS, ...LOGO_NUMS].map((num, i) => (
                <div
                  key={i}
                  className="relative h-12 w-40 flex-shrink-0 flex items-center justify-center opacity-50 grayscale hover:opacity-80 hover:grayscale-0 hover:scale-110 transition-all duration-300 cursor-pointer"
                >
                  <Image src={`/Customer Logo/${num}.png`} alt={`Partner ${num}`} fill sizes="160px" className="object-contain" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── WHY ELG ─── */}
        <section className="py-28 bg-surface">
          <motion.div
            className="max-w-7xl mx-auto px-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={staggerContainer}
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-28 items-start">
              {/* Left */}
              <motion.div variants={fadeUp}>
                <SectionLabel>{t.home_team_label}</SectionLabel>
                <h2 className="font-headline font-bold text-[clamp(2.2rem,4vw,3.5rem)] leading-tight tracking-tight mb-6 text-on-surface">
                  {t.home_team_title}
                </h2>
                <p className="text-on-surface-variant leading-relaxed mb-10 text-[15px]">
                  {t.home_team_desc}
                </p>
                <div className="grid grid-cols-2 gap-0 border border-outline-variant rounded-2xl overflow-hidden">
                  <div className="p-7 border-r border-b border-outline-variant">
                    <div className="font-headline font-bold text-4xl text-primary mb-1">{t.home_team_stat1}</div>
                    <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">{t.home_team_stat1_label}</p>
                  </div>
                  <div className="p-7 border-b border-outline-variant">
                    <div className="font-headline font-bold text-4xl text-primary mb-1">{t.home_team_stat2}</div>
                    <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">{t.home_team_stat2_label}</p>
                  </div>
                  <div className="p-7 border-r border-outline-variant col-span-2">
                    <p className="text-sm text-on-surface-variant leading-relaxed">
                      {lang === "en"
                        ? "Mainline Linux kernel contributors, Yocto layer maintainers, and real-time systems specialists — on every project."
                        : "นักพัฒนา Linux kernel mainline, ผู้ดูแล Yocto layer และผู้เชี่ยวชาญระบบ real-time ในทุกโครงการ"}
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Right: feature cards */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: "verified_user", title: t.home_team_f1_title, desc: t.home_team_f1_desc },
                  { icon: "terminal", title: t.home_team_f2_title, desc: t.home_team_f2_desc },
                  { icon: "psychology", title: t.home_team_f3_title, desc: t.home_team_f3_desc },
                  { icon: "groups", title: t.home_team_f4_title, desc: t.home_team_f4_desc },
                ].map((f, i) => (
                  <motion.div
                    key={i}
                    variants={fadeUp}
                    className={`bg-surface border border-outline-variant rounded-2xl p-6 hover:border-primary/30 hover:shadow-md transition-all group${i % 2 === 1 ? " lg:mt-6" : ""}`}
                  >
                    <div className="w-9 h-9 bg-primary-fixed rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary transition-colors">
                      <span className="material-symbols-outlined text-primary text-lg group-hover:text-white transition-colors">{f.icon}</span>
                    </div>
                    <h4 className="font-headline font-bold text-sm mb-2 text-on-surface">{f.title}</h4>
                    <p className="text-xs text-on-surface-variant leading-relaxed">{f.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </section>

        {/* ─── CORE SERVICES ─── */}
        <section className="py-28 bg-background">
          <motion.div
            className="max-w-7xl mx-auto px-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeUp} className="mb-14">
              <SectionLabel>{t.home_services_label}</SectionLabel>
              <h2 className="font-headline font-bold text-[clamp(2rem,3.5vw,3rem)] text-on-surface tracking-tight">
                {t.home_services_title}
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {HOME_SERVICES.map((service, idx) => (
                <motion.div key={idx} variants={fadeUp}>
                  <Link
                    href={`/showcase?service=${encodeURIComponent(service.filter)}`}
                    className="flex flex-col bg-surface border border-outline-variant rounded-2xl p-7 h-full hover:border-primary/40 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
                  >
                    <div className="w-11 h-11 bg-primary rounded-xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform duration-300">
                      <span className="material-symbols-outlined text-white text-[22px]">{service.icon}</span>
                    </div>
                    <h3 className="font-headline font-bold text-lg mb-3 text-on-surface tracking-tight">
                      {lang === "en" ? service.titleEN : service.titleTH}
                    </h3>
                    <p className="text-on-surface-variant text-sm leading-relaxed flex-grow mb-6">
                      {lang === "en" ? service.descEN : service.descTH}
                    </p>
                    <span className="text-primary text-sm font-semibold flex items-center gap-1.5 group-hover:gap-2.5 transition-all">
                      {t.home_services_cta}
                      <span className="material-symbols-outlined text-base">arrow_forward</span>
                    </span>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* ─── SUCCESS STORIES ─── */}
        <section className="py-28 bg-surface border-t border-outline-variant">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="mb-12"
            >
              <SectionLabel>{t.home_stories_title}</SectionLabel>
              <h2 className="font-headline font-bold text-[clamp(2rem,3.5vw,3rem)] text-on-surface tracking-tight mb-8">
                {lang === "en" ? "Engineering Case Studies" : "กรณีศึกษาทางวิศวกรรม"}
              </h2>

              {/* Industry filter */}
              <div className="mb-4">
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-outline mb-2.5">{t.home_filter_industry}</p>
                <div className="flex overflow-x-auto hide-scrollbar gap-2 pb-1">
                  {INDUSTRY_KEYS.map((f) => (
                    <button
                      key={f}
                      onClick={() => setIndustryFilter(f)}
                      className={`whitespace-nowrap px-4 py-1.5 rounded-full text-xs font-semibold transition-all flex-shrink-0 border ${
                        industryFilter === f
                          ? "bg-primary text-white border-primary shadow-sm"
                          : "bg-surface border-outline-variant text-on-surface-variant hover:border-primary/40 hover:text-on-surface"
                      }`}
                    >
                      {lang === "en" ? INDUSTRY_LABELS[f].en : INDUSTRY_LABELS[f].th}
                    </button>
                  ))}
                </div>
              </div>

              {/* Service filter */}
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-outline mb-2.5">{t.home_filter_service}</p>
                <div className="flex overflow-x-auto hide-scrollbar gap-2 pb-1">
                  {SERVICE_FILTERS.map((f) => (
                    <button
                      key={f}
                      onClick={() => setServiceFilter(f)}
                      className={`whitespace-nowrap px-4 py-1.5 rounded-full text-xs font-semibold transition-all flex-shrink-0 border ${
                        serviceFilter === f
                          ? "bg-on-surface text-surface border-on-surface shadow-sm"
                          : "bg-surface border-outline-variant text-on-surface-variant hover:border-on-surface/30 hover:text-on-surface"
                      }`}
                    >
                      {lang === "en" ? SERVICE_LABELS[f].en : SERVICE_LABELS[f].th}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Story cards */}
            <AnimatePresence mode="popLayout">
              {filteredStories.length === 0 ? (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-24 text-on-surface-variant border border-dashed border-outline-variant rounded-2xl"
                >
                  <span className="material-symbols-outlined text-5xl mb-3 block opacity-25">search_off</span>
                  <p className="font-headline font-bold text-lg">{t.home_stories_empty}</p>
                </motion.div>
              ) : (
                <motion.div key={industryFilter + serviceFilter} className="flex flex-col gap-24" layout>
                  {filteredStories.map((story, idx) => (
                    <motion.div
                      key={story.id}
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -16 }}
                      transition={{ duration: 0.4, delay: idx * 0.08 }}
                      className={`group flex flex-col ${idx % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} gap-10 md:gap-16 items-center`}
                    >
                      {/* Image */}
                      <div className="w-full md:w-1/2 overflow-hidden rounded-2xl border border-outline-variant shadow-sm relative">
                        <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/8 transition-colors duration-500 z-10 rounded-2xl" />
                        <img
                          alt={lang === "en" ? story.titleKey : story.titleTH}
                          src={story.img}
                          className="w-full h-[380px] md:h-[420px] object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                      </div>

                      {/* Text */}
                      <div className="w-full md:w-1/2">
                        <div className="flex items-center gap-2 mb-3">
                          <span className="w-2 h-2 bg-primary rounded-sm flex-shrink-0" />
                          <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-primary">
                            {lang === "en" ? INDUSTRY_LABELS[story.industryKey].en : INDUSTRY_LABELS[story.industryKey].th}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-1.5 mb-5">
                          {story.services.map((svc) => (
                            <span key={svc} className="px-2.5 py-1 bg-primary-fixed text-on-primary-fixed border border-primary/15 rounded-lg text-[10px] font-bold uppercase tracking-wider">
                              {svc}
                            </span>
                          ))}
                        </div>
                        <h3 className="font-headline font-bold text-[clamp(1.6rem,2.5vw,2.5rem)] mb-5 text-on-surface leading-tight tracking-tight group-hover:text-primary transition-colors duration-300">
                          {lang === "en" ? story.titleKey : story.titleTH}
                        </h3>
                        <p className="text-on-surface-variant leading-relaxed mb-8 text-[15px]">
                          {lang === "en" ? story.descEN : story.descTH}
                        </p>
                        <div className="grid grid-cols-2 gap-px bg-outline-variant rounded-xl overflow-hidden mb-8">
                          <div className="bg-surface p-5">
                            <div className="font-headline font-bold text-xl text-on-surface mb-1">{story.stat1.value}</div>
                            <div className="text-[10px] font-bold text-outline uppercase tracking-widest">{lang === "en" ? story.stat1.labelEN : story.stat1.labelTH}</div>
                          </div>
                          <div className="bg-surface p-5">
                            <div className="font-headline font-bold text-xl text-on-surface mb-1">{story.stat2.value}</div>
                            <div className="text-[10px] font-bold text-outline uppercase tracking-widest">{lang === "en" ? story.stat2.labelEN : story.stat2.labelTH}</div>
                          </div>
                        </div>
                        <Link
                          href={`/showcase/${story.id}`}
                          className="inline-flex items-center gap-2 text-primary font-semibold text-sm border-b border-primary/20 pb-0.5 hover:border-primary hover:gap-3 transition-all"
                        >
                          {t.home_stories_view}
                          <span className="material-symbols-outlined text-base">arrow_outward</span>
                        </Link>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-20 text-center">
              <Link
                href="/showcase"
                className="inline-flex items-center gap-2 px-8 py-3 rounded-xl border border-outline-variant text-on-surface font-semibold text-sm hover:border-primary hover:text-primary hover:bg-primary-fixed transition-all"
              >
                {t.home_stories_more}
                <span className="material-symbols-outlined text-base">arrow_forward</span>
              </Link>
            </div>
          </div>
        </section>

        {/* ─── NO MOQ — DARK SECTION ─── */}
        <section className="bg-[#0D0D0D] text-white py-28 overflow-hidden relative">
          {/* Subtle orange glow */}
          <div className="absolute bottom-0 left-0 w-[500px] h-[400px] bg-primary opacity-[0.07] rounded-full blur-[100px] pointer-events-none" />

          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={staggerContainer}
            >
              <motion.div variants={fadeUp} className="flex items-center gap-2 mb-8">
                <span className="w-2.5 h-2.5 bg-primary rounded-sm" />
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/50">
                  {lang === "en" ? "Our Promise" : "คำสัญญาของเรา"}
                </span>
              </motion.div>

              <motion.h2
                variants={fadeUp}
                className="font-headline font-extrabold text-[clamp(2.5rem,6vw,5rem)] leading-[0.95] tracking-tight mb-8"
              >
                {lang === "en" ? (
                  <>
                    <span className="text-white block">Industrial Expertise.</span>
                    <span className="text-primary block">Zero Minimum Order.</span>
                  </>
                ) : (
                  <>
                    <span className="text-white block">ความเชี่ยวชาญระดับอุตสาหกรรม</span>
                    <span className="text-primary block">ไม่มีขั้นต่ำในการสั่งซื้อ</span>
                  </>
                )}
              </motion.h2>

              <motion.p
                variants={fadeUp}
                className="text-white/60 text-lg leading-relaxed max-w-2xl mb-16"
              >
                {t.home_moq_subtitle}
              </motion.p>

              <motion.div variants={fadeUp} className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10 rounded-2xl overflow-hidden">
                <div className="bg-[#0D0D0D] p-10 hover:bg-white/[0.03] transition-colors">
                  <div className="w-10 h-10 bg-primary/15 rounded-xl flex items-center justify-center mb-6">
                    <span className="material-symbols-outlined text-primary text-xl">bolt</span>
                  </div>
                  <h3 className="font-headline font-bold text-xl text-white mb-3">{t.home_moq_proto_title}</h3>
                  <p className="text-white/55 leading-relaxed text-[15px]">{t.home_moq_proto_desc}</p>
                </div>
                <div className="bg-[#0D0D0D] p-10 hover:bg-white/[0.03] transition-colors">
                  <div className="w-10 h-10 bg-primary/15 rounded-xl flex items-center justify-center mb-6">
                    <span className="material-symbols-outlined text-primary text-xl">trending_up</span>
                  </div>
                  <h3 className="font-headline font-bold text-xl text-white mb-3">{t.home_moq_scale_title}</h3>
                  <p className="text-white/55 leading-relaxed text-[15px]">{t.home_moq_scale_desc}</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ─── CTA / NEWSLETTER ─── */}
        <section className="py-28 bg-primary-fixed">
          <motion.div
            className="max-w-2xl mx-auto px-6 text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeUp} className="flex items-center justify-center gap-2 mb-5">
              <span className="w-2.5 h-2.5 bg-primary rounded-sm" />
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-on-primary-fixed-variant">
                {lang === "en" ? "Get Started" : "เริ่มต้น"}
              </span>
            </motion.div>
            <motion.h2 variants={fadeUp} className="font-headline font-bold text-[clamp(1.8rem,4vw,3rem)] mb-5 text-on-primary-fixed tracking-tight leading-tight">
              {t.home_cta_title}
            </motion.h2>
            <motion.p variants={fadeUp} className="text-on-primary-fixed-variant text-[15px] mb-10 leading-relaxed">
              {t.home_cta_subtitle}
            </motion.p>
            <motion.form variants={fadeUp} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                className="flex-grow bg-white border border-primary/20 rounded-xl px-5 py-3.5 focus:ring-2 focus:ring-primary focus:border-transparent outline-none text-on-surface text-[15px] placeholder:text-on-surface-variant shadow-sm"
                placeholder={t.home_cta_placeholder}
                type="email"
              />
              <button
                type="submit"
                className="bg-primary text-white px-7 py-3.5 rounded-xl font-semibold text-[15px] hover:bg-tertiary hover:shadow-lg active:scale-95 transition-all shadow-md whitespace-nowrap"
              >
                {t.home_cta_btn}
              </button>
            </motion.form>
          </motion.div>
        </section>

      </main>

      <style jsx global>{`
        @keyframes logoScroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-logo-scroll {
          animation: logoScroll 32s linear infinite;
        }
        .animate-logo-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </>
  );
}
