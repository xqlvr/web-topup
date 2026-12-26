"use client";

import { useState } from "react";
import { rupiah, type Game } from "@/lib/demo";

const productKinds = [["CURRENCY", "Mata uang"], ["MEMBERSHIP", "Membership / pass"], ["SPECIAL", "Paket khusus"], ["VOUCHER", "Voucher"]] as const;

export function GamePreview({ game }: { game: Game }) {
  const [product, setProduct] = useState<string | null>(null);
  const [payment, setPayment] = useState("QRIS");
  const [modal, setModal] = useState(false);
  const selected = game.products.find(item => item.id === product) ?? null;

  return <div className="order-layout">
    <div className="order-sections">
      <section className="panel order-panel"><h2><span>1</span> Data akun game</h2><p>Contoh kolom yang diperlukan. Jangan masukkan data asli dalam demo.</p><div className="fields"><label>{game.userIdLabel}<input disabled placeholder="Contoh: 12345678" /></label>{game.serverLabel && <label>{game.serverLabel}<input disabled placeholder="Contoh: 1234" /></label>}</div></section>
      <section className="panel order-panel"><h2><span>2</span> Pilih nominal</h2><p>Harga ilustrasi, bukan penawaran asli.</p>{productKinds.map(([kind, label]) => { const items = game.products.filter(item => item.kind === kind); return items.length ? <div className="product-group" key={kind}><h3>{label}</h3><div className="option-grid">{items.map(item => <button className={product === item.id ? "option chosen" : "option"} type="button" key={item.id} aria-pressed={product === item.id} onClick={() => setProduct(item.id)}><strong>{item.name}</strong><span>{rupiah(item.price)}</span></button>)}</div></div> : null; })}</section>
      <section className="panel order-panel"><h2><span>3</span> Metode pembayaran</h2><p>Simulasi pemilihan, tanpa transaksi.</p><div className="option-grid">{["QRIS", "Virtual Account", "E-wallet"].map(item => <button className={payment === item ? "option chosen" : "option"} type="button" key={item} aria-pressed={payment === item} onClick={() => setPayment(item)}><strong>{item}</strong><span>Contoh</span></button>)}</div></section>
      <section className="panel order-panel"><h2><span>4</span> Kontak WhatsApp</h2><label>Nomor WhatsApp<input disabled placeholder="Contoh: 08xxxxxxxxxx" /></label><p>Tidak ada nomor yang dikumpulkan pada demo.</p></section>
    </div>
    <aside className="panel order-summary"><h2>Ringkasan</h2><p>{game.name}</p><dl><div><dt>Paket</dt><dd>{selected ? selected.name : "Belum dipilih"}</dd></div><div><dt>Metode</dt><dd>{payment}</dd></div><div className="total"><dt>Total contoh</dt><dd>{selected ? rupiah(selected.price) : "—"}</dd></div></dl><button className="button full" disabled={!selected} onClick={() => setModal(true)}>Lihat ringkasan</button><small>Pratinjau saja. Tidak membuat pesanan.</small></aside>
    {modal && selected && <div className="modal-backdrop" onClick={() => setModal(false)}><section role="dialog" aria-modal="true" aria-labelledby="confirmation-title" className="panel modal" onClick={event => event.stopPropagation()}><h2 id="confirmation-title">Ringkasan contoh</h2><p>{game.name} · {selected.name}</p><p><strong>{rupiah(selected.price)}</strong> melalui {payment}</p><p>Ini hanya simulasi tampilan, tidak ada pesanan atau pembayaran.</p><button autoFocus className="button full" onClick={() => setModal(false)} onKeyDown={event => { if (event.key === "Escape") setModal(false); }}>Tutup</button></section></div>}
  </div>;
}
