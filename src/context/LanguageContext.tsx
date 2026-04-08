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

  home_hero_title: "Expert Engineering Meet Agile Scale",
  home_hero_subtitle: "Led by a seasoned team of hardware veterans. From prototype to mass production with No MOQ. We customize solutions to your exact needs.",
  home_hero_cta1: "Start Your Project",
  home_hero_cta2: "Our Works",
  home_trusted: "Trusted by Global Innovators",

  home_team_label: "Our Foundation",
  home_team_title: "Decades of Embedded Mastery",
  home_team_desc: "At Embedded Linux Group, we don't just assign developers to tasks; we deploy veteran specialists. Our core team consists of senior hardware designers and Linux kernel contributors.",
  home_team_stat1: "15+",
  home_team_stat1_label: "Years Avg Experience",
  home_team_stat2: "200+",
  home_team_stat2_label: "Products Launched",
  home_team_f1_title: "Certified Rigor",
  home_team_f1_desc: "Military-grade quality assurance protocols applied to every prototype.",
  home_team_f2_title: "Kernel Experts",
  home_team_f2_desc: "Direct contributors to mainline Linux and open-source RTOS projects.",
  home_team_f3_title: "Strategic Insight",
  home_team_f3_desc: "Design for Manufacturability (DFM) consultation from day one.",
  home_team_f4_title: "No Bureaucracy",
  home_team_f4_desc: "Direct access to lead engineers throughout the project lifecycle.",

  home_services_label: "What We Do",
  home_services_title: "Our Core Services",
  home_services_cta: "Case Studies",

  home_stories_title: "Success Stories",
  home_filter_industry: "Filter by Industry",
  home_filter_service: "Filter by Service",
  home_stories_view: "View case study",
  home_stories_more: "View More Projects",
  home_stories_empty: "No stories match this filter.",

  home_moq_title: "Elite Expertise. No Minimum Order.",
  home_moq_subtitle: "Innovation shouldn't be gated by volume. Whether you need a single unit for research or 10,000 for a rollout, our \"No MOQ\" policy ensures excellence is accessible.",
  home_moq_proto_title: "Prototype Fast",
  home_moq_proto_desc: "Direct collaboration with senior designers ensures rapid, production-ready iterations from day one.",
  home_moq_scale_title: "Scale Precisely",
  home_moq_scale_desc: "Our supply chain experts help you navigate procurement and scale exactly as your demand grows.",

  home_cta_title: "Let's build your next breakthrough.",
  home_cta_subtitle: "Join leading tech teams who rely on Embedded Linux Group's veteran expertise for critical systems.",
  home_cta_placeholder: "Work email address",
  home_cta_btn: "Get Started",

  showcase_label: "Global Portfolio",
  showcase_title: "Engineering the Future, One Success Story at a Time.",
  showcase_subtitle: "Explore our portfolio of high-impact engineering solutions across Industrial, Medical, Automotive, Agriculture, Smart Home, Educational, Entertainment, and Energy Management sectors.",
  showcase_customers: "Customers We've Worked With",
  showcase_filter_industry: "Filter by Industry",
  showcase_filter_service: "Filter by Service",
  showcase_challenge: "The Challenge",
  showcase_solutions: "Solutions",
  showcase_outcome: "Outcome",
  showcase_read: "Read Full Case Study",
  showcase_empty: "No projects found for this filter.",
  showcase_cta_title: "Ready to Engineer Your Success?",
  showcase_cta_subtitle: "Our specialists are ready to discuss your technical challenges and architectural requirements.",
  showcase_cta_btn1: "Start a Project",
  showcase_cta_btn2: "Read Our Insights",

  services_label: "What We Offer",
  services_title: "End-to-End Embedded Engineering",
  services_subtitle: "From bare-metal to full-stack, our services span the entire design lifecycle.",
  services_learn: "Learn More",

  products_label: "Product Ecosystem",
  products_title: "High-Performance IoT & Development Boards.",
  products_subtitle: "Precision-engineered hardware for the modern industrial edge. Embedded Linux Group provides the silicon foundations for scalable, secure, and resilient infrastructure.",
  products_explore: "Explore Hardware",
  products_docs: "Technical Docs",
  products_collection: "The Collection",
  products_collection_sub: "Our current line of production-ready controllers and gateway solutions.",
  products_filter_all: "All Products",
  products_filter_industrial: "Industrial",
  products_filter_embedded: "Embedded",
  products_filter_peripherals: "Peripherals",
  products_buy: "Buy on E-commerce Site",
  products_cta_title: "Need Custom Silicon Specs?",
  products_cta_desc: "Embedded Linux Group offers OEM and bespoke board design for industrial partners. Whether it's high-temperature certification or specialized I/O, we build to your horizon.",
  products_cta_btn: "Request Custom Quote",

  academy_label: "Professional Learning",
  academy_title: "Master the Edge: Expert-Led Engineering Courses.",
  academy_subtitle: "Bridging the gap between theoretical hardware concepts and industrial-scale implementation through curated, hands-on masterclasses.",
  academy_explore: "Explore Catalog",
  academy_corporate: "Corporate Training",
  academy_catalog: "Core Curriculum",
  academy_catalog_sub: "Specialized tracks designed for systems architects and hardware engineers.",
  academy_filter_all: "All Courses",
  academy_filter_embedded: "Embedded Systems",
  academy_filter_ai: "Artificial Intelligence",
  academy_filter_hardware: "Hardware Design",
  academy_view: "View Curriculum",
  academy_stat1: "94%",
  academy_stat1_label: "Placement Rate",
  academy_stat2: "15+",
  academy_stat2_label: "Industry Partners",
  academy_stat3: "240h",
  academy_stat3_label: "Lab Content",
  academy_stat4: "Expert",
  academy_stat4_label: "Mentorship",
  academy_cta_title: "Stay ahead of the curve.",
  academy_cta_desc: "Get the monthly Embedded Linux Group Technical Review featuring course updates, edge engineering news, and hardware design tips.",
  academy_cta_btn: "Subscribe",

  blog_label: "Engineering Insights",
  blog_title: "The Edge Lab Dispatch",
  blog_subtitle: "In-depth technical analysis from the engineers at the frontier of embedded systems.",
  blog_read: "Read Entry",
  blog_featured: "Featured Article",
  blog_featured_read: "Read Full Article",
  blog_last_updated: "Last Updated",
  blog_recent: "Recent Publications",
  blog_curated: "Curated Series",
  blog_back: "Back to Journal",
  blog_author: "Author",
  blog_published: "Published",
  blog_start_project: "Start a Project",
  blog_start_project_desc: "Ready to apply these insights to your system? Talk to our engineers.",
  blog_get_in_touch: "Get in Touch",
  blog_more: "More from the Journal",
  blog_join_engineers: "Join 15,000+ engineers receiving our monthly technical digest.",
  blog_join_desc: "Engineering Weekly",
  blog_subscribe: "Subscribe",
  blog_editorial_title: "Engineering Leadership in the New Era",
  blog_editorial_body1: "At Embedded Linux Group, we believe that true innovation isn't just about the code or the silicon—it's about the intersection of technical discipline and visionary leadership. Our insights are gathered from years of deploying critical systems in the most demanding environments on Earth.",
  blog_editorial_body2: "Our journal serves as an open documentation of our journey through these challenges. We share our breakthroughs, our architectural patterns, and our predictions for the global engineering landscape. Whether you're a CTO looking for strategic direction or a lead developer optimizing a kernel, there is a seat for you at our table.",
  blog_philosophy_label: "Core Philosophy",
  blog_philosophy_quote: "\"Complexity is the enemy of reliability. We build for the long term, ensuring every component serves a singular, focused purpose.\"",
  blog_edge_label: "The Edge Mandate",
  blog_edge_quote: "\"Processing where the action happens. Security where the data originates. This is the foundation of future-proof engineering.\"",

  showcase_detail_back: "Back to Showcase",
  showcase_detail_challenge: "The Challenge",
  showcase_detail_approach: "Our Approach",
  showcase_detail_outcome: "The Outcome",
  showcase_detail_client: "Client",
  showcase_detail_techstack: "Technology Stack",
  showcase_detail_similar: "Have a similar challenge?",
  showcase_detail_similar_desc: "Our engineers are ready to scope your project — no sales pitch, just technical depth.",
  showcase_detail_contact: "Get in Touch",
  showcase_detail_more: "More Case Studies",

  services_hero_label: "Specialized Engineering",
  services_hero_title: "Precision Engineering\nfor the Next Era.",
  services_hero_desc: "We bridge the gap between high-level architectural vision and low-level system performance. Embedded Linux Group specializes in hardening the core of your technology.",
  services_s1_title: "Embedded Linux & RTOS",
  services_s1_desc: "From kernel hardening to bespoke driver development. We optimize your operating system for maximum efficiency, safety, and reliability on silicon-constrained environments.",
  services_s1_f1: "Kernel Optimization & Patching",
  services_s1_f2: "Custom Bootloader (U-Boot, Barebox)",
  services_s1_f3: "Real-Time Patching (PREEMPT_RT)",
  services_s1_cta: "View Case Studies",
  services_s2_title: "Edge AI & ML",
  services_s2_desc: "Bringing intelligence to the source. We deploy high-performance neural networks directly on-device using model quantization and pruning.",
  services_s2_cta: "See AI Projects",
  services_s3_title: "Software Development & UX/UI",
  services_s3_desc: "We bridge the gap between human-centric design and technical performance. From intuitive interfaces to robust application logic, we build software that works as beautifully as the hardware it runs on.",
  services_s3_f1: "User-Centered UX",
  services_s3_f2: "High-Fidelity UI",
  services_s3_f3: "Cross-Platform Dev",
  services_s3_f4: "Performance Arch",
  services_s3_cta: "Explore Interface Design",
  services_s4_title: "Hardware Design",
  services_s4_desc: "End-to-end hardware development. High-speed PCB design, signal integrity analysis, and DFM for scale.",
  services_s4_tag1: "Multilayer PCB",
  services_s4_tag2: "FPGA/SoC",
  services_s4_cta: "View Hardware Gallery",
  services_s5_title: "IoT & Digital Twin",
  services_s5_desc: "Secure, resilient, and scalable. We architect the bridges between your edge devices and the cloud using MQTT, CoAP, and TLS-hardened protocols — creating live Digital Twin replicas of your physical assets.",
  services_s5_stat1: "Uptime",
  services_s5_stat2: "Encryption",
  services_s5_stat3: "Latency Focus",
  services_s5_cta: "See Connected Systems",
  services_method_title: "Our Methodology",
  services_step1_title: "Consultation",
  services_step1_desc: "Deep dive into technical requirements and architectural constraints.",
  services_step2_title: "Prototyping",
  services_step2_desc: "Rapid hardware and software validation in controlled environments.",
  services_step3_title: "Hardening",
  services_step3_desc: "Rigorous testing, optimization, and security audits for production.",
  services_step4_title: "Deployment",
  services_step4_desc: "Full-scale manufacturing support and OTA lifecycle management.",
  services_cta_title: "Ready to optimize your next engineering breakthrough?",
  services_cta_desc: "Connect with our principal engineers for a technical scoping call. No sales pitch, just pure engineering excellence.",
  services_cta_btn1: "Talk to an Expert",
  services_cta_btn2: "View Our Work",

  contact_label: "Get in Touch",
  contact_title: "Start Your Next Breakthrough.",
  contact_subtitle: "Partner with Embedded Linux Group to engineer resilient, high-performance systems. From kernel optimization to hardware integration, let's build the future of industry together.",
  contact_name: "Full Name",
  contact_email: "Work Email",
  contact_company: "Company",
  contact_message: "Tell us about your project...",
  contact_submit: "Send Message",
  contact_info_title: "Contact Information",
  contact_form_name: "Name",
  contact_form_company: "Company",
  contact_form_email: "Email",
  contact_form_industry: "Industry",
  contact_form_desc: "Project Description",
  contact_form_desc_placeholder: "Describe your technical requirements...",
  contact_form_budget: "Budget Range",
  contact_form_submit: "Submit Inquiry",
  contact_ind_auto: "Automotive",
  contact_ind_iot: "Industrial IoT",
  contact_ind_consumer: "Consumer Electronics",
  contact_ind_medical: "Medical Devices",
  contact_ind_agri: "Agriculture",
  contact_ind_smarthome: "Smart Home",
  contact_direct_title: "Direct Channels",
  contact_inquiries_label: "Inquiries",
  contact_support_label: "Engineering Support",
  contact_social_label: "Digital Presence",
  contact_hq_title: "Headquarters",
  contact_hq_address: "45/1 Sukhumvit Road, Klongtoey,\nBangkok 10110, Thailand",
  contact_hq_hours: "Open: Mon–Fri, 09:00 – 18:00 ICT",

  footer_tagline: "Precision embedded systems engineering for the world's most demanding applications.",
  footer_services: "Services",
  footer_showcase: "Showcase",
  footer_products: "Products",
  footer_academy: "Academy",
  footer_blog: "Blog",
  footer_contact: "Contact",
  footer_rights: "All rights reserved.",

  ind_all: "All Industries",
  ind_industrial: "Industrial Automation",
  ind_medical: "Medical Systems",
  ind_automotive: "Automotive",
  ind_agriculture: "Agriculture",
  ind_smarthome: "Smart Home",
  ind_educational: "Educational",
  ind_entertainment: "Entertainment",
  ind_energy: "Energy Management",

  svc_all: "All Services",
  svc_linux: "Embedded Linux & RTOS",
  svc_ai: "Embedded AI",
  svc_iot: "Embedded IoT",
  svc_software: "Software Development with UX/UI",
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
