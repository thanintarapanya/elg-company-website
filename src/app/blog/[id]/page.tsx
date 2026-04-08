"use client";

import Link from "next/link";
import { notFound } from "next/navigation";
import { use } from "react";
import { useLanguage } from "@/context/LanguageContext";

type BlogPost = {
  id: string;
  titleEN: string;
  titleTH: string;
  categoryEN: string;
  categoryTH: string;
  date: string;
  readTime: string;
  img: string;
  excerptEN: string;
  excerptTH: string;
  contentEN: string[];
  contentTH: string[];
  author: string;
  authorRole: string;
};

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "future-of-riscv",
    titleEN: "The Future of RISC-V in Embedded Systems",
    titleTH: "อนาคตของ RISC-V ในระบบ Embedded",
    categoryEN: "Architecture",
    categoryTH: "สถาปัตยกรรม",
    date: "October 24, 2024",
    readTime: "12 min read",
    img: "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?q=80&w=2669&auto=format&fit=crop",
    excerptEN: "A deep dive into how open-standard instruction set architectures are disrupting the proprietary landscape of industrial embedded computing.",
    excerptTH: "การเจาะลึกว่าสถาปัตยกรรมชุดคำสั่งมาตรฐานเปิดกำลังเปลี่ยนแปลงภูมิทัศน์ของ embedded computing อุตสาหกรรมแบบ proprietary อย่างไร",
    author: "Dr. Somchai Pramuk",
    authorRole: "Principal Architect, Embedded Linux Group",
    contentEN: [
      "The RISC-V instruction set architecture (ISA) has moved from academic curiosity to production-ready silicon in less than a decade. For embedded systems engineers, this transition represents a fundamental shift in how we think about silicon sovereignty, supply chain risk, and long-term platform stability.",
      "Unlike ARM or x86, RISC-V is not owned by any single vendor. The specification is open, maintained by the RISC-V International consortium, and implementable by anyone — from a hobbyist building a softcore on an FPGA to a semiconductor giant taping out a multi-billion-transistor server chip. This openness is not merely a philosophical stance; it has profound engineering implications.",
      "**Minimal base, maximal flexibility.** The base RISC-V ISA (RV32I or RV64I) is intentionally minimal. There are no vestigial instruction sets accumulated over 40 years of backward compatibility. This makes toolchain development, formal verification, and security auditing dramatically simpler. Extensions (M for multiply/divide, A for atomics, F/D for floating-point) are added modularly. For an embedded engineer targeting a specific use case — say, a motor controller — you can verify a chip with fewer than 50 instructions.",
      "**Security implications.** The reduced attack surface of a minimal RISC-V implementation is a compelling argument for high-assurance applications. At Embedded Linux Group, we've been evaluating RISC-V softcores running on Xilinx and Intel FPGAs for safety-critical controllers where formal verification of the execution pipeline is a certification requirement. The ability to inspect every gate that runs your firmware is unprecedented for commercial hardware.",
      "**The Linux ecosystem.** Linux mainline support for RISC-V (riscv64) was merged in kernel 4.20, and the ecosystem has matured rapidly. Yocto Project, Buildroot, and OpenWRT all support RISC-V targets. Major distributions (Fedora, Debian, Ubuntu) ship RISC-V ports. The primary constraint today is not software but silicon availability — and this is changing fast with production chips from SiFive, StarFive, T-Head (Alibaba), and dozens of others entering the market.",
      "**Our recommendation.** For projects beginning design today with a 2026+ production horizon, RISC-V deserves serious evaluation — especially in applications where IP licensing costs, export-control exposure, or supply chain concentration are strategic concerns. The tooling is mature, the community is active, and the architectural trajectory is compelling.",
    ],
    contentTH: [
      "สถาปัตยกรรมชุดคำสั่ง (ISA) ของ RISC-V ได้เปลี่ยนจากความสนใจในแวดวงวิชาการสู่ซิลิกอนที่พร้อมสำหรับการผลิตในเวลาไม่ถึงทศวรรษ สำหรับวิศวกรระบบ embedded การเปลี่ยนแปลงนี้เป็นการเปลี่ยนแปลงพื้นฐานในวิธีที่เราคิดเกี่ยวกับ silicon sovereignty ความเสี่ยงของห่วงโซ่อุปทาน และความมั่นคงของแพลตฟอร์มระยะยาว",
      "ไม่เหมือน ARM หรือ x86 RISC-V ไม่ได้เป็นของผู้จำหน่ายรายเดียว ข้อกำหนดเป็นแบบเปิด ดูแลโดยกลุ่ม RISC-V International และสามารถนำไปใช้ได้โดยทุกคน ตั้งแต่นักงานอดิเรกที่สร้าง softcore บน FPGA ไปจนถึงบริษัทเซมิคอนดักเตอร์ขนาดใหญ่ ความเปิดกว้างนี้ไม่ใช่แค่จุดยืนทางปรัชญา แต่มีนัยทางวิศวกรรมที่ลึกซึ้ง",
      "**ฐานน้อยที่สุด ยืดหยุ่นสูงสุด** RISC-V ISA พื้นฐาน (RV32I หรือ RV64I) มีน้อยที่สุดโดยตั้งใจ ไม่มีชุดคำสั่งที่สะสมมากว่า 40 ปีของความเข้ากันได้ย้อนหลัง สิ่งนี้ทำให้การพัฒนา toolchain การตรวจสอบอย่างเป็นทางการ และการตรวจสอบความปลอดภัยง่ายขึ้นอย่างมาก",
      "**ผลกระทบด้านความปลอดภัย** พื้นที่โจมตีที่ลดลงของการใช้งาน RISC-V ขั้นต่ำเป็นข้อโต้แย้งที่น่าสนใจสำหรับแอปพลิเคชันที่ต้องการความมั่นใจสูง ที่ Embedded Linux Group เรากำลังประเมิน RISC-V softcore ที่ทำงานบน FPGA ของ Xilinx และ Intel สำหรับ controller ที่สำคัญต่อความปลอดภัย",
      "**ระบบนิเวศ Linux** การรองรับ mainline Linux สำหรับ RISC-V (riscv64) ถูกรวมในเคอร์เนล 4.20 และระบบนิเวศได้เติบโตอย่างรวดเร็ว Yocto Project, Buildroot และ OpenWRT ล้วนรองรับเป้าหมาย RISC-V Distribution หลัก (Fedora, Debian, Ubuntu) มีพอร์ต RISC-V ข้อจำกัดหลักในปัจจุบันไม่ใช่ซอฟต์แวร์ แต่เป็นความพร้อมของซิลิกอน",
      "**คำแนะนำของเรา** สำหรับโปรเจกต์ที่เริ่มออกแบบวันนี้โดยมีขอบฟ้าการผลิตปี 2026+ RISC-V สมควรได้รับการประเมินอย่างจริงจัง โดยเฉพาะในแอปพลิเคชันที่ค่าใช้จ่ายด้านใบอนุญาต IP การเปิดรับการควบคุมการส่งออก หรือการรวมตัวของห่วงโซ่อุปทานเป็นข้อกังวลเชิงกลยุทธ์",
    ],
  },
  {
    id: "optimizing-linux-kernels-ai",
    titleEN: "Optimizing Linux Kernels for Low-Latency AI",
    titleTH: "การปรับแต่ง Linux Kernel สำหรับ AI เวลาตอบสนองต่ำ",
    categoryEN: "Intelligence",
    categoryTH: "ปัญญาประดิษฐ์",
    date: "October 12, 2024",
    readTime: "9 min read",
    img: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=2000&auto=format&fit=crop",
    excerptEN: "Techniques for minimizing context-switching overhead in real-time AI inference at the edge using custom kernel modules.",
    excerptTH: "เทคนิคในการลด overhead ของ context-switching ใน real-time AI inference ที่ edge ด้วย kernel module กำหนดเอง",
    author: "Wanchai Rattanakul",
    authorRole: "Kernel Engineer, Embedded Linux Group",
    contentEN: [
      "Running neural network inference on embedded Linux systems demands a delicate balance: maximize computational throughput while maintaining the determinism required by co-located real-time tasks. Standard Linux is not a real-time operating system — but with the right patches and configuration, it can be made to behave like one for most practical purposes.",
      "**The PREEMPT_RT patch set.** The first and most impactful change is applying the PREEMPT_RT patch to the Linux kernel. This converts most kernel code paths from non-preemptible to preemptible, dramatically reducing worst-case interrupt latency from tens of milliseconds (vanilla kernel) to single-digit microseconds on modern ARM hardware. For applications like haptic feedback, industrial servo control, or sensor fusion, this alone can be the difference between a viable product and a failed certification.",
      "**CPU isolation and IRQ pinning.** Beyond PREEMPT_RT, we use the `isolcpus` kernel parameter to reserve dedicated CPU cores for real-time AI inference tasks. IRQ affinities are pinned away from these cores. The result is that the inference thread runs in a 'clean room' — free from OS jitter, background tasks, and interrupt storms.",
      "**Memory-locking and huge pages.** Dynamic memory allocation during inference causes jitter due to page faults and kernel memory management overhead. We use `mlockall()` to pre-fault and lock all process memory into RAM, and configure transparent huge pages (THP) or explicit huge pages for the model weight buffers. On an ARM Cortex-A72 running a MobileNetV2 variant, this reduced p99 inference latency by 18% in our benchmarks.",
      "**Model quantization and runtime selection.** The choice of inference runtime matters as much as kernel tuning. For most embedded Linux targets, we evaluate TensorFlow Lite, ONNX Runtime, and ncnn. Quantization to INT8 not only reduces model size by 4× but also enables SIMD acceleration paths (ARM NEON, RISC-V Vector) that floating-point models cannot fully utilize. In safety-critical applications, we add a post-quantization accuracy audit to ensure the quantization error is within specification.",
      "The combination of these techniques — PREEMPT_RT, CPU isolation, memory locking, and INT8 quantized inference — has enabled us to run production AI workloads on edge hardware that would otherwise require a dedicated GPU or TPU accelerator. The result: lower BOM cost, simpler integration, and more predictable system behavior.",
    ],
    contentTH: [
      "การรัน neural network inference บนระบบ embedded Linux ต้องการความสมดุลที่ละเอียดอ่อน: เพิ่ม computational throughput สูงสุดในขณะที่รักษา determinism ที่จำเป็นสำหรับ real-time tasks ที่อยู่ร่วมกัน Linux มาตรฐานไม่ใช่ระบบปฏิบัติการแบบ real-time แต่ด้วยการ patch และการตั้งค่าที่เหมาะสม สามารถทำให้ทำงานเหมือนกันได้สำหรับวัตถุประสงค์ส่วนใหญ่",
      "**ชุด patch PREEMPT_RT** การเปลี่ยนแปลงที่สำคัญที่สุดคือการใช้ PREEMPT_RT patch กับ Linux kernel ซึ่งแปลง code path ส่วนใหญ่ในเคอร์เนลจาก non-preemptible เป็น preemptible ลด worst-case interrupt latency จากสิบ ms (vanilla kernel) ลงเหลือหน่วย microsecond บนฮาร์ดแวร์ ARM สมัยใหม่",
      "**การแยก CPU และการปัก IRQ** นอกเหนือจาก PREEMPT_RT เราใช้พารามิเตอร์เคอร์เนล `isolcpus` เพื่อสำรอง CPU core เฉพาะสำหรับ real-time AI inference tasks IRQ affinities ถูกปักห่างจาก core เหล่านี้ ผลลัพธ์คือ inference thread ทำงานใน 'clean room' ปราศจาก OS jitter",
      "**Memory-locking และ huge pages** การจัดสรรหน่วยความจำแบบ dynamic ระหว่าง inference ทำให้เกิด jitter เราใช้ `mlockall()` เพื่อ pre-fault และล็อคหน่วยความจำทั้งหมดลงใน RAM และตั้งค่า huge pages สำหรับ model weight buffers บน ARM Cortex-A72 สิ่งนี้ลด p99 inference latency ลง 18% ในการทดสอบของเรา",
      "**Model quantization และการเลือก runtime** การเลือก inference runtime สำคัญพอกับการปรับแต่งเคอร์เนล เราประเมิน TensorFlow Lite, ONNX Runtime และ ncnn การ quantize เป็น INT8 ไม่เพียงลดขนาดโมเดล 4× แต่ยังเปิดใช้ SIMD acceleration paths ที่โมเดล floating-point ไม่สามารถใช้ได้อย่างเต็มที่",
      "การรวมกันของเทคนิคเหล่านี้ — PREEMPT_RT, CPU isolation, memory locking และ INT8 quantized inference — ทำให้เราสามารถรัน AI workload สำหรับการผลิตบนฮาร์ดแวร์ edge ที่จะต้องใช้ GPU หรือ TPU แบบเฉพาะ ผลลัพธ์: ค่าใช้จ่าย BOM ต่ำลง การผสานรวมง่ายขึ้น และพฤติกรรมของระบบที่คาดเดาได้มากขึ้น",
    ],
  },
  {
    id: "secure-iot-infrastructure",
    titleEN: "Building Secure IoT Infrastructure",
    titleTH: "การสร้างโครงสร้างพื้นฐาน IoT ที่ปลอดภัย",
    categoryEN: "Infrastructure",
    categoryTH: "โครงสร้างพื้นฐาน",
    date: "October 5, 2024",
    readTime: "8 min read",
    img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2672&auto=format&fit=crop",
    excerptEN: "Why hardware-rooted trust is the only path forward for the next generation of smart city and utility management.",
    excerptTH: "เหตุใด hardware-rooted trust จึงเป็นเส้นทางเดียวสำหรับการจัดการเมืองอัจฉริยะและสาธารณูปโภครุ่นต่อไป",
    author: "Tanawat Srisuk",
    authorRole: "Security Lead, Embedded Linux Group",
    contentEN: [
      "The most dangerous assumption in IoT security is that software-only protection is sufficient. In embedded systems deployed at grid substations, water treatment plants, or building automation infrastructure, a compromised device is not merely a data breach — it's a potential physical safety event. Hardware-rooted trust is not optional in this context.",
      "**The Trusted Platform Module (TPM 2.0).** A TPM is a dedicated security microcontroller that stores cryptographic keys in tamper-resistant hardware, independent of the main application processor. Even if the OS is compromised, the TPM's private keys cannot be extracted. We use TPM 2.0 chips for device identity (EK certificate), measured boot (PCR extension), and disk encryption key sealing in all of our infrastructure deployments.",
      "**Secure boot and signed firmware.** Every device we ship uses a hardware-enforced secure boot chain: the SoC boot ROM verifies the bootloader (U-Boot) signature using a device-unique key burned into OTP fuses. U-Boot verifies the Linux kernel FIT image. The kernel verifies kernel modules. Any tampering breaks the chain. Combined with dm-verity for read-only root filesystem integrity, the attack surface for persistent firmware compromise is essentially zero.",
      "**mTLS for device-to-cloud communication.** Symmetric-key authentication (shared secrets) is widely used in IoT protocols but fundamentally unsafe at scale — one compromised device exposes all devices. We mandate mutual TLS (mTLS) with per-device X.509 certificates issued from a private PKI. Certificate rotation is automated via EST (RFC 7030). This architecture means that device A cannot impersonate device B, and a revoked certificate is immediately rejected by the broker.",
      "**Network segmentation.** IoT devices should never have unrestricted access to the corporate LAN or the internet. We implement strict network segmentation using VLANs and firewall rules: IoT devices can only communicate with their designated MQTT broker on a specific port, and nothing else. Lateral movement by a compromised device is contained.",
      "The combination of hardware security anchors, verified boot, mTLS device authentication, and network segmentation creates defense-in-depth that is genuinely resilient — not just compliant on paper. This is the security posture we believe every critical infrastructure IoT deployment should adopt.",
    ],
    contentTH: [
      "สมมติฐานที่อันตรายที่สุดในด้านความปลอดภัย IoT คือการป้องกันโดยซอฟต์แวร์อย่างเดียวเพียงพอ ในระบบ embedded ที่ติดตั้งที่สถานีย่อยกริด โรงบำบัดน้ำ หรือโครงสร้างพื้นฐานระบบอัตโนมัติของอาคาร อุปกรณ์ที่ถูกบุกรุกไม่ใช่แค่การละเมิดข้อมูล แต่เป็นเหตุการณ์ความปลอดภัยทางกายภาพที่อาจเกิดขึ้น",
      "**Trusted Platform Module (TPM 2.0)** TPM คือ microcontroller ความปลอดภัยเฉพาะทางที่เก็บ cryptographic key ในฮาร์ดแวร์ที่ต้านทานการงัดแงะ อิสระจาก processor แอปพลิเคชันหลัก แม้ OS จะถูกบุกรุก private key ของ TPM ก็ไม่สามารถดึงออกได้ เราใช้ชิป TPM 2.0 สำหรับ device identity, measured boot และการปิดผนึก disk encryption key",
      "**Secure boot และ firmware ที่ลงนาม** ทุกอุปกรณ์ที่เราส่งมอบใช้ห่วงโซ่ secure boot ที่บังคับใช้โดยฮาร์ดแวร์: SoC boot ROM ตรวจสอบลายเซ็น bootloader (U-Boot) โดยใช้ key เฉพาะอุปกรณ์ที่เขียนลงใน OTP fuses",
      "**mTLS สำหรับการสื่อสารอุปกรณ์กับ cloud** การพิสูจน์ตัวตนด้วย symmetric-key (shared secrets) ใช้กันอย่างแพร่หลายในโปรโตคอล IoT แต่ไม่ปลอดภัยโดยพื้นฐานในระดับขนาดใหญ่ เราบังคับใช้ mutual TLS (mTLS) พร้อมใบรับรอง X.509 ต่ออุปกรณ์ที่ออกจาก PKI ส่วนตัว",
      "**การแบ่งส่วนเครือข่าย** อุปกรณ์ IoT ไม่ควรมีการเข้าถึง LAN องค์กรหรืออินเทอร์เน็ตอย่างไม่จำกัด เราใช้การแบ่งส่วนเครือข่ายอย่างเข้มงวดโดยใช้ VLAN และกฎ firewall อุปกรณ์ IoT สามารถสื่อสารได้เฉพาะกับ MQTT broker ที่กำหนดเท่านั้น",
      "การรวมกันของ hardware security anchors, verified boot, mTLS device authentication และ network segmentation สร้าง defense-in-depth ที่ยืดหยุ่นอย่างแท้จริง ไม่ใช่แค่ปฏิบัติตามกฎบนกระดาษ นี่คือท่าทางความปลอดภัยที่เราเชื่อว่าทุก IoT deployment ด้านโครงสร้างพื้นฐานที่สำคัญควรนำมาใช้",
    ],
  },
  {
    id: "thermal-dynamics-computing",
    titleEN: "Thermal Dynamics in High-Density Computing",
    titleTH: "พลศาสตร์ความร้อนในการประมวลผลความหนาแน่นสูง",
    categoryEN: "Hardware",
    categoryTH: "ฮาร์ดแวร์",
    date: "September 28, 2024",
    readTime: "7 min read",
    img: "https://images.unsplash.com/photo-1544256718-3bcf237f3974?q=80&w=2671&auto=format&fit=crop",
    excerptEN: "Managing heat dissipation in compact embedded environments without sacrificing performance reliability.",
    excerptTH: "การจัดการการระบายความร้อนในสภาพแวดล้อม embedded ขนาดกะทัดรัดโดยไม่สูญเสียประสิทธิภาพ",
    author: "Pakpoom Jaidee",
    authorRole: "Hardware Design Lead, Embedded Linux Group",
    contentEN: [
      "As embedded computing density increases — more cores, higher clock speeds, AI accelerators — thermal management has become a first-order design constraint rather than an afterthought. In industrial enclosures and ruggedized form factors where active cooling is unavailable or unreliable, the thermal design determines whether a system meets its performance SLA in the field.",
      "**Thermal simulation before fabrication.** We run finite element analysis (FEA) thermal simulations on PCB layouts before committing to fabrication. Tools like ANSYS Icepak or the open-source OpenFOAM allow us to model copper pour distribution, component placement, and enclosure airflow. Hotspot identification at the simulation stage costs hours of engineer time; discovering the same problem in a prototype costs weeks.",
      "**Copper pour strategy.** Many designers treat copper pour as a routing convenience. We treat it as a thermal tool. Strategic ground plane copper on inner layers acts as a heat spreader between high-dissipation components (SoC, power regulators, DDR memory) and thermal vias connecting to the outer copper layers. On our EV battery management controller project, this technique reduced peak SoC junction temperature by 12°C compared to the initial layout.",
      "**Dynamic thermal throttling.** On embedded Linux SoCs, we configure the kernel's thermal framework (`thermal_zone`, `thermal_cooling_device`) to implement graduated performance throttling before the hardware protection temperature is reached. Rather than a hard thermal shutdown, the system gracefully reduces CPU frequency, inference throughput, or communication rates while maintaining core functionality.",
      "**Phase change materials (PCM) and vapor chambers.** For the highest power densities — NVIDIA Jetson-class modules in sealed enclosures — passive thermal solutions include phase change thermal interface materials (TIMs) with 5–8 W/mK conductivity, and copper vapor chambers that spread heat across the entire enclosure surface area. These add cost and require careful mechanical design, but enable fanless operation in what would otherwise require forced-air cooling.",
      "Thermal engineering is not glamorous, but it is often the difference between a product that lasts 10 years in the field and one that fails in 18 months due to thermal cycling degradation. We invest in it from day one.",
    ],
    contentTH: [
      "เมื่อความหนาแน่นของ embedded computing เพิ่มขึ้น — core มากขึ้น ความเร็วสัญญาณนาฬิกาสูงขึ้น AI accelerator — การจัดการความร้อนกลายเป็นข้อจำกัดการออกแบบอันดับแรกแทนที่จะเป็นเรื่องรอง ในตู้อุตสาหกรรมที่การระบายความร้อนแบบ active ไม่สามารถใช้ได้หรือไม่น่าเชื่อถือ การออกแบบความร้อนจะกำหนดว่าระบบจะตรงตาม SLA ในภาคสนามหรือไม่",
      "**การจำลองความร้อนก่อนการผลิต** เราดำเนินการจำลองความร้อนด้วยการวิเคราะห์ finite element (FEA) บนการออกแบบ PCB ก่อนที่จะผลิต เครื่องมืออย่าง ANSYS Icepak หรือ OpenFOAM แบบ open-source ช่วยให้เราจำลองการกระจาย copper pour การวางตำแหน่งส่วนประกอบ และการไหลเวียนอากาศในตู้",
      "**กลยุทธ์ copper pour** นักออกแบบหลายคนถือว่า copper pour เป็นเพียงความสะดวกในการเดินสาย เราถือว่ามันเป็นเครื่องมือความร้อน copper บน ground plane เชิงกลยุทธ์บนชั้นใน ทำหน้าที่เป็นตัวกระจายความร้อนระหว่างส่วนประกอบที่สูญเสียพลังงานสูง ในโปรเจกต์ BMS ของ EV เราลดอุณหภูมิ SoC junction สูงสุดลง 12°C",
      "**Dynamic thermal throttling** บน embedded Linux SoC เราตั้งค่า thermal framework ของเคอร์เนลเพื่อใช้ graduated performance throttling ก่อนถึงอุณหภูมิป้องกันของฮาร์ดแวร์ แทนที่จะปิดความร้อนแบบ hard ระบบจะลดความถี่ CPU อย่างงดงาม",
      "**Phase change materials (PCM) และ vapor chambers** สำหรับความหนาแน่นพลังงานสูงสุด — โมดูลระดับ NVIDIA Jetson ในตู้ปิดผนึก — โซลูชันความร้อนแบบ passive รวมถึง phase change thermal interface materials (TIMs) ที่มีการนำความร้อน 5-8 W/mK และ vapor chambers ทองแดงที่กระจายความร้อนทั่วพื้นผิวตู้ทั้งหมด",
      "วิศวกรรมความร้อนไม่ได้หรูหรา แต่มักเป็นความแตกต่างระหว่างผลิตภัณฑ์ที่ใช้งานได้ 10 ปีในภาคสนามกับที่ล้มเหลวใน 18 เดือนเนื่องจากความเสื่อมสภาพจากการเปลี่ยนแปลงความร้อน เราลงทุนในเรื่องนี้ตั้งแต่วันแรก",
    ],
  },
];

