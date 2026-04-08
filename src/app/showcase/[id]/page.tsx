"use client";

import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { use } from "react";
import { useLanguage } from "@/context/LanguageContext";

type Project = {
  id: string;
  titleEN: string;
  titleTH: string;
  category: string;
  categoryTH: string;
  tag: string;
  tagTH: string;
  img: string;
  heroImg?: string;
  challengeEN: string;
  challengeTH: string;
  challengeDetailEN: string;
  challengeDetailTH: string;
  solutions: string[];
  solutionDetailEN: string;
  solutionDetailTH: string;
  outcomeEN: string;
  outcomeTH: string;
  outcomeDetailEN: string;
  outcomeDetailTH: string;
  quoteEN: string;
  quoteTH: string;
  quoteAuthor: string;
  customerLogo: number | null;
  metrics: { value: string; labelEN: string; labelTH: string }[];
  techStack: string[];
};

const PROJECTS: Project[] = [
  {
    id: "neuropath-surgical",
    titleEN: "NeuroPath Surgical Assistant",
    titleTH: "ผู้ช่วยการผ่าตัด NeuroPath",
    category: "Medical Systems",
    categoryTH: "ระบบการแพทย์",
    tag: "Medical Systems",
    tagTH: "ระบบการแพทย์",
    img: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=2000&auto=format&fit=crop",
    heroImg: "https://images.unsplash.com/photo-1530026186672-2cd00ffc50fe?q=80&w=2670&auto=format&fit=crop",
    challengeEN: "Latency in haptic feedback loops during remote microsurgery caused operator fatigue and increased procedural risk.",
    challengeTH: "ความล่าช้าในลูปการตอบสนอง haptic ระหว่างการผ่าตัดระยะไกลทำให้ผู้ปฏิบัติงานล้าและเพิ่มความเสี่ยงในขั้นตอน",
    challengeDetailEN: "The client's existing remote surgery platform suffered from 80–120ms round-trip haptic latency due to a cloud-processing bottleneck. Surgeons reported fatigue after 30-minute sessions, and the FDA flagged the latency as a patient-safety concern. The system needed a complete re-architecture at the OS and driver level.",
    challengeDetailTH: "แพลตฟอร์มการผ่าตัดระยะไกลของลูกค้ามีความล่าช้า haptic แบบ round-trip 80-120ms เนื่องจากคอขวดการประมวลผลบน cloud ศัลยแพทย์รายงานความล้าหลังจากเซสชัน 30 นาที และ FDA ตั้งข้อสังเกตความล่าช้าเป็นข้อกังวลด้านความปลอดภัยของผู้ป่วย ระบบต้องการการปรับสถาปัตยกรรมใหม่ทั้งหมดในระดับ OS และ driver",
    solutions: ["RTOS Optimization", "Edge AI Filtering", "Sub-1ms Haptics", "Custom Kernel Drivers"],
    solutionDetailEN: "Embedded Linux Group re-architected the haptic pipeline using PREEMPT_RT Linux patching and a custom kernel driver that bypassed the user-space scheduling overhead. A lightweight neural network (deployed on-device) filtered erroneous haptic signals. The entire feedback loop was moved to edge compute, eliminating cloud round-trips.",
    solutionDetailTH: "Embedded Linux Group ปรับสถาปัตยกรรม haptic pipeline ใหม่โดยใช้การ patch PREEMPT_RT Linux และ kernel driver กำหนดเองที่ข้าม scheduling overhead ของ user-space เครือข่ายประสาทเทียมขนาดเล็ก (ติดตั้งบนอุปกรณ์) กรอง haptic signal ที่ผิดพลาด วงจรป้อนกลับทั้งหมดถูกย้ายไปยัง edge compute ขจัด cloud round-trips",
    outcomeEN: "40% Latency Reduction",
    outcomeTH: "ลดความล่าช้า 40%",
    outcomeDetailEN: "FDA Class II Compliance achieved. End-to-end haptic latency reduced from ~100ms to under 60ms. The system was cleared by the FDA for clinical trials within 4 months of deployment.",
    outcomeDetailTH: "ได้รับการรับรองมาตรฐาน FDA Class II ความล่าช้า haptic ตั้งแต่ต้นจนจบลดจาก ~100ms เหลือต่ำกว่า 60ms ระบบได้รับการอนุมัติจาก FDA สำหรับการทดลองทางคลินิกภายใน 4 เดือนหลังติดตั้ง",
    quoteEN: "ELG's integration of low-latency haptics transformed our surgical suite from a concept to a market leader.",
    quoteTH: "การผสาน haptic เวลาตอบสนองต่ำของ ELG เปลี่ยนห้องผ่าตัดของเราจากแนวคิดสู่ผู้นำตลาด",
    quoteAuthor: "— CTO, MedTech Global",
    customerLogo: 21,
    metrics: [
      { value: "40%", labelEN: "Latency Reduction", labelTH: "ลดความล่าช้า" },
      { value: "99.99%", labelEN: "Uptime", labelTH: "Uptime" },
      { value: "4mo", labelEN: "FDA Clearance", labelTH: "การอนุมัติ FDA" },
      { value: "0", labelEN: "Safety Incidents", labelTH: "เหตุการณ์ความปลอดภัย" },
    ],
    techStack: ["PREEMPT_RT Linux", "Custom Kernel Drivers", "Edge AI (TensorRT Lite)", "C/C++", "ARM Cortex-A72"],
  },
  {
    id: "omnistack-logistics",
    titleEN: "OmniStack Logistics Hub",
    titleTH: "ศูนย์โลจิสติกส์ OmniStack",
    category: "Industrial Automation",
    categoryTH: "ระบบอัตโนมัติอุตสาหกรรม",
    tag: "Industrial Automation",
    tagTH: "ระบบอัตโนมัติอุตสาหกรรม",
    img: "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=2670&auto=format&fit=crop",
    heroImg: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2670&auto=format&fit=crop",
    challengeEN: "Sorting error rates exceeded 5% during peak seasonal demand at a Tier-1 global logistics terminal.",
    challengeTH: "อัตราข้อผิดพลาดในการจัดเรียงเกิน 5% ในช่วงความต้องการสูงสุดของฤดูกาลที่ terminal โลจิสติกส์ระดับ Tier-1",
    challengeDetailEN: "A leading Asian logistics operator was processing over 2 million packages per week during peak periods. Their legacy barcode-based sorting system was struggling with damaged labels and irregular packaging, leading to a 5.2% error rate that cost the business an estimated $2M per quarter in reshipments and manual sorting labor.",
    challengeDetailTH: "ผู้ประกอบการโลจิสติกส์ชั้นนำในเอเชียประมวลผลพัสดุกว่า 2 ล้านชิ้นต่อสัปดาห์ในช่วงพีค ระบบจัดเรียงแบบบาร์โค้ดรุ่นเก่ากำลังต่อสู้กับฉลากที่เสียหายและบรรจุภัณฑ์ที่ไม่สม่ำเสมอ ทำให้เกิดอัตราข้อผิดพลาด 5.2% ที่ทำให้ธุรกิจเสียค่าใช้จ่ายประมาณ 2 ล้านดอลลาร์ต่อไตรมาส",
    solutions: ["Computer Vision", "FPGA Acceleration", "Real-Time PLC", "Optical Character Recognition"],
    solutionDetailEN: "Embedded Linux Group deployed a custom computer vision system powered by an FPGA-accelerated inference pipeline. The embedded Linux platform ran a ported version of a state-of-the-art object detection model, optimized for 60fps throughput with zero GPU dependency. The system integrated directly with the existing Siemens PLC infrastructure.",
    solutionDetailTH: "Embedded Linux Group ติดตั้งระบบ computer vision กำหนดเองที่ขับเคลื่อนโดย FPGA-accelerated inference pipeline แพลตฟอร์ม embedded Linux รันโมเดลตรวจจับวัตถุที่ทันสมัย ปรับแต่งสำหรับ throughput 60fps โดยไม่ต้องพึ่ง GPU ระบบผสานเข้ากับโครงสร้างพื้นฐาน Siemens PLC ที่มีอยู่โดยตรง",
    outcomeEN: "99.8% Sorting Accuracy",
    outcomeTH: "ความแม่นยำในการจัดเรียง 99.8%",
    outcomeDetailEN: "2.4M items processed per week at peak. Error rate dropped from 5.2% to 0.2%, saving over $1.8M quarterly. System went live in under 12 weeks.",
    outcomeDetailTH: "ประมวลผล 2.4 ล้านชิ้นต่อสัปดาห์ในช่วงพีค อัตราข้อผิดพลาดลดจาก 5.2% เป็น 0.2% ประหยัดได้กว่า 1.8 ล้านดอลลาร์ต่อไตรมาส ระบบใช้งานจริงในเวลาไม่ถึง 12 สัปดาห์",
    quoteEN: "The precision achieved by the FPGA implementation surpassed all our expectations for high-volume sorting.",
    quoteTH: "ความแม่นยำที่ได้จากการใช้ FPGA เกินความคาดหวังทั้งหมดของเราสำหรับการจัดเรียงปริมาณสูง",
    quoteAuthor: "— VP Engineering, Logistics Corp",
    customerLogo: 19,
    metrics: [
      { value: "99.8%", labelEN: "Accuracy", labelTH: "ความแม่นยำ" },
      { value: "2.4M", labelEN: "Items/Week", labelTH: "ชิ้น/สัปดาห์" },
      { value: "12wk", labelEN: "Time to Deploy", labelTH: "เวลาติดตั้ง" },
      { value: "$1.8M", labelEN: "Quarterly Savings", labelTH: "ประหยัดต่อไตรมาส" },
    ],
    techStack: ["FPGA (Xilinx Artix-7)", "Embedded Linux (Yocto)", "Computer Vision", "OpenCV", "RS485 / Modbus"],
  },
  {
    id: "vshift-thermal",
    titleEN: "V-Shift Thermal Management",
    titleTH: "ระบบจัดการความร้อน V-Shift",
    category: "Automotive",
    categoryTH: "ยานยนต์",
    tag: "Automotive",
    tagTH: "ยานยนต์",
    img: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?q=80&w=2672&auto=format&fit=crop",
    heroImg: "https://images.unsplash.com/photo-1571954796313-c44e30db1f8e?q=80&w=2670&auto=format&fit=crop",
    challengeEN: "Battery thermal runaway risk during rapid charging cycles in extreme arid climates (up to 50°C ambient).",
    challengeTH: "ความเสี่ยงแบตเตอรี่ร้อนเกินระหว่างรอบการชาร์จเร็วในสภาพอากาศแห้งแล้งสุดขีด (สูงถึง 50°C โดยรอบ)",
    challengeDetailEN: "A Thai EV manufacturer launching vehicles in the Middle East market discovered their battery management system (BMS) was not rated for sustained 50°C ambient temperatures under rapid-charge protocols. Simulated abuse tests revealed a 3-in-1000 failure probability — unacceptable for a commercial launch.",
    challengeDetailTH: "ผู้ผลิต EV ไทยที่เปิดตัวรถในตลาดตะวันออกกลางพบว่าระบบจัดการแบตเตอรี่ (BMS) ไม่ได้รับการจัดอันดับสำหรับอุณหภูมิโดยรอบ 50°C ที่ยาวนานภายใต้โปรโตคอลการชาร์จเร็ว การทดสอบความเครียดเผยให้เห็นความน่าจะเป็นความล้มเหลว 3 ใน 1,000 ซึ่งไม่ยอมรับได้สำหรับการเปิดตัวเชิงพาณิชย์",
    solutions: ["Predictive Thermal Control", "CAN-Bus Optimization", "Custom Sensor Arrays", "Linux-based BMS"],
    solutionDetailEN: "ELG developed a dual-loop thermal prediction system running on a custom embedded Linux BMS controller. A gradient-boosted ML model, trained on 18 months of battery telemetry, predicted cell temperatures 30 seconds ahead, proactively throttling charge rates before thresholds were breached. Integrated over CAN-Bus with the existing vehicle network.",
    solutionDetailTH: "ELG พัฒนาระบบพยากรณ์ความร้อนแบบ dual-loop ที่ทำงานบน embedded Linux BMS controller กำหนดเอง โมเดล ML แบบ gradient-boosted ที่ฝึกบนข้อมูลโทรมาตรแบตเตอรี่ 18 เดือน คาดการณ์อุณหภูมิเซลล์ล่วงหน้า 30 วินาที ลดอัตราการชาร์จเชิงรุกก่อนที่จะถึง threshold รวมเข้ากับเครือข่ายรถยนต์ที่มีอยู่ผ่าน CAN-Bus",
    outcomeEN: "22% Range Efficiency Gain",
    outcomeTH: "เพิ่มประสิทธิภาพระยะทาง 22%",
    outcomeDetailEN: "Zero thermal incidents across 1 million fleet miles post-launch. Battery cycle life extended by 15% due to reduced thermal stress. Launched on schedule in Q3 2024.",
    outcomeDetailTH: "ไม่มีเหตุการณ์ความร้อนตลอด 1 ล้านไมล์ฝูงบินหลังเปิดตัว อายุวงจรแบตเตอรี่ขยายขึ้น 15% เนื่องจากความเครียดจากความร้อนลดลง เปิดตัวตามกำหนดเวลาใน Q3 2024",
    quoteEN: "ELG's engineering team solved a cooling bottleneck that three other vendors couldn't crack.",
    quoteTH: "ทีมวิศวกรรมของ ELG แก้ปัญหาคอขวดการระบายความร้อนที่ผู้จำหน่ายสามรายอื่นไม่สามารถแก้ได้",
    quoteAuthor: "— Head of R&D, VoltEV Automotive",
    customerLogo: 22,
    metrics: [
      { value: "22%", labelEN: "Range Gain", labelTH: "ระยะทางเพิ่มขึ้น" },
      { value: "0", labelEN: "Thermal Incidents", labelTH: "เหตุการณ์ความร้อน" },
      { value: "1M", labelEN: "Fleet Miles", labelTH: "ไมล์ฝูงบิน" },
      { value: "15%", labelEN: "Battery Life Gain", labelTH: "อายุแบตเตอรี่เพิ่ม" },
    ],
    techStack: ["Custom Embedded Linux BMS", "CAN-Bus Protocol", "ML (Gradient Boosting)", "C++", "Hardware Security Module"],
  },
  {
    id: "agri-sense-platform",
    titleEN: "AgriSense IoT Platform",
    titleTH: "แพลตฟอร์ม AgriSense IoT",
    category: "Agriculture",
    categoryTH: "เกษตรกรรม",
    tag: "Agriculture",
    tagTH: "เกษตรกรรม",
    img: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=2670&auto=format&fit=crop",
    heroImg: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2300&auto=format&fit=crop",
    challengeEN: "Remote paddy farms lacked real-time soil and climate data to optimize irrigation, causing 30% water waste.",
    challengeTH: "ฟาร์มนาข้าวห่างไกลขาดข้อมูลดินและสภาพอากาศแบบเรียลไทม์เพื่อปรับการชลประทาน ทำให้สูญเสียน้ำ 30%",
    challengeDetailEN: "A Thai agri-tech cooperative working across 200+ rice paddies in the Chao Phraya basin identified that inconsistent irrigation scheduling was the primary cause of yield variance between farms. Farmers were relying on historical calendars rather than live soil moisture data. Cellular connectivity was unavailable in most locations.",
    challengeDetailTH: "สหกรณ์ agri-tech ไทยที่ทำงานกับนาข้าวกว่า 200 แปลงในลุ่มแม่น้ำเจ้าพระยาพบว่าการกำหนดตารางชลประทานที่ไม่สม่ำเสมอเป็นสาเหตุหลักของความแปรปรวนในผลผลิต เกษตรกรพึ่งพาปฏิทินประวัติศาสตร์แทนข้อมูลความชื้นดินสด การเชื่อมต่อโทรศัพท์มือถือไม่มีในส่วนใหญ่ของพื้นที่",
    solutions: ["LPWAN Sensor Network", "Edge AI Soil Analysis", "Solar-Powered Nodes", "LoRaWAN Gateway"],
    solutionDetailEN: "ELG designed and deployed a solar-powered sensor node running a low-power ARM Cortex-M microcontroller with LoRa radio. Soil NPK, moisture, and microclimate data is processed on the node using a lightweight ML model for irrigation triggering — without cloud dependency. Gateway hubs aggregate data over LoRaWAN and relay to a web dashboard for cooperative managers.",
    solutionDetailTH: "ELG ออกแบบและติดตั้งโหนดเซ็นเซอร์พลังงานแสงอาทิตย์ที่ทำงานบน ARM Cortex-M microcontroller กำลังต่ำพร้อมวิทยุ LoRa ข้อมูล NPK ดิน ความชื้น และสภาพอากาศขนาดเล็กถูกประมวลผลบนโหนดโดยใช้โมเดล ML ขนาดเล็กสำหรับการกระตุ้นการชลประทาน โดยไม่ต้องพึ่ง cloud ฮับ gateway รวบรวมข้อมูลผ่าน LoRaWAN และส่งต่อไปยัง web dashboard",
    outcomeEN: "30% Water Savings",
    outcomeTH: "ประหยัดน้ำ 30%",
    outcomeDetailEN: "Yield improved by 18% in the pilot season. 200+ nodes deployed across 5 provinces in Thailand. Node battery life (solar-augmented) tested at 10+ years field-equivalent.",
    outcomeDetailTH: "ผลผลิตเพิ่มขึ้น 18% ในฤดูกาลนำร่อง ติดตั้งโหนดกว่า 200 โหนดใน 5 จังหวัดทั่วประเทศไทย อายุแบตเตอรี่โหนด (เสริมด้วยพลังงานแสงอาทิตย์) ทดสอบที่ 10+ ปีในภาคสนาม",
    quoteEN: "Our farms now run smarter than ever. The sensor data helped us cut costs and double our productivity insights.",
    quoteTH: "ฟาร์มของเราทำงานฉลาดกว่าเดิม ข้อมูลเซ็นเซอร์ช่วยให้เราลดต้นทุนและเพิ่มข้อมูลเชิงลึกด้านผลผลิตเป็นสองเท่า",
    quoteAuthor: "— Farm Operations Lead, GreenHarvest Co.",
    customerLogo: 23,
    metrics: [
      { value: "30%", labelEN: "Water Saved", labelTH: "ประหยัดน้ำ" },
      { value: "18%", labelEN: "Yield Increase", labelTH: "ผลผลิตเพิ่ม" },
      { value: "200+", labelEN: "Nodes Deployed", labelTH: "โหนดที่ติดตั้ง" },
      { value: "10yr", labelEN: "Node Lifespan", labelTH: "อายุโหนด" },
    ],
    techStack: ["LoRaWAN / LoRa", "ARM Cortex-M", "TinyML (Edge Impulse)", "Solar Power Management IC", "FreeRTOS"],
  },
  {
    id: "nexthome-hub",
    titleEN: "NextHome Central Hub",
    titleTH: "NextHome Hub ส่วนกลาง",
    category: "Smart Home",
    categoryTH: "บ้านอัจฉริยะ",
    tag: "Smart Home",
    tagTH: "บ้านอัจฉริยะ",
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=2670&auto=format&fit=crop",
    heroImg: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?q=80&w=2670&auto=format&fit=crop",
    challengeEN: "Existing smart home hubs relied on cloud-only processing, causing latency spikes and privacy concerns for premium users.",
    challengeTH: "ฮับบ้านอัจฉริยะที่มีอยู่พึ่งพาการประมวลผลบน cloud เท่านั้น ทำให้ความล่าช้าพุ่งสูงและเกิดความกังวลด้านความเป็นส่วนตัว",
    challengeDetailEN: "A Bangkok-based smart home startup targeting the luxury residential segment found that their cloud-dependent hub was creating 200–800ms response times for light and lock commands. Customer reviews cited the lag as a deal-breaker. Simultaneously, PDPA compliance requirements in Thailand tightened, making cloud-first IoT architectures legally risky for personal data.",
    challengeDetailTH: "สตาร์ทอัปบ้านอัจฉริยะในกรุงเทพฯ ที่กำหนดเป้าหมายกลุ่มที่อยู่อาศัยหรูพบว่าฮับที่พึ่งพา cloud ทำให้เวลาตอบสนอง 200-800ms สำหรับคำสั่งไฟและล็อค รีวิวลูกค้าอ้างถึงการหน่วงเป็นตัวทำลายข้อตกลง ขณะเดียวกันข้อกำหนดการปฏิบัติตาม PDPA ในไทยเข้มงวดขึ้น",
    solutions: ["Local Embedded Linux Gateway", "Matter/Thread Protocol Stack", "Zero-Cloud AI Inference", "mTLS Security"],
    solutionDetailEN: "ELG built a custom embedded Linux gateway using a quad-core ARM SoC running a full Matter/Thread stack alongside a local AI inference engine. All voice commands, automation logic, and device control run entirely on-premise. The hub still has optional cloud sync for remote access, but the default mode is fully local. Hardware security is anchored by a TPM 2.0 chip.",
    solutionDetailTH: "ELG สร้าง embedded Linux gateway กำหนดเองโดยใช้ ARM SoC แบบ quad-core ที่รัน Matter/Thread stack เต็มรูปแบบพร้อมกับ local AI inference engine คำสั่งเสียงทั้งหมด ตรรกะอัตโนมัติ และการควบคุมอุปกรณ์ทำงานบน on-premise อย่างสมบูรณ์ ความปลอดภัยฮาร์ดแวร์ถูกยึดโดยชิป TPM 2.0",
    outcomeEN: "< 20ms Local Latency",
    outcomeTH: "ความล่าช้าภายใน < 20ms",
    outcomeDetailEN: "100% on-premise data processing by default. Device response time reduced from 400ms average to under 20ms. PDPA-compliant out-of-the-box. Won 'Best Smart Home Product' at Thailand Electronics Expo 2024.",
    outcomeDetailTH: "ประมวลผลข้อมูล 100% บน on-premise โดยค่าเริ่มต้น เวลาตอบสนองอุปกรณ์ลดจากค่าเฉลี่ย 400ms เหลือต่ำกว่า 20ms สอดคล้องกับ PDPA นอกกล่อง ได้รับรางวัล 'ผลิตภัณฑ์บ้านอัจฉริยะยอดเยี่ยม' ในงาน Thailand Electronics Expo 2024",
    quoteEN: "The hub feels instant. Our customers noticed the difference on day one — no lag, no cloud dependency.",
    quoteTH: "ฮับรู้สึกทันที ลูกค้าของเราสังเกตเห็นความแตกต่างตั้งแต่วันแรก ไม่มีความล่าช้า ไม่ต้องพึ่งพา cloud",
    quoteAuthor: "— Product Director, Luminary Homes",
    customerLogo: 24,
    metrics: [
      { value: "<20ms", labelEN: "Response Time", labelTH: "เวลาตอบสนอง" },
      { value: "100%", labelEN: "On-Premise", labelTH: "บน On-Premise" },
      { value: "TPM 2.0", labelEN: "Security", labelTH: "ความปลอดภัย" },
      { value: "PDPA", labelEN: "Compliant", labelTH: "สอดคล้อง" },
    ],
    techStack: ["Embedded Linux (Buildroot)", "Matter / Thread / Zigbee", "TPM 2.0", "TensorFlow Lite", "ARM Cortex-A55"],
  },
];

