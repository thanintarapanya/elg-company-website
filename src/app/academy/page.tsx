"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, Variants } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

type CourseCategory = "all" | "embedded" | "ai" | "hardware";

const COURSES = [
  {
    id: "embedded-linux",
    category: "embedded" as CourseCategory,
    levelEN: "Intermediate",
    levelTH: "ระดับกลาง",
    levelColor: "bg-primary-fixed text-on-primary-fixed-variant",
    duration: "12",
    titleEN: "Embedded Linux Systems",
    titleTH: "ระบบ Embedded Linux",
    descEN: "Master the kernel, driver development, and power management for industrial IoT applications.",
    descTH: "เชี่ยวชาญ kernel, การพัฒนา driver และการจัดการพลังงานสำหรับแอปพลิเคชัน IoT อุตสาหกรรม",
    topics: ["Kernel Modules", "U-Boot", "Yocto Project"],
    img: "https://images.unsplash.com/photo-1591462283993-9c5950a2fdbf?q=80&w=2670&auto=format&fit=crop",
  },
  {
    id: "edge-ai",
    category: "ai" as CourseCategory,
    levelEN: "Advanced",
    levelTH: "ระดับสูง",
    levelColor: "bg-tertiary-fixed text-on-tertiary-fixed-variant",
    duration: "8",
    titleEN: "Edge AI Implementation",
    titleTH: "การใช้งาน Edge AI",
    descEN: "Deploy deep learning models onto low-power hardware with latency optimization and pruning techniques.",
    descTH: "นำโมเดล deep learning ไปใช้บนฮาร์ดแวร์กำลังต่ำพร้อมการปรับแต่ง latency และเทคนิค pruning",
    topics: ["TensorFlow Lite", "NPU Optimization", "Quantization"],
    img: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: "hardware-design",
    category: "hardware" as CourseCategory,
    levelEN: "Beginner",
    levelTH: "ระดับเริ่มต้น",
    levelColor: "bg-secondary-fixed text-on-secondary-fixed",
    duration: "10",
    titleEN: "Custom Hardware Design Fundamentals",
    titleTH: "พื้นฐานการออกแบบฮาร์ดแวร์กำหนดเอง",
    descEN: "From schematic capture to PCB layout and DFM. Learn the standard tools used in silicon valley.",
    descTH: "จาก schematic capture ถึง PCB layout และ DFM เรียนรู้เครื่องมือมาตรฐานที่ใช้ใน Silicon Valley",
    topics: ["Altium Designer", "SI Analysis", "Prototyping"],
    img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2670&auto=format&fit=crop",
  },
  {
    id: "rtos-fundamentals",
    category: "embedded" as CourseCategory,
    levelEN: "Intermediate",
    levelTH: "ระดับกลาง",
    levelColor: "bg-primary-fixed text-on-primary-fixed-variant",
    duration: "6",
    titleEN: "RTOS Fundamentals & FreeRTOS",
    titleTH: "พื้นฐาน RTOS & FreeRTOS",
    descEN: "Understand real-time scheduling, task management, and inter-process communication with FreeRTOS.",
    descTH: "เข้าใจการจัดตาราง real-time, การจัดการงาน และการสื่อสารระหว่างกระบวนการด้วย FreeRTOS",
    topics: ["Task Scheduling", "Semaphores", "FreeRTOS Config"],
    img: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2670&auto=format&fit=crop",
  },
  {
    id: "ml-hardware",
    category: "ai" as CourseCategory,
    levelEN: "Advanced",
    levelTH: "ระดับสูง",
    levelColor: "bg-tertiary-fixed text-on-tertiary-fixed-variant",
    duration: "10",
    titleEN: "ML Hardware Accelerators",
    titleTH: "Hardware Accelerators สำหรับ ML",
    descEN: "Design and program custom AI accelerators using FPGAs and dedicated neural processing units.",
    descTH: "ออกแบบและโปรแกรม AI accelerators กำหนดเองโดยใช้ FPGA และ NPU เฉพาะทาง",
    topics: ["Verilog HDL", "HLS Toolflows", "NPU Architecture"],
    img: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=2670&auto=format&fit=crop",
  },
  {
    id: "pcb-advanced",
    category: "hardware" as CourseCategory,
    levelEN: "Advanced",
    levelTH: "ระดับสูง",
    levelColor: "bg-tertiary-fixed text-on-tertiary-fixed-variant",
    duration: "8",
    titleEN: "Advanced PCB & Signal Integrity",
    titleTH: "PCB ขั้นสูง & ความสมบูรณ์ของสัญญาณ",
    descEN: "High-speed PCB design techniques including impedance control, differential pairs, and EMI mitigation.",
    descTH: "เทคนิคการออกแบบ PCB ความเร็วสูง รวมถึงการควบคุม impedance, differential pairs และการลด EMI",
    topics: ["Impedance Control", "EMI Mitigation", "High-Speed Routing"],
    img: "https://images.unsplash.com/photo-1609743522653-52354461eb27?q=80&w=2670&auto=format&fit=crop",
  },
];

