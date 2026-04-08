import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Products | Embedded Linux Group Co.,Ltd.",
  description:
    "Hardware and software products built by ELG — embedded Linux boards, IoT gateways, edge AI modules, and development kits for rapid prototyping.",
  keywords: [
    "embedded Linux products",
    "IoT gateway",
    "edge AI module",
    "embedded development kit",
    "RTOS hardware",
    "Thailand embedded products",
  ],
  openGraph: {
    title: "Products | Embedded Linux Group",
    description:
      "Embedded Linux boards, IoT gateways, edge AI modules, and dev kits from ELG.",
    url: "https://embeddedlinuxgroup.com/products",
    siteName: "Embedded Linux Group",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Products | Embedded Linux Group",
    description:
      "Embedded Linux boards, IoT gateways, edge AI modules, and dev kits from ELG.",
  },
  alternates: { canonical: "https://embeddedlinuxgroup.com/products" },
};

export default function ProductsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
