import Link from "next/link";
import { getSessionUser } from "@/lib/auth";
import { login, logout } from "./actions";

const messages: Record<string, string> = {
  invalid: "Email atau password tidak sesuai.",
  limit: "Terlalu banyak percobaan. Coba lagi pada jendela 15 menit berikutnya.",
  access: "Halaman ini hanya dapat diakses admin yang sudah masuk.",
};

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const [user, { error }] = await Promise.all([getSessionUser(), searchParams]);
  return <section className="panel narrow">
    <h1>{user ? "Akun kamu" : "Masuk akun"}</h1>
    {error && Object.hasOwn(messages, error) && <p className="result failure" role="alert">{messages[error]}</p>}
    {user ? <>
      <p>{user.email}</p>
      {user.role === "ADMIN" && <Link href="/admin" className="button full">Buka dashboard admin</Link>}
      <form action={logout}><button className="button full">Keluar</button></form>
    </> : <>
      <p>Gunakan akun yang telah dibuat oleh pengelola toko.</p>
      <form action={login}>
        <label>Email<input name="email" type="email" autoComplete="username" required maxLength={254} /></label>
        <label>Password<input name="password" type="password" autoComplete="current-password" required maxLength={128} /></label>
        <button className="button full">Masuk</button>
      </form>
    </>}
    <Link className="back-link" href="/">Kembali ke beranda</Link>
  </section>;
}