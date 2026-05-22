import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Canchas Tabares",
  description: "Alquiler de canchas sintÃ©ticas",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="antialiased">{children}</body>
    </html>
  );
}