export default function AcademyPage() {
  const { lang, t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<CourseCategory>("all");

  const filtered = activeFilter === "all" ? COURSES : COURSES.filter((c) => c.category === activeFilter);

  const FILTERS: { key: CourseCategory; labelEN: string; labelTH: string }[] = [
    { key: "all", labelEN: t.academy_filter_all, labelTH: t.academy_filter_all },
    { key: "embedded", labelEN: t.academy_filter_embedded, labelTH: t.academy_filter_embedded },
    { key: "ai", labelEN: t.academy_filter_ai, labelTH: t.academy_filter_ai },
    { key: "hardware", labelEN: t.academy_filter_hardware, labelTH: t.academy_filter_hardware },
  ];

  return (
    <main className="min-h-screen pt-24">
      {/* Hero Section */}
      <motion.section
        className="relative px-6 py-20 md:py-32 overflow-hidden bg-surface"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="max-w-7xl mx-auto relative z-10 grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            className="max-w-2xl"
            variants={staggerContainer}
            initial="hidden"
            animate="show"
          >
            <motion.span variants={fadeUp} className="inline-block px-4 py-1 rounded-full bg-primary-fixed text-on-primary-fixed-variant text-xs font-bold tracking-widest mb-6 uppercase">
              {t.academy_label}
            </motion.span>
            <motion.h1 variants={fadeUp} className="text-5xl md:text-7xl font-headline text-on-background leading-[1.1] mb-8">
              {t.academy_title}
            </motion.h1>
            <motion.p variants={fadeUp} className="text-lg md:text-xl text-on-surface-variant leading-relaxed mb-10 font-body max-w-lg">
              {t.academy_subtitle}
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
              <a href="#courses" className="bg-primary text-on-primary px-8 py-4 rounded-lg font-bold shadow-lg hover:opacity-90 active:scale-95 transition-all text-center">
                {t.academy_explore}
              </a>
              <Link href="/contact" className="border border-outline-variant text-on-surface px-8 py-4 rounded-lg font-bold hover:bg-surface-container-low active:scale-95 transition-colors text-center">
                {t.academy_corporate}
              </Link>
            </motion.div>
          </motion.div>
          <motion.div
            className="relative hidden md:block"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl rotate-2">
              <img
                alt="Hardware Engineering Lab"
                className="w-full h-full object-cover"
                src="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2670&auto=format&fit=crop"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl border border-outline-variant/30 max-w-[240px]">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary">school</span>
                </div>
                <span className="font-headline text-xl italic">Join 2k+ Engineers</span>
              </div>
              <p className="text-xs text-on-surface-variant font-body">Accelerate your career with industry-recognized hardware and systems certification.</p>
            </div>
          </motion.div>
        </div>
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary-fixed/20 to-transparent pointer-events-none"></div>
      </motion.section>

      {/* Course Catalog Section */}
      <section className="py-24 px-6 bg-surface-container-low" id="courses">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <div>
              <h2 className="text-4xl md:text-5xl font-headline text-on-background mb-4">{t.academy_catalog}</h2>
              <p className="text-on-surface-variant max-w-md font-body italic text-lg">{t.academy_catalog_sub}</p>
            </div>
            {/* Functional Filter Buttons */}
            <div className="flex gap-3 flex-wrap">
              {FILTERS.map((f) => (
                <button
                  key={f.key}
                  onClick={() => setActiveFilter(f.key)}
                  className={`whitespace-nowrap px-6 py-2 rounded-full text-sm font-bold transition-all duration-200 ${
                    activeFilter === f.key
                      ? "bg-primary text-white shadow-md"
                      : "bg-white border border-outline-variant text-on-surface hover:border-primary hover:text-primary"
                  }`}
                >
                  {lang === "en" ? f.labelEN : f.labelTH}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Course Grid */}
          <motion.div
            key={activeFilter}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={staggerContainer}
            initial="hidden"
            animate="show"
          >
            {filtered.map((course) => (
              <motion.div
                key={course.id}
                variants={fadeUp}
                className="group bg-white rounded-xl overflow-hidden border border-outline-variant/40 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                <div className="h-48 overflow-hidden relative">
                  <img
                    alt={lang === "en" ? course.titleEN : course.titleTH}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    src={course.img}
                  />
                </div>
                <div className="p-8 flex flex-col flex-1">
                  <div className="flex justify-between items-start mb-4">
                    <span className={`${course.levelColor} px-3 py-1 rounded text-[10px] font-bold uppercase tracking-wider`}>
                      {lang === "en" ? `Level: ${course.levelEN}` : `ระดับ: ${course.levelTH}`}
                    </span>
                    <span className="text-on-surface-variant text-xs flex items-center font-body">
                      <span className="material-symbols-outlined text-sm mr-1">schedule</span>
                      {course.duration} {lang === "en" ? "Weeks" : "สัปดาห์"}
                    </span>
                  </div>
                  <h3 className="text-2xl font-headline text-on-background mb-4 group-hover:text-primary transition-colors">
                    {lang === "en" ? course.titleEN : course.titleTH}
                  </h3>
                  <p className="text-sm text-on-surface-variant font-body mb-6 leading-relaxed flex-1">
                    {lang === "en" ? course.descEN : course.descTH}
                  </p>
                  <div className="space-y-3 mb-8">
                    <p className="text-xs font-bold text-on-surface uppercase tracking-widest">
                      {lang === "en" ? "Key Topics:" : "หัวข้อหลัก:"}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {course.topics.map((topic) => (
                        <span key={topic} className="text-[11px] px-2 py-1 bg-surface-container rounded font-medium border border-outline-variant/20">
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>
                  <Link href="/contact" className="block text-center w-full py-3 rounded-lg border border-primary text-primary font-bold hover:bg-primary hover:text-white active:scale-95 transition-all text-sm">
                    {t.academy_view}
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <motion.section
        className="py-20 px-6 bg-surface border-y border-outline-variant/30"
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
          <div>
            <p className="text-4xl font-headline text-primary mb-2">{t.academy_stat1}</p>
            <p className="text-sm text-on-surface-variant font-body uppercase tracking-widest font-bold">{t.academy_stat1_label}</p>
          </div>
          <div>
            <p className="text-4xl font-headline text-primary mb-2">{t.academy_stat2}</p>
            <p className="text-sm text-on-surface-variant font-body uppercase tracking-widest font-bold">{t.academy_stat2_label}</p>
          </div>
          <div>
            <p className="text-4xl font-headline text-primary mb-2">{t.academy_stat3}</p>
            <p className="text-sm text-on-surface-variant font-body uppercase tracking-widest font-bold">{t.academy_stat3_label}</p>
          </div>
          <div>
            <p className="text-4xl font-headline text-primary mb-2">{t.academy_stat4}</p>
            <p className="text-sm text-on-surface-variant font-body uppercase tracking-widest font-bold">{t.academy_stat4_label}</p>
          </div>
        </div>
      </motion.section>

      {/* Newsletter / CTA */}
      <motion.section
        className="py-24 px-6"
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="max-w-5xl mx-auto bg-primary rounded-2xl p-8 md:p-16 text-center relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="absolute -top-24 -left-24 w-64 h-64 rounded-full border-[20px] border-white"></div>
            <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full border-[40px] border-white"></div>
          </div>
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-headline text-on-primary mb-6">{t.academy_cta_title}</h2>
            <p className="text-on-primary/90 font-body max-w-xl mx-auto mb-10 text-lg">{t.academy_cta_desc}</p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input
                className="flex-grow px-6 py-4 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/60 focus:ring-2 focus:ring-white/50 focus:outline-none backdrop-blur-sm"
                placeholder={lang === "en" ? "Engineering email address" : "อีเมลวิศวกรรม"}
                type="email"
                required
              />
              <button className="bg-white text-primary px-8 py-4 rounded-lg font-bold hover:bg-surface transition-colors">
                {t.academy_cta_btn}
              </button>
            </form>
          </div>
        </div>
      </motion.section>
    </main>
  );
}
