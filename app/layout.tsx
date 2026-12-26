import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700"],
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["400", "500"],
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://ncarrasco.github.io/norman-portafolio";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Norman Carrasco — Senior Data Analyst · BI y fraude bancario",
  description:
    "Senior Data Analyst y Subgerente de Datos con más de 12 años en TI y 10 en banca. SQL, Power BI, Report Builder, IBM DataStage, Oracle y prevención de fraude.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Norman Carrasco — Senior Data Analyst · BI y fraude bancario",
    description:
      "Más de 12 años en tecnología y 10 en banca especializado en SQL, Power BI, ETL/DataStage, Oracle y prevención de fraude.",
    url: "/",
    siteName: "Norman Carrasco",
    type: "website",
    locale: "es_ES",
    images: [
      {
        url: "/image/og-image.jpg",
        width: 1200,
        height: 1200,
        alt: "Norman Carrasco — Senior Data Analyst",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Norman Carrasco — Senior Data Analyst · BI y fraude bancario",
    description:
      "Más de 12 años en tecnología y 10 en banca especializado en SQL, Power BI, ETL/DataStage, Oracle y prevención de fraude.",
    images: ["/image/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${jakarta.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-[var(--bg)] text-[var(--text)] selection:bg-sky-500/20">
        {children}
      </body>
    </html>
  );
}
