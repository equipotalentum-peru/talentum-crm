import type { Metadata } from "next";
import "./globals.css";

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
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}