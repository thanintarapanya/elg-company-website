"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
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
  { icon: "developer_board", titleEN: "Embedded Linux & RTOS", titleTH: "Embedded Linux & RTOS", descEN: "Robust kernel optimization and real-time implementations for industrial infrastructure.", descTH: "การเพิ่มประสิทธิภาพ kernel และการใช้งาน real-time สำหรับโครงสร้างพื้นฐานอุตสาหกรรม", filter: "Embedded Linux & RTOS" },
  { icon: "memory", titleEN: "Embedded AI", titleTH: "Embedded AI", descEN: "On-device neural networks and intelligent edge compute for real-time decision making.", descTH: "เครือข่ายประสาทเทียมบนอุปกรณ์และ edge compute อัจฉริยะสำหรับการตัดสินใจแบบเรียลไทม์", filter: "Embedded AI" },
  { icon: "hub", titleEN: "Embedded IoT", titleTH: "Embedded IoT", descEN: "Scalable sensor networks and high-performance compute at the extreme edge.", descTH: "เครือข่ายเซ็นเซอร์ที่ปรับขนาดได้และการประมวลผลประสิทธิภาพสูงที่ edge สูงสุด", filter: "Embedded IoT" },
  { icon: "brush", titleEN: "Software Dev with UX/UI", titleTH: "พัฒนาซอฟต์แวร์พร้อม UX/UI", descEN: "Custom application layers and intuitive interfaces for complex machine hardware.", descTH: "เลเยอร์แอปพลิเคชันกำหนดเองและอินเทอร์เฟซที่ใช้งานง่ายสำหรับฮาร์ดแวร์เครื่องจักรที่ซับซ้อน", filter: "Software Development with UX/UI" },
];

const INDUSTRY_LABELS: Record<string, { en: string; th: string }> = {
  "All Industries": { en: "All Industries", th: "ทุกอุตสาหกรรม" },
  "Industrial Automation": { en: "Industrial Automation", th: "ระบบอัตโนมัติอุตสาหกรรม" },
  "Medical Systems": { en: "Medical Systems", th: "ระบบการแพทย์" },
  "Automotive": { en: "Automotive", th: "ยานยนต์" },
  "Agriculture": { en: "Agriculture", th: "เกษตรกรรม" },
  "Smart Home": { en: "Smart Home", th: "บ้านอัจฉริยะ" },
  "Educational": { en: "Educational", th: "การศึกษา" },
  "Entertainment": { en: "Entertainment", th: "ความบันเทิง" },
  "Energy Management": { en: "Energy Management", th: "การจัดการพลังงาน" },
};