function RichText({ text }: { text: string }) {
  const parts = text.split(/\*\*(.*?)\*\*/g);
  return (
    <p className="text-on-surface-variant leading-relaxed text-lg">
      {parts.map((part, j) =>
        j % 2 === 1 ? (
          <strong key={j} className="text-on-surface font-bold">
            {part}
          </strong>
        ) : (
          <span key={j}>{part}</span>
        )
      )}
    </p>
  );
}

export default function BlogDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { lang, t } = useLanguage();

  const post = BLOG_POSTS.find((p) => p.id === id);
  if (!post) notFound();

  const others = BLOG_POSTS.filter((p) => p.id !== post.id).slice(0, 3);
  const content = lang === "en" ? post.contentEN : post.contentTH;

  return (
    <main className="min-h-screen pt-24 pb-24">
      {/* Hero */}
      <section className="relative h-[50vh] md:h-[60vh] overflow-hidden">
        <img src={post.img} alt={lang === "en" ? post.titleEN : post.titleTH} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 max-w-5xl mx-auto px-6 pb-12">
          <div className="flex items-center gap-4 mb-4">
            <span className="px-3 py-1 bg-primary text-on-primary rounded-full text-[10px] font-bold uppercase tracking-widest">
              {lang === "en" ? post.categoryEN : post.categoryTH}
            </span>
            <span className="text-sm text-on-surface-variant">{post.readTime}</span>
          </div>
          <h1 className="font-headline text-4xl md:text-6xl text-on-surface leading-tight max-w-3xl">
            {lang === "en" ? post.titleEN : post.titleTH}
          </h1>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-6 mt-16">
        {/* Back link */}
        <Link href="/blog" className="inline-flex items-center gap-2 text-primary font-bold mb-12 hover:gap-3 transition-all">
          <span className="material-symbols-outlined text-lg">arrow_back</span>
          {t.blog_back}
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Article body */}
          <article className="lg:col-span-2 space-y-8">
            <p className="text-xl text-on-surface-variant leading-relaxed font-light border-l-4 border-primary pl-6 italic">
              {lang === "en" ? post.excerptEN : post.excerptTH}
            </p>
            {content.map((para, i) => (
              <RichText key={i} text={para} />
            ))}
          </article>

          {/* Sidebar */}
          <aside className="space-y-8">
            {/* Author */}
            <div className="bg-surface-container-low rounded-2xl p-8 border border-outline-variant/20">
              <p className="text-[10px] font-bold uppercase tracking-widest text-outline mb-4">{t.blog_author}</p>
              <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mb-3">
                <span className="material-symbols-outlined text-primary text-2xl">person</span>
              </div>
              <p className="font-bold text-on-surface">{post.author}</p>
              <p className="text-sm text-on-surface-variant mt-1">{post.authorRole}</p>
            </div>

            {/* Meta */}
            <div className="bg-surface-container-low rounded-2xl p-8 border border-outline-variant/20">
              <p className="text-[10px] font-bold uppercase tracking-widest text-outline mb-4">{t.blog_published}</p>
              <p className="text-on-surface font-medium">{post.date}</p>
              <p className="text-sm text-on-surface-variant mt-1">{post.readTime}</p>
            </div>

            {/* CTA */}
            <div className="bg-primary rounded-2xl p-8 text-on-primary">
              <h3 className="font-headline text-xl mb-3 italic">{t.blog_start_project}</h3>
              <p className="text-sm opacity-90 mb-6 leading-relaxed">
                {t.blog_start_project_desc}
              </p>
              <Link
                href="/contact"
                className="block w-full text-center bg-white text-primary font-bold py-3 rounded-xl hover:bg-opacity-90 active:scale-95 transition-all shadow-md"
              >
                {t.blog_get_in_touch}
              </Link>
            </div>
          </aside>
        </div>
      </div>

      {/* More Articles */}
      {others.length > 0 && (
        <section className="max-w-5xl mx-auto px-6 mt-24 pt-16 border-t border-outline-variant/20">
          <h2 className="font-headline text-3xl italic mb-10">{t.blog_more}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {others.map((p) => (
              <Link
                href={`/blog/${p.id}`}
                key={p.id}
                className="group rounded-2xl overflow-hidden border border-outline-variant/20 hover:shadow-xl transition-all duration-300 flex flex-col bg-surface-container-low"
              >
                <div className="aspect-video overflow-hidden">
                  <img src={p.img} alt={lang === "en" ? p.titleEN : p.titleTH} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="p-6">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-primary">
                    {lang === "en" ? p.categoryEN : p.categoryTH}
                  </span>
                  <h3 className="font-headline text-lg mt-2 group-hover:text-primary transition-colors leading-snug">
                    {lang === "en" ? p.titleEN : p.titleTH}
                  </h3>
                  <p className="text-xs text-on-surface-variant mt-2">{p.readTime}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
