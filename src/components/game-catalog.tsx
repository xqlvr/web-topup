"use client";

import { useState } from "react";
import Link from "next/link";
import type { CatalogGame } from "@/lib/demo";


export function GameCatalog({ games, categories }: { games: CatalogGame[]; categories: string[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string | null>(null);
  const filtered = games.filter(game => (category === null || game.category === category) && game.name.toLowerCase().includes(query.trim().toLowerCase()));
  return (
    <section id="game" className="section">
      <div className="section-heading"><div><h2>Pilih game kamu</h2><p>Jelajahi katalog dan paket contoh.</p></div><label className="search"><span aria-hidden="true">⌕</span><input type="search" aria-label="Cari game" placeholder="Cari game..." value={query} onChange={event => setQuery(event.target.value)} /></label></div>
      <div className="tabs" aria-label="Kategori game">{[null, ...categories].map(item => <button key={item ?? "__all"} className={category === item ? "active" : ""} aria-pressed={category === item} onClick={() => setCategory(item)}>{item ?? "Semua"}</button>)}</div>
      {filtered.length === 0 ? <div className="panel empty"><h3>Game tidak ditemukan</h3><p>Coba kata kunci atau kategori lain.</p><button className="button" onClick={() => { setQuery(""); setCategory(null); }}>Reset pencarian</button></div> : <div className="game-grid">{filtered.map(game => <Link className="game-card" key={game.slug} href={"/games/" + game.slug}><div className="game-art" style={{ backgroundColor: game.color }}><span className="art-orbit" /><strong>{game.initials}</strong>{game.popular && <span className="popular">Populer</span>}<span className="art-star" aria-hidden="true">✦</span></div><div className="game-caption"><h3>{game.name}</h3><span>{game.category} <span aria-hidden="true">↗</span></span></div></Link>)}</div>}
    </section>
  );
}
