"use client";
export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <section className="panel empty" role="alert"><h2>Halaman gagal dimuat</h2><p>Silakan coba kembali.</p><button className="button" onClick={reset}>Coba lagi</button></section>;
}
