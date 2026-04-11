import type { Metadata } from "next";
import { Syne, DM_Sans } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { LanguageProvider } from "@/context/LanguageContext";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-headline",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://embeddedlinuxgroup.com"),
  title: {
    default: "Embedded Linux Group Co.,Ltd. | Custom Linux BSP & Edge AI",
    template: "%s | Embedded Linux Group",
  },
  description:
    "Expert embedded Linux development — custom Linux BSP, Yocto Project, RTOS firmware, and edge AI inference. Prototype to production with no MOQ. Based in Thailand.",
  keywords: [
    "embedded Linux development",
    "custom Linux BSP",
    "Yocto Project",
    "RTOS firmware development",
    "edge AI inference",
    "TinyML",
    "IoT platform development",
    "industrial IoT solutions",
    "prototype to production",
    "hardware design services",
    "no MOQ embedded systems",
    "embedded systems consulting Thailand",
  ],
  authors: [{ name: "Embedded Linux Group Co.,Ltd." }],
  creator: "Embedded Linux Group Co.,Ltd.",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large" },
  },
  openGraph: {
    title: "Embedded Linux Group | Custom Linux BSP & Edge AI",
    description:
      "Expert embedded Linux development, Yocto BSP, RTOS firmware, and edge AI inference — prototype to production, no MOQ.",
    url: "https://embeddedlinuxgroup.com",
    siteName: "Embedded Linux Group",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Embedded Linux Group | Custom Linux BSP & Edge AI",
    description:
      "Expert embedded Linux development, Yocto BSP, RTOS firmware, and edge AI inference — prototype to production, no MOQ.",
    creator: "@EmbeddedLinuxGroup",
  },
  alternates: { canonical: "https://embeddedlinuxgroup.com" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="light">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
        <style>
          {`
            .material-symbols-outlined {
              font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
            }
          `}
        </style>
      </head>
      <body
        className={`${syne.variable} ${dmSans.variable} bg-background text-on-background font-body selection:bg-primary-fixed-dim selection:text-on-primary-fixed antialiased flex flex-col min-h-screen`}
      >
        <LanguageProvider>
          <Navbar />
          {children}
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
