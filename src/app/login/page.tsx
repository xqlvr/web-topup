import Link from "next/link";
export default function LoginPage() {
  return <section className="panel narrow"><span className="tag">PRATINJAU</span><h1>Masuk akun</h1><p>Login belum aktif. Autentikasi dikerjakan pada Tahap 2.</p><label>Email<input type="email" disabled placeholder="nama@contoh.com" /></label><label>Password<input type="password" disabled placeholder="••••••••" /></label><button className="button full" disabled>Masuk</button><Link className="back-link" href="/">Kembali ke beranda</Link><Link className="back-link" href="/admin">Lihat contoh tampilan admin</Link></section>;
}
