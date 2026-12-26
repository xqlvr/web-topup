import Image from "next/image";
import Link from "next/link";

const links = [
  { href: "/", label: "Beranda", symbol: "⌂" },
  { href: "/#game", label: "Top Up", symbol: "▦" },
  { href: "/cek-transaksi", label: "Cek", symbol: "◎" },
  { href: "/login", label: "Akun", symbol: "♙" },
];

export function Brand() {
  return <Link href="/" className="brand"><Image src="/logo.svg" width={44} height={44} alt="" priority /><span>Pop<span>Up</span><small>GAME STORE</small></span></Link>;
}

export function Header() {
  return (
    <header>
      <div className="promo">Mode demo • Produk dan nominal hanya contoh</div>
      <div className="container nav"><Brand /><nav aria-label="Menu utama">{links.slice(0, 3).map(link => <Link key={link.href} href={link.href}>{link.label}</Link>)}</nav><Link href="/login" className="button small">Masuk <span aria-hidden="true">↗</span></Link></div>
    </header>
  );
}

export function MobileNav() {
  return <nav className="mobile-nav" aria-label="Navigasi seluler">{links.map(link => <Link key={link.href} href={link.href}><span aria-hidden="true">{link.symbol}</span>{link.label}</Link>)}</nav>;
}

export function Footer() {
  return <footer><div className="container footer-content"><div><Brand /><p>Temukan game favoritmu dalam satu tempat.</p><p className="muted">Pratinjau Tahap 1 — belum menerima pembayaran.</p></div><div><h3>Bantuan</h3><Link href="/cek-transaksi">Cek transaksi</Link><Link href="/#faq">FAQ</Link></div><div><h3>Informasi</h3><Link href="/syarat-ketentuan">Syarat &amp; ketentuan</Link><Link href="/privasi">Privasi</Link><Link href="/refund">Refund</Link></div></div><div className="container copyright">© PopUp Game. Prototipe.</div></footer>;
}
