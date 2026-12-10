import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const isProductionDeployment = process.env.VERCEL_ENV === "production";

export const metadata: Metadata = {
  applicationName: "JCW Inversiones",
  title: {
    default: "JCW Inversiones | Restauración y pulido de cristales en Chile",
    template: "%s | JCW Inversiones",
  },
  description:
    "Restauración y pulido especializado de cristales. Evaluación técnica previa y cobertura en todo Chile.",
  category: "servicios de restauración de cristales",
  keywords: [
    "restauración de cristales",
    "pulido de vidrio",
    "pulido de cristales",
    "cristales arquitectónicos",
    "JCW Inversiones",
    "Chile",
  ],
  robots: {
    index: isProductionDeployment,
    follow: true,
  },
  openGraph: {
    title: "JCW Inversiones",
    description:
      "Restauración y pulido especializado de cristales en Chile.",
    locale: "es_CL",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "JCW Inversiones",
    description:
      "Restauración y pulido especializado de cristales en Chile.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${plusJakartaSans.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
