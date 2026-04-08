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

type ProductCategory = "all" | "industrial" | "embedded" | "peripherals";

const PRODUCTS = [
  {
    id: "elg-edge-pro",
    category: "industrial" as ProductCategory,
    nameEN: "ELG Edge Pro IoT Gateway",
    nameTH: "ELG Edge Pro IoT Gateway",
    price: "$249.00",
    descEN: "A ruggedized gateway for massive sensor arrays. Features integrated LTE-M, dual Ethernet, and end-to-end hardware encryption.",
    descTH: "เกตเวย์ที่ทนทานสำหรับอาร์เรย์เซ็นเซอร์ขนาดใหญ่ รองรับ LTE-M, dual Ethernet และการเข้ารหัสฮาร์ดแวร์ครบวงจร",
    img: "https://images.unsplash.com/photo-1600069226367-4bd4cb880ba3?q=80&w=2000&auto=format&fit=crop",
    specs: [
      { icon: "memory", valueEN: "ARM Cortex-A72", valueTH: "ARM Cortex-A72" },
      { icon: "lan", valueEN: "2x Gigabit RJ45", valueTH: "2x Gigabit RJ45" },
      { icon: "shield", valueEN: "TPM 2.0 Secure", valueTH: "ความปลอดภัย TPM 2.0" },
      { icon: "settings_input_component", valueEN: "Industrial RS485", valueTH: "RS485 อุตสาหกรรม" },
    ],
  },
  {
    id: "embedded-devboard",
    category: "embedded" as ProductCategory,
    nameEN: "Embedded Linux Dev Board v2",
    nameTH: "บอร์ดพัฒนา Embedded Linux v2",
    price: "$129.00",
    descEN: "The gold standard for embedded prototyping. Native Yocto and Debian support with high-density pinout.",
    descTH: "มาตรฐานทองคำสำหรับการสร้างต้นแบบ embedded รองรับ Yocto และ Debian แบบ native พร้อม pinout ความหนาแน่นสูง",
    img: "https://images.unsplash.com/photo-1591462283993-9c5950a2fdbf?q=80&w=2000&auto=format&fit=crop",
    specs: [
      { icon: "memory", valueEN: "4GB LPDDR4", valueTH: "4GB LPDDR4" },
      { icon: "sd_storage", valueEN: "16GB eMMC 5.1", valueTH: "16GB eMMC 5.1" },
      { icon: "wifi", valueEN: "Wi-Fi 6 / BT 5.2", valueTH: "Wi-Fi 6 / BT 5.2" },
      { icon: "grid_view", valueEN: "40-Pin GPIO Header", valueTH: "GPIO Header 40 พิน" },
    ],
  },
  {
    id: "rtos-mcu",
    category: "embedded" as ProductCategory,
    nameEN: "RTOS-Ready Microcontroller",
    nameTH: "ไมโครคอนโทรลเลอร์พร้อม RTOS",
    price: "$45.00",
    descEN: "Low-power, high-determinism MCU designed for real-time applications and battery-operated remote sensors.",
    descTH: "MCU กำลังต่ำ ความแน่นอนสูง ออกแบบสำหรับแอปพลิเคชัน real-time และเซ็นเซอร์ระยะไกลที่ใช้แบตเตอรี่",
    img: "https://images.unsplash.com/photo-1549419137-c88c7f76329c?q=80&w=2000&auto=format&fit=crop",
    specs: [
      { icon: "bolt", valueEN: "Ultra-Low 5uA Sleep", valueTH: "สลีป 5uA ต่ำมาก" },
      { icon: "speed", valueEN: "240MHz Dual-Core", valueTH: "Dual-Core 240MHz" },
      { icon: "timer", valueEN: "Real-Time Precision", valueTH: "ความแม่นยำ Real-Time" },
      { icon: "usb", valueEN: "USB-C PD Ready", valueTH: "USB-C PD พร้อมใช้" },
    ],
  },
  {
    id: "ai-inference-module",
    category: "embedded" as ProductCategory,
    nameEN: "Edge AI Inference Module",
    nameTH: "โมดูล Edge AI Inference",
    price: "$189.00",
    descEN: "Dedicated NPU module for on-device ML inference. Supports TensorFlow Lite and ONNX with 4 TOPS performance.",
    descTH: "โมดูล NPU เฉพาะทางสำหรับ ML inference บนอุปกรณ์ รองรับ TensorFlow Lite และ ONNX ด้วยประสิทธิภาพ 4 TOPS",
    img: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=2000&auto=format&fit=crop",
    specs: [
      { icon: "psychology", valueEN: "4 TOPS NPU", valueTH: "NPU 4 TOPS" },
      { icon: "memory", valueEN: "2GB LPDDR4X", valueTH: "2GB LPDDR4X" },
      { icon: "bolt", valueEN: "3W Max Power", valueTH: "กำลังไฟสูงสุด 3W" },
      { icon: "hub", valueEN: "PCIe / USB 3.0", valueTH: "PCIe / USB 3.0" },
    ],
  },
  {
    id: "industrial-gateway-pro",
    category: "industrial" as ProductCategory,
    nameEN: "Industrial Gateway Pro X",
    nameTH: "Industrial Gateway Pro X",
    price: "$399.00",
    descEN: "Enterprise-grade industrial gateway supporting MQTT, Modbus, OPC-UA for factory floor integration.",
    descTH: "เกตเวย์อุตสาหกรรมระดับ Enterprise รองรับ MQTT, Modbus, OPC-UA สำหรับการผสานรวมพื้นที่โรงงาน",
    img: "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=2000&auto=format&fit=crop",
    specs: [
      { icon: "lan", valueEN: "4x Industrial LAN", valueTH: "LAN อุตสาหกรรม 4 พอร์ต" },
      { icon: "lock", valueEN: "Hardware VPN", valueTH: "VPN ฮาร์ดแวร์" },
      { icon: "thermostat", valueEN: "-40°C to 85°C", valueTH: "-40°C ถึง 85°C" },
      { icon: "settings_input_component", valueEN: "Modbus RTU/TCP", valueTH: "Modbus RTU/TCP" },
    ],
  },
  {
    id: "usb-canbus",
    category: "peripherals" as ProductCategory,
    nameEN: "USB-to-CAN Bus Adapter",
    nameTH: "อะแดปเตอร์ USB เป็น CAN Bus",
    price: "$79.00",
    descEN: "High-speed USB 2.0 to CAN Bus adapter for automotive and industrial development with SocketCAN support.",
    descTH: "อะแดปเตอร์ USB 2.0 ไปยัง CAN Bus ความเร็วสูงสำหรับการพัฒนายานยนต์และอุตสาหกรรมพร้อมการรองรับ SocketCAN",
    img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2000&auto=format&fit=crop",
    specs: [
      { icon: "usb", valueEN: "USB 2.0 Host", valueTH: "USB 2.0 Host" },
      { icon: "speed", valueEN: "1 Mbit/s CAN", valueTH: "CAN 1 Mbit/s" },
      { icon: "code", valueEN: "SocketCAN Compat.", valueTH: "รองรับ SocketCAN" },
      { icon: "developer_board", valueEN: "Linux/Win Driver", valueTH: "ไดรเวอร์ Linux/Win" },
    ],
  },
];

