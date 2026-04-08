import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Project Showcase | Embedded Linux Group Co.,Ltd.",
  description:
    "Explore our portfolio of embedded systems, IoT, AI, and industrial automation projects delivered across Medical, Automotive, Agriculture, Smart Home, and more industries.",
  keywords: [
    "embedded systems projects",
    "IoT showcase",
    "embedded AI portfolio",
    "industrial automation Thailand",
    "RTOS projects",
    "embedded Linux case studies",
  ],
  openGraph: {
    title: "Project Showcase | Embedded Linux Group",
    description:
      "Real-world embedded engineering case studies — from surgical robotics to smart agriculture.",
    url: "https://embeddedlinuxgroup.com/showcase",
    siteName: "Embedded Linux Group",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Project Showcase | Embedded Linux Group",
    description:
      "Real-world embedded engineering case studies — from surgical robotics to smart agriculture.",
  },
  alternates: { canonical: "https://embeddedlinuxgroup.com/showcase" },
};

export default function ShowcaseLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
