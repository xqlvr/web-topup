"use client";
import { useState } from "react";

export default function TransactionPage() {
  const [invoice, setInvoice] = useState("");
  const [result, setResult] = useState<"found" | "missing" | null>(null);
  return <section className="panel narrow"><h1>Cek transaksi</h1><p>Coba invoice demo <strong>POP-DEMO-001</strong>.</p><form onSubmit={event => { event.preventDefault(); setResult(invoice.trim().toUpperCase() === "POP-DEMO-001" ? "found" : "missing"); }}><label>Nomor invoice<input required value={invoice} maxLength={40} onChange={event => { setInvoice(event.target.value); setResult(null); }} placeholder="POP-DEMO-001" /></label><button className="button full">Cek status</button></form>{result === "found" && <div className="result success" role="status"><strong>Contoh: menunggu bayar</strong><p>Invoice POP-DEMO-001 · ID ****5678 · WA ****1234</p><small>Tidak terhubung dengan transaksi nyata.</small></div>}{result === "missing" && <div className="result failure" role="status">Invoice demo tidak ditemukan. Gunakan kode contoh di atas.</div>}</section>;
}
