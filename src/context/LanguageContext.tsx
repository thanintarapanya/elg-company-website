"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

type Language = "en" | "th";

type Translations = {
  // Navbar
  nav_services: string;
  nav_showcase: string;
  nav_products: string;
  nav_academy: string;
  nav_blog: string;
  nav_contact: string;
  nav_quote: string;

  // Home — Hero
  home_hero_title: string;
  home_hero_subtitle: string;
  home_hero_cta1: string;
  home_hero_cta2: string;
  home_trusted: string;

  // Home — Expert Team
  home_team_label: string;
  home_team_title: string;
  home_team_desc: string;
  home_team_stat1: string;
  home_team_stat1_label: string;
  home_team_stat2: string;
  home_team_stat2_label: string;
  home_team_f1_title: string;
  home_team_f1_desc: string;
  home_team_f2_title: string;
  home_team_f2_desc: string;
  home_team_f3_title: string;
  home_team_f3_desc: string;
  home_team_f4_title: string;
  home_team_f4_desc: string;

  // Home — Services
  home_services_label: string;
  home_services_title: string;
  home_services_cta: string;

  // Home — Success Stories
  home_stories_title: string;
  home_filter_industry: string;
  home_filter_service: string;
  home_stories_view: string;
  home_stories_more: string;
  home_stories_empty: string;

  // Home — No MOQ
  home_moq_title: string;
  home_moq_subtitle: string;
  home_moq_proto_title: string;
  home_moq_proto_desc: string;
  home_moq_scale_title: string;
  home_moq_scale_desc: string;

  // Home — CTA
  home_cta_title: string;
  home_cta_subtitle: string;
  home_cta_placeholder: string;
  home_cta_btn: string;

  // Showcase
  showcase_label: string;
  showcase_title: string;
  showcase_subtitle: string;
  showcase_customers: string;
  showcase_filter_industry: string;
  showcase_filter_service: string;
  showcase_challenge: string;
  showcase_solutions: string;
  showcase_outcome: string;
  showcase_read: string;
  showcase_empty: string;
  showcase_cta_title: string;
  showcase_cta_subtitle: string;
  showcase_cta_btn1: string;
  showcase_cta_btn2: string;

  // Services
  services_label: string;
  services_title: string;
  services_subtitle: string;
  services_learn: string;

  // Products
  products_label: string;
  products_title: string;
  products_subtitle: string;
  products_explore: string;
  products_docs: string;
  products_collection: string;
  products_collection_sub: string;
  products_filter_all: string;
  products_filter_industrial: string;
  products_filter_embedded: string;
  products_filter_peripherals: string;
  products_buy: string;
  products_cta_title: string;
  products_cta_desc: string;
  products_cta_btn: string;

  // Academy
  academy_label: string;
  academy_title: string;
  academy_subtitle: string;
  academy_explore: string;
  academy_corporate: string;
  academy_catalog: string;
  academy_catalog_sub: string;
  academy_filter_all: string;
  academy_filter_embedded: string;
  academy_filter_ai: string;
  academy_filter_hardware: string;
  academy_view: string;
  academy_stat1: string;
  academy_stat1_label: string;
  academy_stat2: string;
  academy_stat2_label: string;
  academy_stat3: string;
  academy_stat3_label: string;
  academy_stat4: string;
  academy_stat4_label: string;
  academy_cta_title: string;
  academy_cta_desc: string;
  academy_cta_btn: string;

  // Blog
  blog_label: string;
  blog_title: string;
  blog_subtitle: string;
  blog_read: string;
  blog_featured: string;
  blog_featured_read: string;
  blog_last_updated: string;
  blog_recent: string;
  blog_curated: string;
  blog_back: string;
  blog_author: string;
  blog_published: string;
  blog_start_project: string;
  blog_start_project_desc: string;
  blog_get_in_touch: string;
  blog_more: string;
  blog_join_engineers: string;
  blog_join_desc: string;
  blog_subscribe: string;
  blog_editorial_title: string;
  blog_editorial_body1: string;
  blog_editorial_body2: string;
  blog_philosophy_label: string;
  blog_philosophy_quote: string;
  blog_edge_label: string;
  blog_edge_quote: string;

  // Showcase Detail
  showcase_detail_back: string;
  showcase_detail_challenge: string;
  showcase_detail_approach: string;
  showcase_detail_outcome: string;
  showcase_detail_client: string;
  showcase_detail_techstack: string;
  showcase_detail_similar: string;
  showcase_detail_similar_desc: string;
  showcase_detail_contact: string;
  showcase_detail_more: string;

  // Services page — full content
  services_hero_label: string;
  services_hero_title: string;
  services_hero_desc: string;
  services_s1_title: string;
  services_s1_desc: string;
  services_s1_f1: string;
  services_s1_f2: string;
  services_s1_f3: string;
  services_s1_cta: string;
  services_s2_title: string;
  services_s2_desc: string;
  services_s2_cta: string;
  services_s3_title: string;
  services_s3_desc: string;
  services_s3_f1: string;
  services_s3_f2: string;
  services_s3_f3: string;
  services_s3_f4: string;
  services_s3_cta: string;
  services_s4_title: string;
  services_s4_desc: string;
  services_s4_tag1: string;
  services_s4_tag2: string;
  services_s4_cta: string;
  services_s5_title: string;
  services_s5_desc: string;
  services_s5_stat1: string;
  services_s5_stat2: string;
  services_s5_stat3: string;
  services_s5_cta: string;
  services_method_title: string;
  services_step1_title: string;
  services_step1_desc: string;
  services_step2_title: string;
  services_step2_desc: string;
  services_step3_title: string;
  services_step3_desc: string;
  services_step4_title: string;
  services_step4_desc: string;
  services_cta_title: string;
  services_cta_desc: string;
  services_cta_btn1: string;
  services_cta_btn2: string;

  // Contact page — full content
  contact_label: string;
  contact_title: string;
  contact_subtitle: string;
  contact_name: string;
  contact_email: string;
  contact_company: string;
  contact_message: string;
  contact_submit: string;
  contact_info_title: string;
  contact_form_name: string;
  contact_form_company: string;
  contact_form_email: string;
  contact_form_industry: string;
  contact_form_desc: string;
  contact_form_desc_placeholder: string;
  contact_form_budget: string;
  contact_form_submit: string;
  contact_ind_auto: string;
  contact_ind_iot: string;
  contact_ind_consumer: string;
  contact_ind_medical: string;
  contact_ind_agri: string;
  contact_ind_smarthome: string;
  contact_direct_title: string;
  contact_inquiries_label: string;
  contact_support_label: string;
  contact_social_label: string;
  contact_hq_title: string;
  contact_hq_address: string;
  contact_hq_hours: string;

  // Footer
  footer_tagline: string;
  footer_services: string;
  footer_showcase: string;
  footer_products: string;
  footer_academy: string;
  footer_blog: string;
  footer_contact: string;
  footer_rights: string;

  // Industries
  ind_all: string;
  ind_industrial: string;
  ind_medical: string;
  ind_automotive: string;
  ind_agriculture: string;
  ind_smarthome: string;
  ind_educational: string;
  ind_entertainment: string;
  ind_energy: string;

  // Services filter labels
  svc_all: string;
  svc_linux: string;
  svc_ai: string;
  svc_iot: string;
  svc_software: string;
};