export default function ProductsPage() {
  const { lang, t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<ProductCategory>("all");

  const filtered = activeFilter === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.category === activeFilter);

  const FILTERS: { key: ProductCategory; labelEN: string; labelTH: string }[] = [
    { key: "all", labelEN: t.products_filter_all, labelTH: t.products_filter_all },
    { key: "industrial", labelEN: t.products_filter_industrial, labelTH: t.products_filter_industrial },
    { key: "embedded", labelEN: t.products_filter_embedded, labelTH: t.products_filter_embedded },
    { key: "peripherals", labelEN: t.products_filter_peripherals, labelTH: t.products_filter_peripherals },
  ];

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <motion.section
        className="relative pt-20 pb-32 px-6 overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            className="max-w-3xl"
            variants={staggerContainer}
            initial="hidden"
            animate="show"
          >
            <motion.span variants={fadeUp} className="text-primary font-label font-bold tracking-widest uppercase text-xs mb-4 block">
              {t.products_label}
            </motion.span>
            <motion.h1 variants={fadeUp} className="text-5xl md:text-7xl font-headline text-on-background leading-[0.95] tracking-tight mb-8">
              {lang === "en" ? (
                <>High-Performance <br/><span className="italic">IoT & Development</span> <br/>Boards.</>
              ) : (
                <>บอร์ด IoT และบอร์ดพัฒนา<br/><span className="italic">ประสิทธิภาพสูง</span></>
              )}
            </motion.h1>
            <motion.p variants={fadeUp} className="text-on-surface-variant text-lg md:text-xl font-body max-w-xl leading-relaxed mb-10">
              {t.products_subtitle}
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
              <a href="#gallery" className="bg-primary text-on-primary px-8 py-4 rounded-lg font-body font-bold hover:opacity-90 active:scale-95 transition-all shadow-md">
                {t.products_explore}
              </a>
              <Link href="/contact" className="border border-outline text-on-surface px-8 py-4 rounded-lg font-body font-bold hover:bg-surface-variant active:scale-95 transition-colors">
                {t.products_docs}
              </Link>
            </motion.div>
          </motion.div>
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-full -z-0 opacity-20 pointer-events-none">
          <div className="w-full h-full bg-[radial-gradient(circle_at_60%_40%,#c2652a_0%,transparent_60%)]"></div>
        </div>
      </motion.section>

      {/* Product Gallery */}
      <section className="py-24 px-6 bg-surface-container-low" id="gallery">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div>
              <h2 className="text-4xl font-headline text-on-background mb-4">{t.products_collection}</h2>
              <p className="text-on-surface-variant font-body max-w-md">{t.products_collection_sub}</p>
            </div>
            {/* Functional Filter Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              {FILTERS.map((f) => (
                <button
                  key={f.key}
                  onClick={() => setActiveFilter(f.key)}
                  className={`whitespace-nowrap px-5 py-2 rounded-full text-sm font-bold transition-all duration-200 border ${
                    activeFilter === f.key
                      ? "bg-primary text-on-primary border-primary shadow-md"
                      : "border-outline-variant text-on-surface-variant hover:border-primary hover:text-primary bg-white"
                  }`}
                >
                  {lang === "en" ? f.labelEN : f.labelTH}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Grid */}
          <motion.div
            key={activeFilter}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
            variants={staggerContainer}
            initial="hidden"
            animate="show"
          >
            {filtered.map((product) => (
              <motion.div
                key={product.id}
                variants={fadeUp}
                className="group bg-surface-container-lowest rounded-xl p-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col"
              >
                <div className="aspect-square mb-8 bg-surface-variant/30 rounded-lg overflow-hidden">
                  <img
                    className="w-full h-full object-cover mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
                    alt={lang === "en" ? product.nameEN : product.nameTH}
                    src={product.img}
                  />
                </div>
                <div className="space-y-4 flex-1 flex flex-col">
                  <div className="flex justify-between items-start">
                    <h3 className="text-2xl font-headline text-on-background group-hover:text-primary transition-colors pr-4">
                      {lang === "en" ? product.nameEN : product.nameTH}
                    </h3>
                    <span className="text-primary font-body font-bold text-lg shrink-0">{product.price}</span>
                  </div>
                  <p className="text-on-surface-variant text-sm font-body leading-relaxed flex-1">
                    {lang === "en" ? product.descEN : product.descTH}
                  </p>
                  <div className="grid grid-cols-2 gap-y-3 pt-4 border-t border-outline-variant/40">
                    {product.specs.map((spec, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-[18px] text-primary">{spec.icon}</span>
                        <span className="text-xs font-body text-secondary">
                          {lang === "en" ? spec.valueEN : spec.valueTH}
                        </span>
                      </div>
                    ))}
                  </div>
                  <Link href="/contact" className="mt-4 block w-full text-center py-3 rounded-lg border border-primary text-primary font-body font-bold hover:bg-primary hover:text-on-primary transition-all group/btn">
                    {t.products_buy}
                    <span className="material-symbols-outlined align-middle ml-1 text-sm group-hover/btn:translate-x-1 transition-transform">arrow_outward</span>
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Comparison/CTA Section */}
      <motion.section
        className="py-24 px-6"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row bg-primary rounded-[2rem] overflow-hidden shadow-xl">
          <div className="md:w-1/2 p-12 lg:p-20 text-on-primary flex flex-col justify-center">
            <h2 className="text-4xl md:text-5xl font-headline mb-6 leading-tight max-w-sm">
              {lang === "en" ? <>Need Custom <br/> Silicon Specs?</> : <>ต้องการ Silicon <br/> ที่กำหนดเอง?</>}
            </h2>
            <p className="font-body text-on-primary/90 mb-10 text-lg leading-relaxed max-w-md">
              {t.products_cta_desc}
            </p>
            <div className="flex">
              <Link href="/contact" className="bg-surface-container-lowest text-primary px-8 py-4 rounded-lg font-body font-bold hover:bg-surface-bright active:scale-95 transition-all text-center">
                {t.products_cta_btn}
              </Link>
            </div>
          </div>
          <div className="md:w-1/2 min-h-[300px] md:min-h-[400px]">
            <img
              className="w-full h-full object-cover grayscale contrast-125 brightness-90"
              alt="A clean, sterile engineering laboratory environment"
              src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2670&auto=format&fit=crop"
            />
          </div>
        </div>
      </motion.section>
    </main>
  );
}
