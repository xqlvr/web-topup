import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { CategoryForm, GameForm, ProductForm } from "@/components/admin-forms";
import { rupiah } from "@/lib/demo";
import { logout } from "@/app/login/actions";

export const dynamic = "force-dynamic";
const messages = {
  saved: "Perubahan tersimpan.",
  invalid: "Data tidak valid. Periksa kembali kolom yang diisi.",
  failed: "Data gagal disimpan. Periksa nama yang duplikat atau referensi yang tidak tersedia.",
};

export default async function AdminPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const user = await requireAdmin();
  const [categories, games, products, params] = await Promise.all([
    db.category.findMany({ orderBy: { name: "asc" } }),
    db.game.findMany({ orderBy: { name: "asc" } }),
    db.product.findMany({ include: { game: { select: { name: true } } }, orderBy: [{ game: { name: "asc" } }, { price: "asc" }] }),
    searchParams,
  ]);
  const status = params.status;
  return <>
    <section className="panel admin-heading">
      <span className="tag">ADMIN</span><h1>Dashboard admin</h1>
      <p>Masuk sebagai {user.email}. Kelola data katalog contoh; pembayaran dan pesanan belum aktif.</p>
      <form action={logout}><button className="button small">Keluar</button></form>
    </section>
    {status && Object.hasOwn(messages, status) && <div role="status" className={"result " + (status === "saved" ? "success" : "failure")}>{messages[status as keyof typeof messages]}</div>}
    <div className="steps admin-stats">
      {[{ label: "Kategori", value: categories.length }, { label: "Game aktif", value: games.filter(game => game.active).length }, { label: "Produk aktif", value: products.filter(product => product.active).length }].map(stat =>
        <article className="panel step" key={stat.label}><p>{stat.label}</p><h2>{stat.value}</h2></article>)}
    </div>
    <section className="section"><h2>Kategori</h2>
      <details className="panel admin-item"><summary>Tambah kategori</summary><CategoryForm /></details>
      {!categories.length && <p>Belum ada kategori.</p>}
      {categories.map(category => <details className="panel admin-item" key={category.id}><summary>{category.name} — {category.active ? "Aktif" : "Nonaktif"}</summary><CategoryForm category={category} /></details>)}
    </section>
    <section className="section"><h2>Game</h2>
      <details className="panel admin-item"><summary>Tambah game</summary><GameForm categories={categories} /></details>
      {!games.length && <p>Belum ada game.</p>}
      {games.map(game => <details className="panel admin-item" key={game.id}><summary>{game.name} — {game.active ? "Aktif" : "Nonaktif"}</summary><GameForm game={game} categories={categories} /></details>)}
    </section>
    <section className="section"><h2>Produk</h2>
      <details className="panel admin-item"><summary>Tambah produk</summary><ProductForm games={games} /></details>
      {!products.length && <p>Belum ada produk.</p>}
      {products.map(product => <details className="panel admin-item" key={product.id}><summary>{product.game.name} · {product.name} · {rupiah(product.price)} — {product.active ? "Aktif" : "Nonaktif"}</summary><ProductForm product={product} games={games} /></details>)}
    </section>
    <section className="section"><h2>Belum aktif pada Tahap 2</h2><p>Pesanan, margin, banner, voucher diskon, integrasi supplier, pembayaran, dan laporan dikerjakan pada tahap lanjutan.</p></section>
  </>;
}