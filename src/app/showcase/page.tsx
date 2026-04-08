"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.12 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

// ── i18n helpers ──────────────────────────────────────────────────────────────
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

// ── Filter definitions ────────────────────────────────────────────────────────
const INDUSTRY_FILTERS = [
  "All Industries",
  "Industrial Automation",
  "Medical Systems",
  "Automotive",
  "Agriculture",
  "Smart Home",
  "Educational",
  "Entertainment",
  "Energy Management",
];

const SERVICE_FILTERS = [
  "All Services",
  "Embedded Linux & RTOS",
  "Embedded AI",
  "Embedded IoT",
  "Software Development with UX/UI",
];

// ── Project data ──────────────────────────────────────────────────────────────
type Project = {
  id: string;
  titleEN: string;
  titleTH: string;
  category: string;
  services: string[];
  img: string;
  challengeEN: string;
  challengeTH: string;
  solutions: string[];
  outcomeEN: string;
  outcomeTH: string;
  outcomeDetailEN: string;
  outcomeDetailTH: string;
  quoteEN: string;
  quoteTH: string;
  quoteAuthor: string;
  customerLogo: number | null;
  metrics: { value: string; labelEN: string; labelTH: string }[];
};

const PROJECTS: Project[] = [
  {
    id: "neuropath-surgical",
    titleEN: "NeuroPath Surgical Assistant",
    titleTH: "ผู้ช่วยการผ่าตัด NeuroPath",
    category: "Medical Systems",
    services: ["Embedded Linux & RTOS", "Embedded AI"],
    img: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=2000&auto=format&fit=crop",
    challengeEN: "Latency in haptic feedback loops during remote microsurgery caused operator fatigue and increased procedural risk.",
    challengeTH: "ความล่าช้าในลูปการตอบสนอง haptic ระหว่างการผ่าตัดระยะไกลทำให้ผู้ปฏิบัติงานล้าและเพิ่มความเสี่ยงในขั้นตอน",
    solutions: ["RTOS Optimization", "Edge AI Filtering", "Sub-1ms Haptics"],
    outcomeEN: "40% Latency Reduction",
    outcomeTH: "ลดความล่าช้า 40%",
    outcomeDetailEN: "FDA Class II Compliance achieved.",
    outcomeDetailTH: "ผ่านมาตรฐาน FDA Class II",
    quoteEN: "ELG's integration of low-latency haptics transformed our surgical suite from a concept to a market leader.",
    quoteTH: "การผสาน haptic เวลาตอบสนองต่ำของ ELG เปลี่ยนห้องผ่าตัดของเราจากแนวคิดสู่ผู้นำตลาด",
    quoteAuthor: "— CTO, MedTech Global",
    customerLogo: 21,
    metrics: [{ value: "40%", labelEN: "Latency Reduction", labelTH: "ลดความล่าช้า" }, { value: "99.99%", labelEN: "Uptime", labelTH: "Uptime" }],
  },
  {
    id: "omnistack-logistics",
    titleEN: "OmniStack Logistics Hub",
    titleTH: "ศูนย์โลจิสติกส์ OmniStack",
    category: "Industrial Automation",
    services: ["Embedded Linux & RTOS", "Embedded IoT"],
    img: "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=2670&auto=format&fit=crop",
    challengeEN: "Sorting error rates exceeded 5% during peak seasonal demand at a Tier-1 global logistics terminal.",
    challengeTH: "อัตราข้อผิดพลาดในการจัดเรียงเกิน 5% ในช่วงความต้องการสูงสุดของฤดูกาล",
    solutions: ["Computer Vision", "FPGA Acceleration", "Real-Time PLC"],
    outcomeEN: "99.8% Sorting Accuracy",
    outcomeTH: "ความแม่นยำในการจัดเรียง 99.8%",
    outcomeDetailEN: "2.4M items processed per week.",
    outcomeDetailTH: "ประมวลผล 2.4 ล้านชิ้นต่อสัปดาห์",
    quoteEN: "The precision achieved by the FPGA implementation surpassed all our expectations for high-volume sorting.",
    quoteTH: "ความแม่นยำที่ได้จากการใช้ FPGA เกินความคาดหวังทั้งหมดของเราสำหรับการจัดเรียงปริมาณสูง",
    quoteAuthor: "— VP Engineering, Logistics Corp",
    customerLogo: 19,
    metrics: [{ value: "99.8%", labelEN: "Accuracy", labelTH: "ความแม่นยำ" }, { value: "2.4M", labelEN: "Items/Week", labelTH: "ชิ้น/สัปดาห์" }],
  },
  {
    id: "vshift-thermal",
    titleEN: "V-Shift Thermal Management",
    titleTH: "ระบบจัดการความร้อน V-Shift",
    category: "Automotive",
    services: ["Embedded Linux & RTOS", "Embedded AI"],
    img: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?q=80&w=2672&auto=format&fit=crop",
    challengeEN: "Battery thermal runaway risk during rapid charging cycles in extreme arid climates (up to 50°C ambient).",
    challengeTH: "ความเสี่ยงแบตเตอรี่ร้อนเกินระหว่างรอบการชาร์จเร็วในสภาพอากาศแห้งแล้งสุดขีด (สูงถึง 50°C)",
    solutions: ["Predictive Thermal Control", "CAN-Bus Optimization", "Custom Sensor Arrays"],
    outcomeEN: "22% Range Efficiency Gain",
    outcomeTH: "เพิ่มประสิทธิภาพระยะทาง 22%",
    outcomeDetailEN: "Zero thermal incidents in 1M fleet miles.",
    outcomeDetailTH: "ไม่มีเหตุการณ์ความร้อนใน 1 ล้านไมล์",
    quoteEN: "ELG's engineering team solved a cooling bottleneck that three other vendors couldn't crack.",
    quoteTH: "ทีมวิศวกรรมของ ELG แก้ปัญหาคอขวดการระบายความร้อนที่ผู้จำหน่ายสามรายอื่นไม่สามารถแก้ได้",
    quoteAuthor: "— Head of R&D, VoltEV Automotive",
    customerLogo: 22,
    metrics: [{ value: "22%", labelEN: "Range Gain", labelTH: "ระยะทางเพิ่มขึ้น" }, { value: "0", labelEN: "Thermal Incidents", labelTH: "เหตุการณ์ความร้อน" }],
  },
  {
    id: "agri-sense-platform",
    titleEN: "AgriSense IoT Platform",
    titleTH: "แพลตฟอร์ม AgriSense IoT",
    category: "Agriculture",
    services: ["Embedded IoT", "Embedded AI"],
    img: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=2670&auto=format&fit=crop",
    challengeEN: "Remote paddy farms lacked real-time soil and climate data to optimize irrigation, causing 30% water waste.",
    challengeTH: "ฟาร์มนาข้าวห่างไกลขาดข้อมูลดินและสภาพอากาศแบบเรียลไทม์เพื่อปรับการชลประทาน ทำให้สูญเสียน้ำ 30%",
    solutions: ["LPWAN Sensor Network", "Edge AI Soil Analysis", "Solar-Powered Nodes"],
    outcomeEN: "30% Water Savings",
    outcomeTH: "ประหยัดน้ำ 30%",
    outcomeDetailEN: "Yield improved by 18% in pilot season.",
    outcomeDetailTH: "ผลผลิตเพิ่มขึ้น 18% ในฤดูกาลนำร่อง",
    quoteEN: "Our farms now run smarter than ever. The sensor data helped us cut costs and double our productivity insights.",
    quoteTH: "ฟาร์มของเราทำงานฉลาดกว่าเดิม ข้อมูลเซ็นเซอร์ช่วยให้เราลดต้นทุนและเพิ่มข้อมูลเชิงลึกด้านผลผลิตเป็นสองเท่า",
    quoteAuthor: "— Farm Operations Lead, GreenHarvest Co.",
    customerLogo: 23,
    metrics: [{ value: "30%", labelEN: "Water Saved", labelTH: "ประหยัดน้ำ" }, { value: "18%", labelEN: "Yield Increase", labelTH: "ผลผลิตเพิ่ม" }],
  },
  {
    id: "nexthome-hub",
    titleEN: "NextHome Central Hub",
    titleTH: "NextHome Hub ส่วนกลาง",
    category: "Smart Home",
    services: ["Embedded IoT", "Software Development with UX/UI"],
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=2670&auto=format&fit=crop",
    challengeEN: "Existing smart home hubs relied on cloud-only processing, causing latency spikes and privacy concerns for premium users.",
    challengeTH: "ฮับบ้านอัจฉริยะที่มีอยู่พึ่งพาการประมวลผลบน cloud เท่านั้น ทำให้ความล่าช้าพุ่งสูงและเกิดความกังวลด้านความเป็นส่วนตัว",
    solutions: ["Local Embedded Linux Gateway", "Matter/Thread Protocol Stack", "Zero-Cloud AI Inference"],
    outcomeEN: "< 20ms Local Latency",
    outcomeTH: "ความล่าช้าภายใน < 20ms",
    outcomeDetailEN: "100% on-premise data processing.",
    outcomeDetailTH: "ประมวลผลข้อมูล 100% บน premise",
    quoteEN: "The hub feels instant. Our customers noticed the difference on day one — no lag, no cloud dependency.",
    quoteTH: "ฮับรู้สึกทันที ลูกค้าของเราสังเกตเห็นความแตกต่างตั้งแต่วันแรก ไม่มีความล่าช้า ไม่ต้องพึ่งพา cloud",
    quoteAuthor: "— Product Director, Luminary Homes",
    customerLogo: 24,
    metrics: [{ value: "<20ms", labelEN: "Response Time", labelTH: "เวลาตอบสนอง" }, { value: "100%", labelEN: "On-Premise", labelTH: "บน Premise" }],
  },
  {
    id: "edulearn-platform",
    titleEN: "EduLearn Adaptive LMS",
    titleTH: "ระบบ EduLearn Adaptive LMS",
    category: "Educational",
    services: ["Software Development with UX/UI", "Embedded AI"],
    img: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=2622&auto=format&fit=crop",
    challengeEN: "Remote learning platforms lacked real-time adaptive difficulty adjustment, leading to high student drop-off rates.",
    challengeTH: "แพลตฟอร์มการเรียนรู้ระยะไกลขาดการปรับความยากแบบ adaptive แบบเรียลไทม์ ทำให้นักเรียนออกจากหลักสูตรสูง",
    solutions: ["Adaptive AI Engine", "Low-Latency UX", "Offline-First Architecture"],
    outcomeEN: "35% Engagement Increase",
    outcomeTH: "ผู้เรียนมีส่วนร่วมเพิ่ม 35%",
    outcomeDetailEN: "Deployed across 50+ schools in Southeast Asia.",
    outcomeDetailTH: "ใช้งานใน 50+ โรงเรียนในเอเชียตะวันออกเฉียงใต้",
    quoteEN: "The platform adapts to each student's pace — it's transformed how our teachers deliver lessons.",
    quoteTH: "แพลตฟอร์มปรับตามจังหวะของนักเรียนแต่ละคน ได้เปลี่ยนวิธีที่ครูของเราสอนบทเรียน",
    quoteAuthor: "— Principal, Modern Learning Academy",
    customerLogo: 25,
    metrics: [{ value: "35%", labelEN: "Engagement Up", labelTH: "การมีส่วนร่วมเพิ่ม" }, { value: "50+", labelEN: "Schools", labelTH: "โรงเรียน" }],
  },
  {
    id: "mediastream-entertainment",
    titleEN: "MediaStream Edge Broadcaster",
    titleTH: "MediaStream Edge Broadcaster",
    category: "Entertainment",
    services: ["Embedded Linux & RTOS", "Software Development with UX/UI"],
    img: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?q=80&w=2670&auto=format&fit=crop",
    challengeEN: "Live event streaming suffered 3–5 second latency over standard cloud pipelines, breaking real-time audience interaction.",
    challengeTH: "การสตรีมงานสดมีความล่าช้า 3-5 วินาทีผ่านสาย cloud มาตรฐาน ทำให้การมีปฏิสัมพันธ์แบบเรียลไทม์กับผู้ชมเสียหาย",
    solutions: ["Custom Linux Broadcast Stack", "WebRTC Edge Node", "HLS Optimization"],
    outcomeEN: "<500ms Stream Latency",
    outcomeTH: "ความล่าช้าสตรีม <500ms",
    outcomeDetailEN: "10,000 concurrent viewers at launch event.",
    outcomeDetailTH: "ผู้ชมพร้อมกัน 10,000 คนในงานเปิดตัว",
    quoteEN: "Audience interaction finally feels live — the latency drop was a game changer for our events.",
    quoteTH: "การมีปฏิสัมพันธ์กับผู้ชมรู้สึกสดในที่สุด การลดความล่าช้าเป็นตัวเปลี่ยนเกมสำหรับงานของเรา",
    quoteAuthor: "— CTO, LiveSpark Events",
    customerLogo: 26,
    metrics: [{ value: "<500ms", labelEN: "Latency", labelTH: "ความล่าช้า" }, { value: "10K", labelEN: "Concurrent", labelTH: "ผู้ชมพร้อมกัน" }],
  },
  {
    id: "powerwatch-energy",
    titleEN: "PowerWatch Energy Dashboard",
    titleTH: "แดชบอร์ดพลังงาน PowerWatch",
    category: "Energy Management",
    services: ["Embedded IoT", "Software Development with UX/UI"],
    img: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=2670&auto=format&fit=crop",
    challengeEN: "Industrial facilities had no real-time visibility into granular energy consumption, causing 20% energy overspend.",
    challengeTH: "สิ่งอำนวยความสะดวกอุตสาหกรรมไม่มีการมองเห็นการใช้พลังงานแบบละเอียดแบบเรียลไทม์ ทำให้ใช้พลังงานเกิน 20%",
    solutions: ["IoT Energy Metering", "Real-Time Dashboard", "Anomaly Detection AI"],
    outcomeEN: "20% Energy Cost Reduction",
    outcomeTH: "ลดค่าพลังงาน 20%",
    outcomeDetailEN: "ROI achieved within 6 months of deployment.",
    outcomeDetailTH: "ROI ภายใน 6 เดือนหลังติดตั้ง",
    quoteEN: "We finally understand where every watt goes. ELG built us the control room of the future.",
    quoteTH: "เราเข้าใจในที่สุดว่าทุกวัตต์ไปไหน ELG สร้างห้องควบคุมแห่งอนาคตให้เรา",
    quoteAuthor: "— Head of Facilities, TechPark Bangkok",
    customerLogo: 20,
    metrics: [{ value: "20%", labelEN: "Cost Reduction", labelTH: "ลดต้นทุน" }, { value: "6mo", labelEN: "ROI Timeline", labelTH: "ระยะเวลา ROI" }],
  },
];

