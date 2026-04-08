import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Embedded Linux Group Co.,Ltd.",
  description:
    "Get in touch with the ELG engineering team. Start your embedded project — from prototype to mass production, no MOQ required.",
  keywords: [
    "contact embedded Linux Group",
    "embedded engineering consultation",
    "start embedded project",
    "IoT project Thailand",
    "embedded systems company contact",
  ],
  openGraph: {
    title: "Contact Us | Embedded Linux Group",
    description:
      "Start your embedded project with ELG — prototype to mass production, no MOQ.",
    url: "https://embeddedlinuxgroup.com/contact",
    siteName: "Embedded Linux Group",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | Embedded Linux Group",
    description:
      "Start your embedded project with ELG — prototype to mass production, no MOQ.",
  },
  alternates: { canonical: "https://embeddedlinuxgroup.com/contact" },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