const en: Translations = {
  nav_services: "Services",
  nav_showcase: "Showcase",
  nav_products: "Products",
  nav_academy: "Academy",
  nav_blog: "Blog",
  nav_contact: "Contact",
  nav_quote: "Get a Quote",

  home_hero_title: "Embedded Linux & Edge AI. Production-Ready.",
  home_hero_subtitle: "Custom Linux BSP, Yocto Project builds, RTOS firmware, and edge AI inference — engineered to your exact silicon. Prototype to production with no MOQ. Trusted by global hardware teams.",
  home_hero_cta1: "Start Your Project",
  home_hero_cta2: "View Our Work",
  home_trusted: "Trusted by Global Hardware Innovators",

  home_team_label: "Why ELG",
  home_team_title: "Kernel-Level Expertise at Every Layer",
  home_team_desc: "Embedded Linux Group deploys veteran Linux kernel contributors and hardware designers — not generalist developers. Our team holds direct mainline kernel commits, Yocto layer authorship, and real-time systems certifications across medical, automotive, and industrial sectors.",
  home_team_stat1: "15+",
  home_team_stat1_label: "Years Avg. Experience",
  home_team_stat2: "200+",
  home_team_stat2_label: "Devices Shipped",
  home_team_f1_title: "Certified Quality",
  home_team_f1_desc: "IEC 61508, ISO 26262, and FDA-aligned QA protocols applied from day one — not bolted on at the end.",
  home_team_f2_title: "Kernel Contributors",
  home_team_f2_desc: "Mainline Linux kernel patches and upstream Yocto BSP layer maintainers on our core team.",
  home_team_f3_title: "DFM by Default",
  home_team_f3_desc: "Design for Manufacturability and signal integrity analysis built into every hardware iteration.",
  home_team_f4_title: "Direct Engineer Access",
  home_team_f4_desc: "No account managers. You work directly with the lead embedded systems engineer on your project.",

  home_services_label: "Core Capabilities",
  home_services_title: "Embedded Systems Services",
  home_services_cta: "View Case Studies",

  home_stories_title: "Engineering Case Studies",
  home_filter_industry: "Filter by Industry",
  home_filter_service: "Filter by Service",
  home_stories_view: "View Case Study",
  home_stories_more: "View All Projects",
  home_stories_empty: "No results for this filter combination.",

  home_moq_title: "Industrial Expertise. Zero Minimum Order.",
  home_moq_subtitle: "Custom embedded Linux BSP and firmware development shouldn't require volume commitments. From a single proof-of-concept unit to mass production runs, our no-MOQ model gives startups and enterprises the same senior engineering team.",
  home_moq_proto_title: "Rapid Prototyping",
  home_moq_proto_desc: "Senior hardware designers on your first prototype. Yocto-based BSPs with board bring-up in days, not months.",
  home_moq_scale_title: "Scale to Production",
  home_moq_scale_desc: "Embedded supply chain expertise and OTA firmware lifecycle management as your connected device fleet grows.",

  home_cta_title: "Ready to ship your embedded system?",
  home_cta_subtitle: "Join hardware teams worldwide who trust Embedded Linux Group for critical embedded Linux BSP, RTOS firmware, and edge AI inference projects.",
  home_cta_placeholder: "Work email address",
  home_cta_btn: "Get Started",

  showcase_label: "Project Portfolio",
  showcase_title: "Embedded Systems Delivered Across Industries.",
  showcase_subtitle: "From custom Linux BSP for industrial IoT gateways to TinyML inference on ARM Cortex-M targets — explore our embedded systems engineering portfolio across industrial automation, medical devices, automotive, agriculture, smart home, and energy management.",
  showcase_customers: "Clients We've Engineered For",
  showcase_filter_industry: "Filter by Industry",
  showcase_filter_service: "Filter by Service",
  showcase_challenge: "The Challenge",
  showcase_solutions: "Solutions",
  showcase_outcome: "Outcome",
  showcase_read: "Read Full Case Study",
  showcase_empty: "No projects found for this filter.",
  showcase_cta_title: "Have a Similar Engineering Challenge?",
  showcase_cta_subtitle: "Our embedded systems consultants are ready to scope your project — whether it's a custom Linux BSP, RTOS port, or edge AI inference pipeline.",
  showcase_cta_btn1: "Start a Project",
  showcase_cta_btn2: "Read Technical Insights",

  services_label: "What We Build",
  services_title: "Full-Stack Embedded Engineering",
  services_subtitle: "From bare-metal RTOS firmware to Yocto Linux BSP to edge AI inference — complete embedded systems development from silicon to cloud.",
  services_learn: "Learn More",

  products_label: "Hardware Products",
  products_title: "Industrial IoT Development Boards & Gateways.",
  products_subtitle: "Purpose-built embedded Linux hardware for industrial edge computing. ELG's product line delivers the silicon foundation for secure, scalable connected device infrastructure.",
  products_explore: "Explore Hardware",
  products_docs: "Technical Documentation",
  products_collection: "Hardware Catalog",
  products_collection_sub: "Production-ready embedded Linux controllers, IoT gateways, and peripheral modules.",
  products_filter_all: "All Products",
  products_filter_industrial: "Industrial",
  products_filter_embedded: "Embedded",
  products_filter_peripherals: "Peripherals",
  products_buy: "Purchase on E-Commerce",
  products_cta_title: "Need Custom PCB Design or OEM Board?",
  products_cta_desc: "We offer full custom PCB design services and OEM board development for industrial IoT partners — including high-temperature certification, specialized I/O, and custom Linux BSP bring-up.",
  products_cta_btn: "Request Custom Hardware Quote",

  academy_label: "Technical Training",
  academy_title: "Embedded Linux & Edge AI Courses by Working Engineers.",
  academy_subtitle: "Practical, hands-on training in embedded Linux development, Yocto Project, RTOS firmware, and TinyML — taught by engineers actively shipping embedded systems products.",
  academy_explore: "Browse Curriculum",
  academy_corporate: "Corporate Training",
  academy_catalog: "Course Catalog",
  academy_catalog_sub: "Deep-dive tracks for embedded software engineers, hardware architects, and IoT platform developers.",
  academy_filter_all: "All Courses",
  academy_filter_embedded: "Embedded Systems",
  academy_filter_ai: "Edge AI & TinyML",
  academy_filter_hardware: "Hardware Design",
  academy_view: "View Curriculum",
  academy_stat1: "94%",
  academy_stat1_label: "Engineer Placement Rate",
  academy_stat2: "15+",
  academy_stat2_label: "Industry Partners",
  academy_stat3: "240h",
  academy_stat3_label: "Lab & Project Hours",
  academy_stat4: "Expert",
  academy_stat4_label: "Mentorship",
  academy_cta_title: "Stay current with embedded systems.",
  academy_cta_desc: "Get the monthly ELG Technical Review — Yocto updates, embedded Linux kernel news, edge AI inference benchmarks, and hardware design tips from our engineering team.",
  academy_cta_btn: "Subscribe",

  blog_label: "Technical Insights",
  blog_title: "The Embedded Systems Lab",
  blog_subtitle: "Deep technical analysis on embedded Linux development, Yocto Project, RTOS firmware, edge AI inference, and industrial IoT — written by engineers building production systems.",
  blog_read: "Read Article",
  blog_featured: "Featured Technical Article",
  blog_featured_read: "Read Full Article",
  blog_last_updated: "Last Updated",
  blog_recent: "Recent Publications",
  blog_curated: "Curated Series",
  blog_back: "Back to Blog",
  blog_author: "Author",
  blog_published: "Published",
  blog_start_project: "Start a Project",
  blog_start_project_desc: "Ready to apply these embedded systems techniques to your product? Talk to our engineers.",
  blog_get_in_touch: "Contact Us",
  blog_more: "More Technical Articles",
  blog_join_engineers: "Join 15,000+ embedded engineers receiving our monthly technical deep-dives.",
  blog_join_desc: "Embedded Systems Weekly",
  blog_subscribe: "Subscribe",
  blog_editorial_title: "Engineering at the Edge",
  blog_editorial_body1: "At Embedded Linux Group, we believe great embedded systems engineering requires both low-level technical mastery and system-level architectural thinking. Our insights are drawn from active deployment of embedded Linux BSP, RTOS firmware, and edge AI inference systems across demanding industrial, medical, and automotive applications.",
  blog_editorial_body2: "This journal documents our engineering patterns, architectural decisions, and technology predictions for the connected device industry. Whether you are an embedded software engineer optimizing a Yocto build, a hardware architect evaluating SoC options, or a CTO planning an IoT platform — there is a seat at our table.",
  blog_philosophy_label: "Engineering Philosophy",
  blog_philosophy_quote: "\"Determinism is the foundation of trustworthy embedded systems. We design for predictability first — every interrupt latency, every memory boundary, every boot sequence.\"",
  blog_edge_label: "Edge Computing Mandate",
  blog_edge_quote: "\"Edge AI inference and real-time embedded control belong together at the source of the data. Latency, security, and bandwidth all improve when intelligence runs on the device.\"",

  showcase_detail_back: "Back to Showcase",
  showcase_detail_challenge: "Engineering Challenge",
  showcase_detail_approach: "Our Approach",
  showcase_detail_outcome: "Outcome",
  showcase_detail_client: "Client",
  showcase_detail_techstack: "Technology Stack",
  showcase_detail_similar: "Similar embedded systems challenge?",
  showcase_detail_similar_desc: "Our engineers scope embedded Linux, RTOS, and edge AI projects without a sales process — just technical depth.",
  showcase_detail_contact: "Contact Our Engineers",
  showcase_detail_more: "More Case Studies",

  services_hero_label: "Embedded Systems Engineering",
  services_hero_title: "Precision Embedded Linux\nEngineering for Production.",
  services_hero_desc: "Custom Linux BSP, Yocto Project builds, RTOS firmware, edge AI inference, and hardware design — Embedded Linux Group delivers production-ready embedded systems from silicon bring-up to cloud integration.",
  services_s1_title: "Embedded Linux & RTOS Development",
  services_s1_desc: "Custom Linux BSP development, Yocto Project layer authoring, and RTOS firmware engineering optimized for your specific SoC. We handle kernel hardening, real-time patching, and device driver development for production embedded Linux deployments.",
  services_s1_f1: "Custom Linux BSP & Yocto Layers",
  services_s1_f2: "Bootloader Porting (U-Boot, Barebox)",
  services_s1_f3: "Real-Time Linux (PREEMPT_RT, Xenomai)",
  services_s1_cta: "View Linux BSP Case Studies",
  services_s2_title: "Edge AI & Embedded Machine Learning",
  services_s2_desc: "TinyML and edge AI inference deployment on resource-constrained embedded targets. We apply model quantization, pruning, and neural architecture search to run high-accuracy inference within the power and memory budgets of your hardware.",
  services_s2_cta: "See Edge AI Projects",
  services_s3_title: "Embedded Software & HMI Development",
  services_s3_desc: "From embedded application firmware to industrial HMI and IoT dashboard development. We bridge POSIX embedded Linux application development with modern UX — building software that performs reliably on the constrained hardware it runs on.",
  services_s3_f1: "Embedded Application Firmware",
  services_s3_f2: "Industrial HMI & Touchscreen UI",
  services_s3_f3: "Cross-Platform IoT Client Development",
  services_s3_f4: "Performance Profiling & Optimization",
  services_s3_cta: "Explore Embedded Software",
  services_s4_title: "Custom PCB Design & Hardware Engineering",
  services_s4_desc: "End-to-end hardware design including custom PCB layout, high-speed signal integrity analysis, SoC schematic design, and Design for Manufacturability (DFM) for scalable production. No MOQ on prototype runs.",
  services_s4_tag1: "Multilayer HDI PCB",
  services_s4_tag2: "FPGA / SoC Design",
  services_s4_cta: "View Hardware Portfolio",
  services_s5_title: "IoT Platform & Connected Device Firmware",
  services_s5_desc: "Secure, scalable IoT platform development and connected device firmware engineering. We architect device-to-cloud communication using MQTT, CoAP, and TLS — including Digital Twin synchronization and OTA firmware update infrastructure for industrial IoT fleets.",
  services_s5_stat1: "Uptime SLA",
  services_s5_stat2: "TLS Encrypted",
  services_s5_stat3: "Low-Latency Focus",
  services_s5_cta: "See IoT Platform Projects",
  services_method_title: "Our Engineering Methodology",
  services_step1_title: "Technical Scoping",
  services_step1_desc: "Deep-dive requirements analysis: SoC selection, RTOS vs Linux decision, memory/power budget, certification targets, and supply chain constraints.",
  services_step2_title: "Prototyping & BSP Bring-Up",
  services_step2_desc: "Rapid hardware and Linux BSP validation — custom Yocto layers, board bring-up, kernel configuration, and embedded software stack integration.",
  services_step3_title: "Hardening & Certification",
  services_step3_desc: "Production hardening: security audit, real-time performance validation, EMC pre-compliance, and certification support (IEC 61508, ISO 26262, FDA).",
  services_step4_title: "Production & OTA Lifecycle",
  services_step4_desc: "Manufacturing support, production test fixture development, OTA firmware update infrastructure, and long-term embedded Linux BSP maintenance.",
  services_cta_title: "Ready to scope your embedded systems project?",
  services_cta_desc: "Talk to a principal embedded Linux engineer — no account managers, no sales deck. Pure technical depth from the first call.",
  services_cta_btn1: "Talk to an Engineer",
  services_cta_btn2: "View Case Studies",

  contact_label: "Contact",
  contact_title: "Scope Your Embedded Systems Project.",
  contact_subtitle: "Whether you need a custom Linux BSP, RTOS firmware development, edge AI inference deployment, or custom PCB design — our embedded systems engineers are ready to discuss your technical requirements.",
  contact_name: "Full Name",
  contact_email: "Work Email",
  contact_company: "Company",
  contact_message: "Describe your embedded systems project...",
  contact_submit: "Send Message",
  contact_info_title: "Contact Information",
  contact_form_name: "Name",
  contact_form_company: "Company",
  contact_form_email: "Email",
  contact_form_industry: "Industry",
  contact_form_desc: "Project Description",
  contact_form_desc_placeholder: "Describe your embedded Linux, RTOS, hardware design, or IoT platform requirements...",
  contact_form_budget: "Budget Range",
  contact_form_submit: "Submit Inquiry",
  contact_ind_auto: "Automotive",
  contact_ind_iot: "Industrial IoT",
  contact_ind_consumer: "Consumer Electronics",
  contact_ind_medical: "Medical Devices",
  contact_ind_agri: "Agriculture Tech",
  contact_ind_smarthome: "Smart Home",
  contact_direct_title: "Direct Channels",
  contact_inquiries_label: "Project Inquiries",
  contact_support_label: "Engineering Support",
  contact_social_label: "Follow Our Work",
  contact_hq_title: "Headquarters",
  contact_hq_address: "45/1 Sukhumvit Road, Klongtoey,\nBangkok 10110, Thailand",
  contact_hq_hours: "Mon–Fri, 09:00–18:00 ICT",

  footer_tagline: "Custom Linux BSP, RTOS firmware, edge AI, and IoT platform development for the world's most demanding embedded systems applications.",
  footer_services: "Services",
  footer_showcase: "Case Studies",
  footer_products: "Products",
  footer_academy: "Academy",
  footer_blog: "Blog",
  footer_contact: "Contact",
  footer_rights: "All rights reserved.",

  ind_all: "All Industries",
  ind_industrial: "Industrial Automation",
  ind_medical: "Medical Devices",
  ind_automotive: "Automotive",
  ind_agriculture: "Agriculture Tech",
  ind_smarthome: "Smart Home",
  ind_educational: "Educational",
  ind_entertainment: "Entertainment",
  ind_energy: "Energy Management",

  svc_all: "All Services",
  svc_linux: "Embedded Linux & RTOS",
  svc_ai: "Edge AI & TinyML",
  svc_iot: "IoT Platform & Firmware",
  svc_software: "Embedded Software & HMI",
};

