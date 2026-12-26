import Image from "next/image";
import Link from "next/link";
import { GameCatalog } from "@/components/game-catalog";
import { getCatalog } from "@/lib/catalog";
export const dynamic = "force-dynamic";

const steps = [{ title: "Pilih game", description: "Cari game yang kamu inginkan." }, { title: "Isi data akun", description: "Cukup ID game, tanpa password." }, { title: "Pilih paket", description: "Lihat nominal dan metode pembayaran." }];
const faqs = [{ question: "Apakah pembayaran sudah aktif?", answer: "Belum. Website ini masih pratinjau, tidak menerima uang atau membuat pesanan." }, { question: "Apakah perlu password game?", answer: "Tidak. Jangan pernah memberikan password akun game." }, { question: "Bagaimana cara cek transaksi?", answer: "Halaman cek transaksi menyediakan contoh tampilan status invoice." }];

export default async function Home() {
  const { games, categories } = await getCatalog();
  return <>
    <section className="hero-wrap">
      <div className="hero panel"><div className="hero-copy"><span className="tag">KATALOG GAME</span><h1>Top up.<br />Level <span>up!</span></h1><p>Temukan paket game favoritmu, semuanya dalam satu katalog.</p><Link href="#game" className="button yellow">Jelajahi game <span aria-hidden="true">↗</span></Link></div><Image src="/mascot.svg" width={340} height={260} alt="Maskot orisinal berbentuk karakter kuning berkacamata game" className="mascot" priority /></div>
      <aside className="hero-aside"><div className="panel info-card green"><span className="mini-icon" aria-hidden="true">✓</span><h3>Tanpa password</h3><p>Jangan bagikan sandi akun game.</p></div><div className="panel info-card pink"><span className="mini-icon" aria-hidden="true">◎</span><h3>Cek status</h3><p>Lihat contoh tampilan invoice.</p><Link href="/cek-transaksi">Cek transaksi ↗</Link></div></aside>
    </section>
    <GameCatalog games={games} categories={categories} />
    <section className="section"><div className="section-heading"><div><h2>Cara top up</h2><p>Gambaran alur pemesanan.</p></div></div><div className="steps">{steps.map((step, index) => <article className="panel step" key={step.title}><span className="step-number">{index + 1}</span><h3>{step.title}</h3><p>{step.description}</p></article>)}</div></section>
    <section className="section lower-grid" id="faq"><div><h2>Pertanyaan umum</h2><div className="faq-list">{faqs.map(faq => <details className="panel" key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}</div></div><div className="panel payments"><h2>Pembayaran</h2><p>Contoh metode yang direncanakan.</p><div className="payment-chips"><span>QRIS</span><span>Virtual Account</span><span>E-wallet</span></div><small>Belum aktif pada tahap ini.</small></div></section>
  </>;
}
