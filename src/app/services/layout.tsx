import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services | Embedded Linux Group Co.,Ltd.",
  description:
    "End-to-end embedded engineering services — Embedded Linux & RTOS, Embedded AI, IoT connectivity, and full-stack software development with UX/UI design.",
  keywords: [
    "embedded Linux services",
    "RTOS development",
    "IoT development Thailand",
    "embedded AI services",
    "firmware development company",
    "hardware software integration",
  ],
  openGraph: {
    title: "Services | Embedded Linux Group",
    description:
      "Embedded Linux & RTOS, Embedded AI, IoT, and software development services from ELG.",
    url: "https://embeddedlinuxgroup.com/services",
    siteName: "Embedded Linux Group",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Services | Embedded Linux Group",
    description:
      "Embedded Linux & RTOS, Embedded AI, IoT, and software development services from ELG.",
  },
  alternates: { canonical: "https://embeddedlinuxgroup.com/services" },
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
