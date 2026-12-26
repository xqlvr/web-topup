import type { Metadata } from "next";
import { Header, Footer, MobileNav } from "@/components/site-shell";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "PopUp Game - Katalog Top Up", template: "%s | PopUp Game" },
  description: "Pratinjau toko top up game. Semua produk dan harga merupakan data contoh.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body>
        <Header />
        <main className="container main-content">{children}</main>
        <Footer />
        <MobileNav />
      </body>
    </html>
  );
}
