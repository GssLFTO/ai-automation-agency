import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/Header";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "AI Automation Agency — Automatización con IA para crecer 10x",
  description:
    "Agencia de automatización con IA: Lead Gen Agents, Customer Support Agents y flujos con n8n. Implementaciones enfocadas en el 20% que genera el 80% del ROI.",
  openGraph: {
    title: "AI Automation Agency — Automatización con IA para crecer 10x",
    description:
      "Lead Gen Agents, Customer Support Agents y flujos con n8n. Implementaciones enfocadas en el 20% que genera el 80% del ROI.",
    type: "website",
  },
  metadataBase: new URL("https://example.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gold-radial`}>
        <Header />
        {children}
      </body>
    </html>
  );
}
