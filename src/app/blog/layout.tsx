import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Engineering Blog | Embedded Linux Group Co.,Ltd.",
  description:
    "Insights, tutorials, and deep dives on embedded Linux, RTOS, IoT, edge AI, and hardware design from ELG's engineering team.",
  keywords: [
    "embedded Linux blog",
    "RTOS tutorials",
    "IoT engineering",
    "edge AI",
    "hardware design",
    "firmware development",
  ],
  openGraph: {
    title: "Engineering Blog | Embedded Linux Group",
    description:
      "Insights and deep dives on embedded Linux, RTOS, IoT, and edge AI from ELG's engineers.",
    url: "https://embeddedlinuxgroup.com/blog",
    siteName: "Embedded Linux Group",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Engineering Blog | Embedded Linux Group",
    description:
      "Insights and deep dives on embedded Linux, RTOS, IoT, and edge AI from ELG's engineers.",
  },
  alternates: { canonical: "https://embeddedlinuxgroup.com/blog" },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
