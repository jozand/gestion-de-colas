import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

// ==== Fuentes de Next (ligeras y profesionales) ====
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// ==== Metadata global ====
export const metadata: Metadata = {
  title: "Gestión de Colas",
  description: "Sistema de turnos en tiempo real",
};

// ==== Root Layout ====
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body
        className={`
          min-h-screen 
          bg-gray-100 
          text-gray-900 
          ${geistSans.variable} 
          ${geistMono.variable} 
          antialiased
        `}
      >
        {children}
      </body>
    </html>
  );
}