const LOGO_NUMS = [19, 20, 21, 22, 23, 24, 25, 26, 27];

// ── Page component ────────────────────────────────────────────────────────────
function ShowcaseContent() {
  const searchParams = useSearchParams();
  const { lang, t } = useLanguage();

  const [activeIndustry, setActiveIndustry] = useState("All Industries");
  const [activeService, setActiveService] = useState("All Services");

  useEffect(() => {
    const svc = searchParams.get("service");
    if (svc && SERVICE_FILTERS.includes(svc)) {
      setActiveService(svc);
    }
  }, [searchParams]);

  const filtered = PROJECTS.filter((p) => {
    const industryMatch = activeIndustry === "All Industries" || p.category === activeIndustry;
    const serviceMatch = activeService === "All Services" || p.services.includes(activeService);
    return industryMatch && serviceMatch;
  });

  return (
    <main className="pt-24 pb-16">
      {/* Hero Section */}
      <motion.header
        className="max-w-7xl mx-auto px-6 text-center mb-16"
        variants={staggerContainer}
        initial="hidden"
        animate="show"
      >
        <motion.div variants={fadeUp} className="inline-block px-4 py-1.5 bg-primary-fixed text-on-primary-fixed-variant rounded-full text-xs font-bold tracking-widest uppercase mb-6">
          {t.showcase_label}
        </motion.div>
        <motion.h1 variants={fadeUp} className="font-headline text-5xl md:text-7xl text-on-background leading-tight mb-8 max-w-4xl mx-auto italic">
          {t.showcase_title}
        </motion.h1>
        <motion.p variants={fadeUp} className="text-on-surface-variant text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed">
          {t.showcase_subtitle}
        </motion.p>
      </motion.header>

      {/* Customer Logo Strip */}
      <motion.section
        className="border-y border-outline-variant/20 bg-surface-container-lowest py-10 mb-16 overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <p className="text-center text-[10px] font-bold uppercase tracking-[0.2em] text-outline mb-8">
          {t.showcase_customers}
        </p>
        <div className="relative w-full overflow-hidden">
          <div className="flex gap-16 animate-logo-scroll" style={{ width: "max-content" }}>
            {[...LOGO_NUMS, ...LOGO_NUMS].map((num, i) => (
              <div
                key={i}
                className="relative h-14 w-44 flex-shrink-0 flex items-center justify-center opacity-60 hover:opacity-100 grayscale hover:grayscale-0 hover:scale-125 hover:z-10 transition-all duration-300 cursor-pointer"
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
      </motion.section>

      {/* Filter UI */}
      <motion.section
        className="max-w-7xl mx-auto px-6 mb-14"
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
      >
        {/* Industry Row — wraps to show all chips fully */}
        <div className="mb-6">
          <p className="text-center text-[10px] font-bold uppercase tracking-widest text-outline mb-3">
            {t.showcase_filter_industry}
          </p>
          <div className="flex flex-wrap gap-2 justify-center">
            {INDUSTRY_FILTERS.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveIndustry(filter)}
                className={`whitespace-nowrap px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 active:scale-95 ${
                  activeIndustry === filter
                    ? "bg-primary text-on-primary shadow-md"
                    : "bg-surface-container text-on-surface-variant hover:bg-surface-container-high"
                }`}
              >
                {lang === "en" ? INDUSTRY_LABELS[filter].en : INDUSTRY_LABELS[filter].th}
              </button>
            ))}
          </div>
        </div>

        {/* Service Row — wraps to show all chips fully */}
        <div>
          <p className="text-center text-[10px] font-bold uppercase tracking-widest text-outline mb-3">
            {t.showcase_filter_service}
          </p>
          <div className="flex flex-wrap gap-2 justify-center">
            {SERVICE_FILTERS.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveService(filter)}
                className={`whitespace-nowrap px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 active:scale-95 ${
                  activeService === filter
                    ? "bg-on-surface text-surface shadow-md"
                    : "bg-surface-container text-on-surface-variant hover:bg-surface-container-high"
                }`}
              >
                {lang === "en" ? SERVICE_LABELS[filter].en : SERVICE_LABELS[filter].th}
              </button>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Project Cards */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={activeIndustry + activeService}
            className="grid grid-cols-1 lg:grid-cols-2 gap-10"
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
          >
            {filtered.map((project) => (
              <motion.div
                key={project.id}
                variants={fadeUp}
                layout
                className="group bg-surface-container-low rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-outline-variant/30 flex flex-col"
              >
                {/* Image */}
                <div className="aspect-video relative overflow-hidden">
                  <img
                    alt={lang === "en" ? project.titleEN : project.titleTH}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    src={project.img}
                  />
                  <div className="absolute top-4 left-4 bg-surface-bright/90 backdrop-blur px-3 py-1 rounded text-[10px] font-bold uppercase tracking-tighter text-primary">
                    {lang === "en" ? INDUSTRY_LABELS[project.category]?.en : INDUSTRY_LABELS[project.category]?.th}
                  </div>
                  {/* Customer Logo Overlay */}
                  {project.customerLogo && (
                    <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur rounded-xl p-2 shadow-md w-20 h-10 flex items-center justify-center">
                      <Image
                        src={`/Customer Logo/${project.customerLogo}.png`}
                        alt="Customer"
                        width={64}
                        height={32}
                        className="object-contain"
                        style={{ mixBlendMode: "multiply" }}
                      />
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-8 flex-1 flex flex-col">
                  {/* Service tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.services.map((svc) => (
                      <span key={svc} className="px-3 py-1 bg-primary/8 text-primary border border-primary/20 rounded-full text-[10px] font-bold uppercase tracking-wider">
                        {svc}
                      </span>
                    ))}
                  </div>

                  <h2 className="font-headline text-3xl mb-4 group-hover:text-primary transition-colors">
                    {lang === "en" ? project.titleEN : project.titleTH}
                  </h2>
                  <div className="space-y-5 flex-1">
                    <div>
                      <h3 className="text-[10px] uppercase tracking-widest text-outline font-bold mb-1">{t.showcase_challenge}</h3>
                      <p className="text-sm text-on-surface-variant leading-relaxed">
                        {lang === "en" ? project.challengeEN : project.challengeTH}
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-5">
                      <div>
                        <h3 className="text-[10px] uppercase tracking-widest text-outline font-bold mb-2">{t.showcase_solutions}</h3>
                        <ul className="space-y-1">
                          {project.solutions.map((s) => (
                            <li key={s} className="text-sm flex items-center gap-2">
                              <span className="w-1.5 h-1.5 bg-primary rounded-full shrink-0" />
                              {s}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-[10px] uppercase tracking-widest text-outline font-bold mb-2">{t.showcase_outcome}</h3>
                        <p className="text-sm font-bold text-on-surface">
                          {lang === "en" ? project.outcomeEN : project.outcomeTH}
                        </p>
                        <p className="text-[11px] text-on-surface-variant mt-1">
                          {lang === "en" ? project.outcomeDetailEN : project.outcomeDetailTH}
                        </p>
                      </div>
                    </div>
                    {/* Metrics */}
                    <div className="flex gap-6 pt-3 border-t border-outline-variant/20">
                      {project.metrics.map((m) => (
                        <div key={m.labelEN}>
                          <div className="text-xl font-headline text-primary">{m.value}</div>
                          <div className="text-[10px] font-bold text-outline uppercase tracking-widest">
                            {lang === "en" ? m.labelEN : m.labelTH}
                          </div>
                        </div>
                      ))}
                    </div>
                    {/* Quote */}
                    <div className="pt-4 border-t border-outline-variant/20 italic text-on-surface-variant font-headline text-base">
                      &ldquo;{lang === "en" ? project.quoteEN : project.quoteTH}&rdquo;
                      <span className="block not-italic font-body text-xs font-bold text-on-surface mt-1">{project.quoteAuthor}</span>
                    </div>
                  </div>
                  {/* CTA */}
                  <Link
                    href={`/showcase/${project.id}`}
                    className="mt-6 inline-flex items-center gap-2 py-2 text-primary font-bold border-b-2 border-primary/10 hover:border-primary transition-all group/btn self-start"
                  >
                    {t.showcase_read}
                    <span className="material-symbols-outlined text-lg transition-transform group-hover/btn:translate-x-1">
                      arrow_forward
                    </span>
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-24 text-on-surface-variant">
            <span className="material-symbols-outlined text-6xl mb-4 block opacity-30">search_off</span>
            <p className="text-xl font-headline">{t.showcase_empty}</p>
          </motion.div>
        )}
      </section>

      {/* Metrics Bar */}
      <motion.section
        className="bg-surface-container-highest py-16 mb-24"
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          {[
            { value: "150+", labelEN: "Projects Delivered", labelTH: "โปรเจกต์ที่ส่งมอบ" },
            { value: "12", labelEN: "Global Patents", labelTH: "สิทธิบัตรทั่วโลก" },
            { value: "98%", labelEN: "Client Retention", labelTH: "การรักษาลูกค้า" },
            { value: "8", labelEN: "Industries Served", labelTH: "อุตสาหกรรมที่ให้บริการ" },
          ].map((m) => (
            <div key={m.labelEN}>
              <div className="font-headline text-4xl text-primary mb-1">{m.value}</div>
              <div className="text-[10px] uppercase font-bold tracking-widest text-outline">
                {lang === "en" ? m.labelEN : m.labelTH}
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      {/* CTA */}
      <motion.section
        className="max-w-3xl mx-auto px-6 text-center pb-24"
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
      >
        <h2 className="font-headline text-4xl mb-6 italic text-on-background">{t.showcase_cta_title}</h2>
        <p className="text-on-surface-variant mb-10 text-lg">{t.showcase_cta_subtitle}</p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/contact" className="w-full sm:w-auto bg-primary text-on-primary px-10 py-4 rounded-xl font-bold hover:opacity-90 active:scale-95 transition-all shadow-md">
            {t.showcase_cta_btn1}
          </Link>
          <Link href="/blog" className="w-full sm:w-auto bg-transparent border border-outline text-on-surface px-10 py-4 rounded-xl font-bold hover:bg-surface-container-high transition-all active:scale-95">
            {t.showcase_cta_btn2}
          </Link>
        </div>
      </motion.section>

      {/* CSS for logo scroll */}
      <style jsx global>{`
        @keyframes logoScroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-logo-scroll {
          animation: logoScroll 28s linear infinite;
        }
        .animate-logo-scroll:hover {
          animation-play-state: paused;
        }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </main>
  );
}

export default function ShowcasePage() {
  return (
    <Suspense fallback={null}>
      <ShowcaseContent />
    </Suspense>
  );
}
