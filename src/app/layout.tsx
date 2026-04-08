import type { Metadata } from "next";
import { EB_Garamond, Manrope } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { LanguageProvider } from "@/context/LanguageContext";
import "./globals.css";

const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  variable: "--font-headline",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://embeddedlinuxgroup.com"),
  title: {
    default: "Embedded Linux Group Co.,Ltd.",
    template: "%s | Embedded Linux Group",
  },
  description:
    "Expert embedded engineering at agile scale. Embedded Linux, RTOS, IoT, and AI solutions from prototype to mass production — no MOQ. Based in Thailand, serving global clients.",
  keywords: [
    "embedded Linux",
    "RTOS",
    "IoT development",
    "embedded AI",
    "industrial automation",
    "hardware design",
    "firmware development",
    "Thailand embedded engineering",
  ],
  authors: [{ name: "Embedded Linux Group Co.,Ltd." }],
  creator: "Embedded Linux Group Co.,Ltd.",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large" },
  },
  openGraph: {
    title: "Embedded Linux Group Co.,Ltd.",
    description:
      "Expert embedded engineering — Embedded Linux, RTOS, IoT, and AI from prototype to mass production.",
    url: "https://embeddedlinuxgroup.com",
    siteName: "Embedded Linux Group",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Embedded Linux Group Co.,Ltd.",
    description:
      "Expert embedded engineering — Embedded Linux, RTOS, IoT, and AI from prototype to mass production.",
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
        className={`${ebGaramond.variable} ${manrope.variable} bg-background text-on-background font-body selection:bg-primary-fixed-dim selection:text-on-primary-fixed antialiased flex flex-col min-h-screen`}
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