const th: Translations = {
  nav_services: "บริการ",
  nav_showcase: "ผลงาน",
  nav_products: "ผลิตภัณฑ์",
  nav_academy: "อคาเดมี่",
  nav_blog: "บทความ",
  nav_contact: "ติดต่อ",
  nav_quote: "ขอใบเสนอราคา",

  home_hero_title: "ความเชี่ยวชาญด้านวิศวกรรม พบกับความยืดหยุ่นในการขยายขนาด",
  home_hero_subtitle: "นำทีมโดยผู้เชี่ยวชาญด้านฮาร์ดแวร์ที่มีประสบการณ์สูง ตั้งแต่ต้นแบบสู่การผลิตจำนวนมากโดยไม่มี MOQ ขั้นต่ำ เราปรับแต่งโซลูชันให้ตรงกับความต้องการของคุณ",
  home_hero_cta1: "เริ่มโปรเจกต์",
  home_hero_cta2: "ผลงานของเรา",
  home_trusted: "ได้รับความไว้วางใจจากนักนวัตกรทั่วโลก",

  home_team_label: "รากฐานของเรา",
  home_team_title: "ความเชี่ยวชาญด้าน Embedded ยาวนานหลายทศวรรษ",
  home_team_desc: "ที่ Embedded Linux Group เราไม่ได้เพียงแค่มอบหมายงานให้นักพัฒนา แต่เราส่งผู้เชี่ยวชาญที่มีประสบการณ์จริง ทีมหลักของเราประกอบด้วยนักออกแบบฮาร์ดแวร์อาวุโสและผู้มีส่วนร่วมใน Linux kernel",
  home_team_stat1: "15+",
  home_team_stat1_label: "ปีประสบการณ์เฉลี่ย",
  home_team_stat2: "200+",
  home_team_stat2_label: "ผลิตภัณฑ์ที่เปิดตัว",
  home_team_f1_title: "มาตรฐานที่ผ่านการรับรอง",
  home_team_f1_desc: "โปรโตคอลประกันคุณภาพระดับทหารที่ใช้กับทุกต้นแบบ",
  home_team_f2_title: "ผู้เชี่ยวชาญ Kernel",
  home_team_f2_desc: "ผู้มีส่วนร่วมโดยตรงในโปรเจกต์ mainline Linux และ open-source RTOS",
  home_team_f3_title: "เชิงกลยุทธ์",
  home_team_f3_desc: "การปรึกษา Design for Manufacturability (DFM) ตั้งแต่วันแรก",
  home_team_f4_title: "ไม่มีระบบราชการ",
  home_team_f4_desc: "เข้าถึงวิศวกรหลักได้โดยตรงตลอดวงจรชีวิตของโปรเจกต์",

  home_services_label: "สิ่งที่เราทำ",
  home_services_title: "บริการหลักของเรา",
  home_services_cta: "กรณีศึกษา",

  home_stories_title: "เรื่องราวความสำเร็จ",
  home_filter_industry: "กรองตามอุตสาหกรรม",
  home_filter_service: "กรองตามบริการ",
  home_stories_view: "ดูกรณีศึกษา",
  home_stories_more: "ดูโปรเจกต์เพิ่มเติม",
  home_stories_empty: "ไม่พบเรื่องราวที่ตรงกับตัวกรอง",

  home_moq_title: "ความเชี่ยวชาญระดับสูงสุด ไม่มีขั้นต่ำในการสั่งซื้อ",
  home_moq_subtitle: "นวัตกรรมไม่ควรถูกจำกัดด้วยปริมาณ ไม่ว่าคุณจะต้องการชิ้นเดียวสำหรับการวิจัยหรือ 10,000 ชิ้นสำหรับการเปิดตัว นโยบาย \"No MOQ\" ของเราทำให้ความเป็นเลิศเข้าถึงได้",
  home_moq_proto_title: "สร้างต้นแบบเร็ว",
  home_moq_proto_desc: "ความร่วมมือโดยตรงกับนักออกแบบอาวุโสเพื่อการทำซ้ำที่รวดเร็วและพร้อมผลิตตั้งแต่วันแรก",
  home_moq_scale_title: "ขยายขนาดอย่างแม่นยำ",
  home_moq_scale_desc: "ผู้เชี่ยวชาญด้านห่วงโซ่อุปทานของเราช่วยให้คุณนำทางการจัดซื้อและขยายตามความต้องการ",

  home_cta_title: "มาสร้างความก้าวหน้าครั้งต่อไปของคุณ",
  home_cta_subtitle: "ร่วมกับทีมเทคโนโลยีชั้นนำที่พึ่งพาความเชี่ยวชาญของ Embedded Linux Group สำหรับระบบที่สำคัญ",
  home_cta_placeholder: "อีเมลที่ทำงาน",
  home_cta_btn: "เริ่มต้น",

  showcase_label: "พอร์ตโฟลิโอทั่วโลก",
  showcase_title: "วิศวกรรมแห่งอนาคต ทีละหนึ่งเรื่องราวความสำเร็จ",
  showcase_subtitle: "สำรวจพอร์ตโฟลิโอโซลูชันวิศวกรรมที่มีผลกระทบสูงในอุตสาหกรรมต่างๆ",
  showcase_customers: "ลูกค้าที่เราเคยทำงานด้วย",
  showcase_filter_industry: "กรองตามอุตสาหกรรม",
  showcase_filter_service: "กรองตามบริการ",
  showcase_challenge: "ความท้าทาย",
  showcase_solutions: "โซลูชัน",
  showcase_outcome: "ผลลัพธ์",
  showcase_read: "อ่านกรณีศึกษาเต็ม",
  showcase_empty: "ไม่พบโปรเจกต์สำหรับตัวกรองนี้",
  showcase_cta_title: "พร้อมจะวิศวกรรมความสำเร็จของคุณหรือยัง?",
  showcase_cta_subtitle: "ผู้เชี่ยวชาญของเราพร้อมพูดคุยเกี่ยวกับความท้าทายทางเทคนิคและข้อกำหนดด้านสถาปัตยกรรมของคุณ",
  showcase_cta_btn1: "เริ่มโปรเจกต์",
  showcase_cta_btn2: "อ่านบทความวิเคราะห์",

  services_label: "สิ่งที่เรานำเสนอ",
  services_title: "วิศวกรรม Embedded แบบครบวงจร",
  services_subtitle: "ตั้งแต่ bare-metal จนถึง full-stack บริการของเราครอบคลุมวงจรการออกแบบทั้งหมด",
  services_learn: "เรียนรู้เพิ่มเติม",

  products_label: "ระบบนิเวศผลิตภัณฑ์",
  products_title: "บอร์ด IoT และบอร์ดพัฒนาประสิทธิภาพสูง",
  products_subtitle: "ฮาร์ดแวร์ที่ออกแบบอย่างแม่นยำสำหรับ edge อุตสาหกรรมสมัยใหม่",
  products_explore: "สำรวจฮาร์ดแวร์",
  products_docs: "เอกสารทางเทคนิค",
  products_collection: "คอลเลกชัน",
  products_collection_sub: "สายผลิตภัณฑ์ controller และ gateway solutions ที่พร้อมผลิตของเรา",
  products_filter_all: "ทั้งหมด",
  products_filter_industrial: "อุตสาหกรรม",
  products_filter_embedded: "Embedded",
  products_filter_peripherals: "อุปกรณ์ต่อพ่วง",
  products_buy: "ซื้อบน E-commerce",
  products_cta_title: "ต้องการ Silicon ที่กำหนดเอง?",
  products_cta_desc: "Embedded Linux Group ให้บริการออกแบบบอร์ด OEM และแบบกำหนดเองสำหรับพันธมิตรอุตสาหกรรม",
  products_cta_btn: "ขอใบเสนอราคากำหนดเอง",

  academy_label: "การเรียนรู้มืออาชีพ",
  academy_title: "เชี่ยวชาญ Edge: หลักสูตรวิศวกรรมที่นำโดยผู้เชี่ยวชาญ",
  academy_subtitle: "เชื่อมช่องว่างระหว่างแนวคิดฮาร์ดแวร์เชิงทฤษฎีและการนำไปใช้ในระดับอุตสาหกรรมผ่าน masterclass แบบลงมือปฏิบัติ",
  academy_explore: "สำรวจหลักสูตร",
  academy_corporate: "การฝึกอบรมองค์กร",
  academy_catalog: "หลักสูตรหลัก",
  academy_catalog_sub: "แทร็กเฉพาะทางสำหรับสถาปนิกระบบและวิศวกรฮาร์ดแวร์",
  academy_filter_all: "ทุกหลักสูตร",
  academy_filter_embedded: "ระบบ Embedded",
  academy_filter_ai: "ปัญญาประดิษฐ์",
  academy_filter_hardware: "การออกแบบฮาร์ดแวร์",
  academy_view: "ดูหลักสูตร",
  academy_stat1: "94%",
  academy_stat1_label: "อัตราการจัดวางงาน",
  academy_stat2: "15+",
  academy_stat2_label: "พันธมิตรอุตสาหกรรม",
  academy_stat3: "240 ชม.",
  academy_stat3_label: "เนื้อหาแล็บ",
  academy_stat4: "ผู้เชี่ยวชาญ",
  academy_stat4_label: "การให้คำปรึกษา",
  academy_cta_title: "อยู่นำหน้าเส้นโค้ง",
  academy_cta_desc: "รับ Embedded Linux Group Technical Review รายเดือน พร้อมอัพเดตหลักสูตร ข่าว edge engineering และเคล็ดลับการออกแบบฮาร์ดแวร์",
  academy_cta_btn: "สมัครรับข้อมูล",

  blog_label: "ข้อมูลเชิงลึกทางวิศวกรรม",
  blog_title: "Edge Lab Dispatch",
  blog_subtitle: "การวิเคราะห์ทางเทคนิคเชิงลึกจากวิศวกรที่อยู่แนวหน้าของระบบ embedded",
  blog_read: "อ่านบทความ",
  blog_featured: "บทความแนะนำ",
  blog_featured_read: "อ่านบทความเต็ม",
  blog_last_updated: "อัปเดตล่าสุด",
  blog_recent: "บทความล่าสุด",
  blog_curated: "ชุดบทความคัดสรร",
  blog_back: "กลับไปยังวารสาร",
  blog_author: "ผู้เขียน",
  blog_published: "เผยแพร่",
  blog_start_project: "เริ่มโปรเจกต์",
  blog_start_project_desc: "พร้อมนำข้อมูลเชิงลึกเหล่านี้ไปใช้กับระบบของคุณหรือยัง? คุยกับวิศวกรของเรา",
  blog_get_in_touch: "ติดต่อเรา",
  blog_more: "บทความเพิ่มเติมจากวารสาร",
  blog_join_engineers: "เข้าร่วมกับวิศวกรกว่า 15,000 คนที่รับ technical digest รายเดือนของเรา",
  blog_join_desc: "Engineering Weekly",
  blog_subscribe: "สมัครรับข้อมูล",
  blog_editorial_title: "ความเป็นผู้นำด้านวิศวกรรมในยุคใหม่",
  blog_editorial_body1: "ที่ Embedded Linux Group เราเชื่อว่านวัตกรรมที่แท้จริงไม่ใช่แค่เรื่องของโค้ดหรือซิลิกอน แต่เป็นจุดตัดของวินัยทางเทคนิคและความเป็นผู้นำที่มีวิสัยทัศน์ ข้อมูลเชิงลึกของเรารวบรวมมาจากประสบการณ์หลายปีในการติดตั้งระบบที่สำคัญในสภาพแวดล้อมที่ท้าทายที่สุดในโลก",
  blog_editorial_body2: "วารสารของเราเป็นเอกสารเปิดเผยของการเดินทางผ่านความท้าทายเหล่านี้ เราแบ่งปันความก้าวหน้า รูปแบบสถาปัตยกรรม และการคาดการณ์สำหรับภูมิทัศน์วิศวกรรมทั่วโลก ไม่ว่าคุณจะเป็น CTO ที่มองหาทิศทางเชิงกลยุทธ์หรือนักพัฒนาหลักที่ปรับแต่ง kernel มีที่สำหรับคุณที่โต๊ะของเรา",
  blog_philosophy_label: "ปรัชญาหลัก",
  blog_philosophy_quote: "\"ความซับซ้อนคือศัตรูของความน่าเชื่อถือ เราสร้างเพื่อระยะยาว เพื่อให้มั่นใจว่าทุกส่วนประกอบทำหน้าที่เดียวที่มุ่งเน้น\"",
  blog_edge_label: "พันธกิจ Edge",
  blog_edge_quote: "\"ประมวลผลที่จุดที่เกิดการกระทำ ความปลอดภัยที่แหล่งกำเนิดข้อมูล นี่คือรากฐานของวิศวกรรมที่ทนทานต่ออนาคต\"",

  showcase_detail_back: "กลับสู่ Showcase",
  showcase_detail_challenge: "ความท้าทาย",
  showcase_detail_approach: "แนวทางของเรา",
  showcase_detail_outcome: "ผลลัพธ์",
  showcase_detail_client: "ลูกค้า",
  showcase_detail_techstack: "เทคโนโลยีที่ใช้",
  showcase_detail_similar: "มีความท้าทายคล้ายกัน?",
  showcase_detail_similar_desc: "วิศวกรของเราพร้อมกำหนดขอบเขตโปรเจกต์ของคุณ — ไม่มีการขาย แค่ความลึกทางเทคนิค",
  showcase_detail_contact: "ติดต่อเรา",
  showcase_detail_more: "กรณีศึกษาเพิ่มเติม",

  services_hero_label: "วิศวกรรมเฉพาะทาง",
  services_hero_title: "วิศวกรรมที่แม่นยำ\nสำหรับยุคถัดไป",
  services_hero_desc: "เราเชื่อมช่องว่างระหว่างวิสัยทัศน์สถาปัตยกรรมระดับสูงและประสิทธิภาพระบบระดับต่ำ Embedded Linux Group เชี่ยวชาญในการเสริมความแข็งแกร่งให้กับแกนกลางของเทคโนโลยีคุณ",
  services_s1_title: "Embedded Linux & RTOS",
  services_s1_desc: "ตั้งแต่การเสริมความแข็งแกร่งของ kernel จนถึงการพัฒนา driver แบบกำหนดเอง เราปรับแต่งระบบปฏิบัติการของคุณเพื่อประสิทธิภาพ ความปลอดภัย และความน่าเชื่อถือสูงสุดในสภาพแวดล้อมที่มีข้อจำกัดด้านซิลิกอน",
  services_s1_f1: "การปรับแต่งและ Patching Kernel",
  services_s1_f2: "Custom Bootloader (U-Boot, Barebox)",
  services_s1_f3: "Real-Time Patching (PREEMPT_RT)",
  services_s1_cta: "ดูกรณีศึกษา",
  services_s2_title: "Edge AI & ML",
  services_s2_desc: "นำความฉลาดมาสู่แหล่งที่มา เราติดตั้ง neural network ประสิทธิภาพสูงโดยตรงบนอุปกรณ์โดยใช้การ quantization และ pruning โมเดล",
  services_s2_cta: "ดูโปรเจกต์ AI",
  services_s3_title: "การพัฒนาซอฟต์แวร์ & UX/UI",
  services_s3_desc: "เราเชื่อมช่องว่างระหว่างการออกแบบที่เน้นมนุษย์และประสิทธิภาพทางเทคนิค ตั้งแต่อินเทอร์เฟซที่ใช้งานง่ายจนถึงตรรกะแอปพลิเคชันที่แข็งแกร่ง เราสร้างซอฟต์แวร์ที่ทำงานได้สวยงามพอๆ กับฮาร์ดแวร์ที่รันบนมัน",
  services_s3_f1: "UX ที่เน้นผู้ใช้",
  services_s3_f2: "UI ความเที่ยงตรงสูง",
  services_s3_f3: "พัฒนาข้ามแพลตฟอร์ม",
  services_s3_f4: "สถาปัตยกรรมประสิทธิภาพ",
  services_s3_cta: "สำรวจการออกแบบ Interface",
  services_s4_title: "การออกแบบฮาร์ดแวร์",
  services_s4_desc: "การพัฒนาฮาร์ดแวร์แบบครบวงจร การออกแบบ PCB ความเร็วสูง การวิเคราะห์ความสมบูรณ์ของสัญญาณ และ DFM สำหรับการขยายขนาด",
  services_s4_tag1: "PCB หลายชั้น",
  services_s4_tag2: "FPGA/SoC",
  services_s4_cta: "ดูแกลเลอรีฮาร์ดแวร์",
  services_s5_title: "IoT & Digital Twin",
  services_s5_desc: "ปลอดภัย ยืดหยุ่น และขยายขนาดได้ เราออกแบบสถาปัตยกรรมสะพานระหว่างอุปกรณ์ edge ของคุณกับ cloud โดยใช้โปรโตคอล MQTT, CoAP และ TLS ที่ผ่านการเสริมความแข็งแกร่ง สร้าง Digital Twin ที่มีชีวิตของสินทรัพย์ทางกายภาพของคุณ",
  services_s5_stat1: "Uptime",
  services_s5_stat2: "การเข้ารหัส",
  services_s5_stat3: "เน้น Latency",
  services_s5_cta: "ดูระบบที่เชื่อมต่อ",
  services_method_title: "วิธีการของเรา",
  services_step1_title: "ปรึกษาหารือ",
  services_step1_desc: "เจาะลึกข้อกำหนดทางเทคนิคและข้อจำกัดด้านสถาปัตยกรรม",
  services_step2_title: "การสร้างต้นแบบ",
  services_step2_desc: "การตรวจสอบฮาร์ดแวร์และซอฟต์แวร์อย่างรวดเร็วในสภาพแวดล้อมที่ควบคุม",
  services_step3_title: "การเสริมความแข็งแกร่ง",
  services_step3_desc: "การทดสอบ การปรับแต่ง และการตรวจสอบความปลอดภัยอย่างเข้มงวดสำหรับการผลิต",
  services_step4_title: "การติดตั้ง",
  services_step4_desc: "การสนับสนุนการผลิตเต็มรูปแบบและการจัดการวงจรชีวิต OTA",
  services_cta_title: "พร้อมปรับแต่งความก้าวหน้าทางวิศวกรรมครั้งต่อไปของคุณหรือยัง?",
  services_cta_desc: "ติดต่อวิศวกรหลักของเราสำหรับการโทรกำหนดขอบเขตทางเทคนิค ไม่มีการขาย เพียงแต่ความเป็นเลิศทางวิศวกรรม",
  services_cta_btn1: "คุยกับผู้เชี่ยวชาญ",
  services_cta_btn2: "ดูผลงานของเรา",

  contact_label: "ติดต่อเรา",
  contact_title: "เริ่มความก้าวหน้าครั้งต่อไปของคุณ",
  contact_subtitle: "ร่วมมือกับ Embedded Linux Group เพื่อวิศวกรรมระบบที่ยืดหยุ่นและมีประสิทธิภาพสูง ตั้งแต่การปรับแต่ง kernel ไปจนถึงการรวมฮาร์ดแวร์ มาสร้างอนาคตของอุตสาหกรรมด้วยกัน",
  contact_name: "ชื่อ-นามสกุล",
  contact_email: "อีเมลที่ทำงาน",
  contact_company: "บริษัท",
  contact_message: "เล่าเกี่ยวกับโปรเจกต์ของคุณ...",
  contact_submit: "ส่งข้อความ",
  contact_info_title: "ข้อมูลติดต่อ",
  contact_form_name: "ชื่อ",
  contact_form_company: "บริษัท",
  contact_form_email: "อีเมล",
  contact_form_industry: "อุตสาหกรรม",
  contact_form_desc: "รายละเอียดโปรเจกต์",
  contact_form_desc_placeholder: "อธิบายข้อกำหนดทางเทคนิคของคุณ...",
  contact_form_budget: "ช่วงงบประมาณ",
  contact_form_submit: "ส่งคำถาม",
  contact_ind_auto: "ยานยนต์",
  contact_ind_iot: "IoT อุตสาหกรรม",
  contact_ind_consumer: "อิเล็กทรอนิกส์สำหรับผู้บริโภค",
  contact_ind_medical: "อุปกรณ์การแพทย์",
  contact_ind_agri: "เกษตรกรรม",
  contact_ind_smarthome: "บ้านอัจฉริยะ",
  contact_direct_title: "ช่องทางตรง",
  contact_inquiries_label: "สอบถามข้อมูล",
  contact_support_label: "การสนับสนุนด้านวิศวกรรม",
  contact_social_label: "ช่องทางออนไลน์",
  contact_hq_title: "สำนักงานใหญ่",
  contact_hq_address: "45/1 ถนนสุขุมวิท คลองเตย\nกรุงเทพฯ 10110 ประเทศไทย",
  contact_hq_hours: "เปิดทำการ: จ.–ศ. 09:00 – 18:00 ICT",

  footer_tagline: "วิศวกรรมระบบ embedded ที่แม่นยำสำหรับแอปพลิเคชันที่ต้องการความสูงที่สุดในโลก",
  footer_services: "บริการ",
  footer_showcase: "ผลงาน",
  footer_products: "ผลิตภัณฑ์",
  footer_academy: "อคาเดมี่",
  footer_blog: "บทความ",
  footer_contact: "ติดต่อ",
  footer_rights: "สงวนลิขสิทธิ์",

  ind_all: "ทุกอุตสาหกรรม",
  ind_industrial: "ระบบอัตโนมัติอุตสาหกรรม",
  ind_medical: "ระบบการแพทย์",
  ind_automotive: "ยานยนต์",
  ind_agriculture: "เกษตรกรรม",
  ind_smarthome: "บ้านอัจฉริยะ",
  ind_educational: "การศึกษา",
  ind_entertainment: "ความบันเทิง",
  ind_energy: "การจัดการพลังงาน",

  svc_all: "ทุกบริการ",
  svc_linux: "Embedded Linux & RTOS",
  svc_ai: "Embedded AI",
  svc_iot: "Embedded IoT",
  svc_software: "การพัฒนาซอฟต์แวร์พร้อม UX/UI",
};

type LanguageContextType = {
  lang: Language;
  setLang: (l: Language) => void;
  t: Translations;
};

const LanguageContext = createContext<LanguageContextType>({
  lang: "en",
  setLang: () => {},
  t: en,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>("en");
  return (
    <LanguageContext.Provider value={{ lang, setLang, t: lang === "en" ? en : th }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