const SERVICE_LABELS: Record<string, { en: string; th: string }> = {
  "All Services": { en: "All Services", th: "ทุกบริการ" },
  "Embedded Linux & RTOS": { en: "Embedded Linux & RTOS", th: "Embedded Linux & RTOS" },
  "Embedded AI": { en: "Embedded AI", th: "Embedded AI" },
  "Embedded IoT": { en: "Embedded IoT", th: "Embedded IoT" },
  "Software Development with UX/UI": { en: "Software Dev with UX/UI", th: "พัฒนาซอฟต์แวร์พร้อม UX/UI" },
};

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
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-32 pb-40">
          <motion.div
            className="max-w-7xl mx-auto px-6 relative z-10 text-center"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.h1 variants={fadeUp} className="font-headline text-6xl md:text-8xl text-on-surface leading-[1.1] tracking-tight mb-8">
              {lang === "en" ? (
                <>Expert Engineering <br className="hidden md:block" /> Meet Agile Scale</>
              ) : (
                <>ความเชี่ยวชาญด้านวิศวกรรม <br className="hidden md:block" /> พบกับความยืดหยุ่น</>
              )}
            </motion.h1>
            <motion.p variants={fadeUp} className="max-w-2xl mx-auto text-xl text-on-surface-variant leading-relaxed mb-12">
              {t.home_hero_subtitle}
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link href="/contact" className="bg-primary text-on-primary px-10 py-4 rounded-xl font-bold text-lg hover:shadow-lg hover:-translate-y-1 transition-all min-w-[200px] text-center">
                {t.home_hero_cta1}
              </Link>
              <Link href="/showcase" className="bg-surface-container text-on-surface px-10 py-4 rounded-xl font-bold text-lg hover:bg-surface-container-high transition-all min-w-[200px] border border-outline-variant/50 hover:shadow-sm text-center">
                {t.home_hero_cta2}
              </Link>
            </motion.div>
          </motion.div>
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary-fixed opacity-15 blur-[100px] rounded-full"></div>
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-tertiary-fixed opacity-15 blur-[100px] rounded-full"></div>
        </section>

        {/* Trusted By — Auto-Scrolling Carousel with hover expand */}
        <section className="py-16 border-y border-outline-variant/20 bg-surface-container-lowest overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 mb-8">
            <p className="text-center text-[10px] font-bold uppercase tracking-[0.2em] text-outline">
              {t.home_trusted}
            </p>
          </div>
          <div className="relative w-full overflow-hidden">
            <div className="flex gap-16 animate-logo-scroll" style={{ width: "max-content" }}>
              {[...LOGO_NUMS, ...LOGO_NUMS].map((num, i) => (
                <div
                  key={i}
                  className="relative h-16 w-44 flex-shrink-0 flex items-center justify-center opacity-60 hover:opacity-100 grayscale hover:grayscale-0 hover:scale-125 hover:z-10 transition-all duration-300 cursor-pointer"
                >
                  <Image
                    src={`/Customer Logo/${num}.png`}
                    alt={`Customer Logo ${num}`}
                    fill
                    sizes="176px"
                    className="object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Expert Team Section */}
        <section className="py-32 bg-surface-container-lowest">
          <motion.div
            className="max-w-7xl mx-auto px-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
              <motion.div variants={fadeUp}>
                <span className="text-primary font-bold uppercase tracking-widest text-xs mb-6 block">
                  {t.home_team_label}
                </span>
                <h2 className="font-headline text-5xl md:text-6xl mb-10 leading-tight">
                  {t.home_team_title}
                </h2>
                <p className="text-lg text-on-surface-variant leading-relaxed mb-12">
                  {t.home_team_desc}
                </p>
                <div className="grid grid-cols-2 gap-12">
                  <div>
                    <div className="text-5xl font-headline text-primary mb-2">{t.home_team_stat1}</div>
                    <p className="text-xs font-bold text-outline uppercase tracking-widest">{t.home_team_stat1_label}</p>
                  </div>
                  <div>
                    <div className="text-5xl font-headline text-primary mb-2">{t.home_team_stat2}</div>
                    <p className="text-xs font-bold text-outline uppercase tracking-widest">{t.home_team_stat2_label}</p>
                  </div>
                </div>
              </motion.div>
              <div className="grid grid-cols-2 gap-6">
                {[
                  { icon: "verified_user", title: t.home_team_f1_title, desc: t.home_team_f1_desc },
                  { icon: "terminal", title: t.home_team_f2_title, desc: t.home_team_f2_desc },
                  { icon: "psychology", title: t.home_team_f3_title, desc: t.home_team_f3_desc },
                  { icon: "groups", title: t.home_team_f4_title, desc: t.home_team_f4_desc },
                ].map((f, i) => (
                  <motion.div key={i} variants={fadeUp} className={`bg-surface p-8 rounded-2xl border border-outline-variant/20 shadow-sm hover:shadow-md transition-shadow${i % 2 === 1 ? " lg:mt-12" : ""}`}>
                    <span className="material-symbols-outlined text-primary mb-6 text-3xl">{f.icon}</span>
                    <h4 className="font-bold mb-3">{f.title}</h4>
                    <p className="text-sm text-on-surface-variant leading-relaxed">{f.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </section>

        {/* Core Services */}
        <section className="py-32 bg-surface">
          <motion.div
            className="max-w-7xl mx-auto px-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeUp} className="text-center mb-16">
              <span className="text-primary font-bold uppercase tracking-widest text-xs mb-4 block">{t.home_services_label}</span>
              <h2 className="font-headline text-4xl md:text-5xl text-on-surface">{t.home_services_title}</h2>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {HOME_SERVICES.map((service, idx) => (
                <motion.div key={idx} variants={fadeUp}>
                  <Link
                    href={`/showcase?service=${encodeURIComponent(service.filter)}`}
                    className="p-8 rounded-2xl hover:bg-surface-container transition-all duration-500 border border-transparent hover:border-outline-variant/30 hover:shadow-lg flex flex-col group bg-white lg:bg-transparent h-full"
                  >
                    <div className="w-14 h-14 bg-surface-container rounded-2xl flex items-center justify-center mb-8 text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors duration-500 shadow-sm group-hover:shadow-md">
                      <span className="material-symbols-outlined text-3xl">{service.icon}</span>
                    </div>
                    <h3 className="font-headline text-2xl mb-4 text-on-surface">
                      {lang === "en" ? service.titleEN : service.titleTH}
                    </h3>
                    <p className="text-on-surface-variant leading-relaxed text-sm mb-8 flex-grow">
                      {lang === "en" ? service.descEN : service.descTH}
                    </p>
                    <span className="text-primary font-bold text-sm flex items-center gap-2 opacity-70 group-hover:opacity-100 transition-opacity">
                      {t.home_services_cta}{" "}
                      <span className="material-symbols-outlined text-lg transition-transform group-hover:translate-x-1">arrow_right_alt</span>
                    </span>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Success Stories */}
        <section className="py-32 bg-white rounded-t-[3rem] border-t border-outline-variant/20 -mt-10 relative z-10 shadow-[0_-10px_40px_rgba(0,0,0,0.02)]">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              className="text-center mb-14"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <h2 className="font-headline text-4xl md:text-5xl text-on-surface mb-10">{t.home_stories_title}</h2>

              {/* Industry Filter — single scrollable row */}
              <div className="mb-4">
                <p className="text-[10px] font-bold uppercase tracking-widest text-outline mb-3">{t.home_filter_industry}</p>
                <div className="flex overflow-x-auto no-scrollbar gap-2 justify-start md:justify-center pb-1">
                  {INDUSTRY_KEYS.map((f) => (
                    <button
                      key={f}
                      onClick={() => setIndustryFilter(f)}
                      className={`whitespace-nowrap px-5 py-2 rounded-full text-xs font-bold transition-all duration-300 flex-shrink-0 ${
                        industryFilter === f
                          ? "bg-primary text-on-primary shadow-md"
                          : "bg-surface-container text-on-surface-variant hover:bg-surface-container-high"
                      }`}
                    >
                      {lang === "en" ? INDUSTRY_LABELS[f].en : INDUSTRY_LABELS[f].th}
                    </button>
                  ))}
                </div>
              </div>

              {/* Service Filter */}
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-outline mb-3">{t.home_filter_service}</p>
                <div className="flex overflow-x-auto no-scrollbar gap-2 justify-start md:justify-center pb-1">
                  {SERVICE_FILTERS.map((f) => (
                    <button
                      key={f}
                      onClick={() => setServiceFilter(f)}
                      className={`whitespace-nowrap px-5 py-2 rounded-full text-xs font-bold transition-all duration-300 flex-shrink-0 ${
                        serviceFilter === f
                          ? "bg-on-surface text-surface shadow-md"
                          : "bg-surface-container text-on-surface-variant hover:bg-surface-container-high"
                      }`}
                    >
                      {lang === "en" ? SERVICE_LABELS[f].en : SERVICE_LABELS[f].th}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Story Cards */}
            <AnimatePresence mode="popLayout">
              {filteredStories.length === 0 ? (
                <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-24 text-on-surface-variant">
                  <span className="material-symbols-outlined text-6xl mb-4 block opacity-30">search_off</span>
                  <p className="text-xl font-headline">{t.home_stories_empty}</p>
                </motion.div>
              ) : (
                <motion.div key={industryFilter + serviceFilter} className="grid grid-cols-1 gap-32" layout>
                  {filteredStories.map((story, idx) => (
                    <motion.div
                      key={story.id}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.4, delay: idx * 0.1 }}
                      className={`group flex flex-col ${idx % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} gap-12 md:gap-24 items-center`}
                    >
                      <div className="w-full md:w-1/2 overflow-hidden rounded-[2rem] bg-surface-container-lowest shadow-xl border border-outline-variant/10 relative">
                        <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-700 z-10 rounded-[2rem]" />
                        <img
                          alt={lang === "en" ? story.titleKey : story.titleTH}
                          className="w-full h-[450px] object-cover transition-transform duration-700 group-hover:scale-105"
                          src={story.img}
                        />
                      </div>
                      <div className="w-full md:w-1/2 max-w-lg">
                        <div className="flex items-center gap-3 mb-4">
                          <span className="w-8 h-px bg-primary/40" />
                          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">
                            {lang === "en" ? INDUSTRY_LABELS[story.industryKey].en : INDUSTRY_LABELS[story.industryKey].th}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-2 mb-5">
                          {story.services.map((svc) => (
                            <span key={svc} className="px-3 py-1 bg-primary/8 text-primary border border-primary/20 rounded-full text-[10px] font-bold uppercase tracking-wider">{svc}</span>
                          ))}
                        </div>
                        <h3 className="font-headline text-4xl mb-6 text-on-surface leading-tight transition-colors group-hover:text-primary">
                          {lang === "en" ? story.titleKey : story.titleTH}
                        </h3>
                        <p className="text-lg text-on-surface-variant leading-relaxed mb-10">
                          {lang === "en" ? story.descEN : story.descTH}
                        </p>
                        <div className="grid grid-cols-2 gap-8 mb-10">
                          <div>
                            <div className="text-2xl font-headline text-on-surface mb-1">{story.stat1.value}</div>
                            <div className="text-[10px] font-bold text-outline uppercase tracking-widest">{lang === "en" ? story.stat1.labelEN : story.stat1.labelTH}</div>
                          </div>
                          <div>
                            <div className="text-2xl font-headline text-on-surface mb-1">{story.stat2.value}</div>
                            <div className="text-[10px] font-bold text-outline uppercase tracking-widest">{lang === "en" ? story.stat2.labelEN : story.stat2.labelTH}</div>
                          </div>
                        </div>
                        <Link href={`/showcase/${story.id}`} className="inline-flex items-center gap-2 py-2 text-primary font-bold border-b-2 border-primary/10 hover:border-primary transition-all group/btn">
                          {t.home_stories_view}
                          <span className="material-symbols-outlined text-lg transition-transform group-hover/btn:-translate-y-1 group-hover/btn:translate-x-1">arrow_outward</span>
                        </Link>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-32 text-center">
              <Link href="/showcase" className="px-8 py-3 rounded-full border border-outline-variant text-on-surface font-bold hover:bg-surface hover:border-primary hover:text-primary transition-all hover:shadow-md inline-block">
                {t.home_stories_more}
              </Link>
            </div>
          </div>
        </section>

        {/* No MOQ Value Prop */}
        <section className="py-32 bg-primary text-on-primary">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              className="max-w-4xl"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
            >
              <motion.h2 variants={fadeUp} className="font-headline text-5xl md:text-7xl mb-10 leading-tight drop-shadow-sm">
                {lang === "en" ? <>Elite Expertise. <br />No Minimum Order.</> : <>ความเชี่ยวชาญระดับสูงสุด <br />ไม่มีขั้นต่ำในการสั่งซื้อ</>}
              </motion.h2>
              <motion.p variants={fadeUp} className="text-xl md:text-2xl opacity-90 leading-relaxed mb-16 max-w-3xl">
                {t.home_moq_subtitle}
              </motion.p>
              <motion.div variants={fadeUp} className="grid grid-cols-1 md:grid-cols-2 gap-16">
                <div className="border-t border-on-primary/20 pt-8 hover:-translate-y-1 transition-transform">
                  <p className="font-headline text-3xl mb-4">{t.home_moq_proto_title}</p>
                  <p className="opacity-80 leading-relaxed">{t.home_moq_proto_desc}</p>
                </div>
                <div className="border-t border-on-primary/20 pt-8 hover:-translate-y-1 transition-transform">
                  <p className="font-headline text-3xl mb-4">{t.home_moq_scale_title}</p>
                  <p className="opacity-80 leading-relaxed">{t.home_moq_scale_desc}</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Newsletter / CTA */}
        <section className="py-40 bg-surface relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary-container opacity-20 blur-[120px] rounded-full pointer-events-none" />
          <motion.div
            className="max-w-5xl mx-auto px-6 text-center relative z-10"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <motion.h2 variants={fadeUp} className="font-headline text-5xl md:text-6xl mb-8 text-on-surface">
              {t.home_cta_title}
            </motion.h2>
            <motion.p variants={fadeUp} className="text-xl text-on-surface-variant mb-16 max-w-xl mx-auto">
              {t.home_cta_subtitle}
            </motion.p>
            <motion.form variants={fadeUp} className="max-w-lg mx-auto flex flex-col sm:flex-row gap-3">
              <input
                className="flex-grow bg-white border border-outline-variant/30 rounded-xl px-6 py-4 focus:ring-2 focus:ring-primary focus:border-transparent outline-none shadow-sm transition-all text-on-surface"
                placeholder={t.home_cta_placeholder}
                type="email"
              />
              <button className="bg-on-surface text-surface px-8 py-4 rounded-xl font-bold hover:bg-primary hover:text-on-primary transition-all shadow-md hover:shadow-lg focus:ring-4 focus:ring-primary/20">
                {t.home_cta_btn}
              </button>
            </motion.form>
          </motion.div>
        </section>
      </main>

      {/* CSS for infinite scroll animation */}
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
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </>
  );
}
