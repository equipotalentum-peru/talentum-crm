import type { Metadata } from "next";
import "./globals.css";

import { ToastProvider } from "@/components/providers/toast-provider";

export const metadata: Metadata = {
  title: "Talentum CRM",
  description: "Sistema de gestión de reclutamiento y selección",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" data-scroll-behavior="smooth">
      <body>
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}