export default function ShowcaseDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { lang, t } = useLanguage();

  const project = PROJECTS.find((p) => p.id === id);
  if (!project) notFound();

  const otherProjects = PROJECTS.filter((p) => p.id !== project.id).slice(0, 3);

  return (
    <main className="min-h-screen pt-24 pb-24">
      {/* Hero Banner */}
      <section className="relative h-[50vh] md:h-[60vh] overflow-hidden">
        <img
          src={project.heroImg || project.img}
          alt={lang === "en" ? project.titleEN : project.titleTH}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 max-w-7xl mx-auto px-6 pb-10">
          <span className="inline-block px-3 py-1 bg-primary text-on-primary rounded-full text-[10px] font-bold uppercase tracking-widest mb-4">
            {lang === "en" ? project.tag : project.tagTH}
          </span>
          <h1 className="font-headline text-4xl md:text-6xl text-on-surface leading-tight max-w-3xl">
            {lang === "en" ? project.titleEN : project.titleTH}
          </h1>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 mt-16">
        {/* Back Link */}
        <Link href="/showcase" className="inline-flex items-center gap-2 text-primary font-bold mb-12 hover:gap-3 transition-all">
          <span className="material-symbols-outlined text-lg">arrow_back</span>
          {t.showcase_detail_back}
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-14">
            {/* Challenge */}
            <section>
              <h2 className="font-headline text-3xl md:text-4xl mb-6 italic">{t.showcase_detail_challenge}</h2>
              <p className="text-on-surface-variant leading-relaxed text-lg mb-4">
                {lang === "en" ? project.challengeEN : project.challengeTH}
              </p>
              <p className="text-on-surface-variant leading-relaxed">
                {lang === "en" ? project.challengeDetailEN : project.challengeDetailTH}
              </p>
            </section>

            {/* Solution */}
            <section>
              <h2 className="font-headline text-3xl md:text-4xl mb-6 italic">{t.showcase_detail_approach}</h2>
              <ul className="flex flex-wrap gap-3 mb-6">
                {project.solutions.map((s) => (
                  <li key={s} className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-bold">
                    {s}
                  </li>
                ))}
              </ul>
              <p className="text-on-surface-variant leading-relaxed">
                {lang === "en" ? project.solutionDetailEN : project.solutionDetailTH}
              </p>
            </section>

            {/* Outcome */}
            <section>
              <h2 className="font-headline text-3xl md:text-4xl mb-6 italic">{t.showcase_detail_outcome}</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
                {project.metrics.map((m) => (
                  <div key={m.labelEN} className="bg-surface-container p-5 rounded-2xl text-center border border-outline-variant/20">
                    <div className="font-headline text-3xl text-primary mb-1">{m.value}</div>
                    <div className="text-[10px] font-bold text-outline uppercase tracking-widest">
                      {lang === "en" ? m.labelEN : m.labelTH}
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-on-surface-variant leading-relaxed">
                {lang === "en" ? project.outcomeDetailEN : project.outcomeDetailTH}
              </p>
            </section>

            {/* Quote */}
            <blockquote className="border-l-4 border-primary pl-8 py-2">
              <p className="font-headline text-2xl italic text-on-surface mb-4">
                &ldquo;{lang === "en" ? project.quoteEN : project.quoteTH}&rdquo;
              </p>
              <footer className="text-sm font-bold text-on-surface-variant uppercase tracking-widest">{project.quoteAuthor}</footer>
            </blockquote>
          </div>

          {/* Sidebar */}
          <div className="space-y-10">
            {/* Customer Logo */}
            {project.customerLogo && (
              <div className="bg-surface-container-low rounded-2xl p-8 border border-outline-variant/20 flex flex-col items-center gap-4">
                <p className="text-[10px] font-bold uppercase tracking-widest text-outline">{t.showcase_detail_client}</p>
                <div className="relative h-16 w-40">
                  <Image
                    src={`/Customer Logo/${project.customerLogo}.png`}
                    alt="Client Logo"
                    fill
                    sizes="160px"
                    className="object-contain"
                  />
                </div>
              </div>
            )}

            {/* Tech Stack */}
            <div className="bg-surface-container-low rounded-2xl p-8 border border-outline-variant/20">
              <h3 className="text-[10px] font-bold uppercase tracking-widest text-outline mb-5">{t.showcase_detail_techstack}</h3>
              <ul className="space-y-3">
                {project.techStack.map((tech) => (
                  <li key={tech} className="flex items-center gap-3 text-sm font-medium text-on-surface">
                    <span className="w-2 h-2 bg-primary rounded-full shrink-0" />
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA */}
            <div className="bg-primary rounded-2xl p-8 text-on-primary">
              <h3 className="font-headline text-2xl mb-3 italic">{t.showcase_detail_similar}</h3>
              <p className="text-sm opacity-90 mb-6 leading-relaxed">{t.showcase_detail_similar_desc}</p>
              <Link href="/contact" className="block w-full text-center bg-white text-primary font-bold py-3 rounded-xl hover:bg-opacity-90 active:scale-95 transition-all shadow-md">
                {t.showcase_detail_contact}
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* More Projects */}
      <section className="max-w-7xl mx-auto px-6 mt-24 pt-16 border-t border-outline-variant/20">
        <h2 className="font-headline text-3xl italic mb-10">{t.showcase_detail_more}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {otherProjects.map((p) => (
            <Link
              href={`/showcase/${p.id}`}
              key={p.id}
              className="group rounded-2xl overflow-hidden border border-outline-variant/20 hover:shadow-xl transition-all duration-300 flex flex-col bg-surface-container-low"
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={p.img}
                  alt={lang === "en" ? p.titleEN : p.titleTH}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-6">
                <span className="text-[10px] font-bold uppercase tracking-widest text-primary">
                  {lang === "en" ? p.tag : p.tagTH}
                </span>
                <h3 className="font-headline text-xl mt-2 group-hover:text-primary transition-colors">
                  {lang === "en" ? p.titleEN : p.titleTH}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
