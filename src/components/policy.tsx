import Link from "next/link";
export function Policy({ title, children }: { title: string; children: React.ReactNode }) {
  return <article className="panel policy"><Link className="back-link" href="/">← Beranda</Link><h1>{title}</h1><p className="notice">Draf informasi untuk pratinjau, belum merupakan kebijakan layanan aktif.</p>{children}</article>;
}
