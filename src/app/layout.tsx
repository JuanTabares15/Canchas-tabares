import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Canchas Tabares | Alquiler de canchas sintéticas",
  description: "Reserva canchas de fútbol sintéticas en línea",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="antialiased">
        <header className="border-b border-green-200 bg-white shadow-sm">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
            <Link href="/" className="text-xl font-bold text-green-800">
              ⚽ Canchas Tabares
            </Link>
            <nav className="flex gap-4 text-sm font-medium text-green-700">
              <Link href="/" className="hover:text-green-900">
                Canchas
              </Link>
              <Link href="/mis-reservas" className="hover:text-green-900">
                Mis reservas
              </Link>
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
        <footer className="mt-12 border-t border-green-200 py-6 text-center text-sm text-green-600">
          © {new Date().getFullYear()} Canchas Tabares — Alquiler de canchas sintéticas
        </footer>
      </body>
    </html>
  );
}
