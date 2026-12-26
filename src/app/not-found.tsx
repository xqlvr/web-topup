import Link from "next/link";
export default function NotFound() {
  return <section className="panel empty"><h1>Halaman tidak ditemukan</h1><p>Game atau halaman yang kamu cari tidak tersedia.</p><Link href="/" className="button">Kembali ke beranda</Link></section>;
}
