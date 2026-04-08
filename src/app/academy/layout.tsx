import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Academy | Embedded Linux Group Co.,Ltd.",
  description:
    "Level up your embedded engineering skills with ELG Academy — courses on embedded Linux, RTOS, IoT, AI at the edge, and hardware design.",
  keywords: [
    "embedded Linux course",
    "RTOS training",
    "IoT course Thailand",
    "edge AI training",
    "embedded systems academy",
    "firmware course",
  ],
  openGraph: {
    title: "Academy | Embedded Linux Group",
    description:
      "Courses on embedded Linux, RTOS, IoT, AI at the edge, and hardware design by ELG engineers.",
    url: "https://embeddedlinuxgroup.com/academy",
    siteName: "Embedded Linux Group",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Academy | Embedded Linux Group",
    description:
      "Courses on embedded Linux, RTOS, IoT, AI at the edge, and hardware design by ELG engineers.",
  },
  alternates: { canonical: "https://embeddedlinuxgroup.com/academy" },
};

export default function AcademyLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
