import type { Category, Game, Product } from "@prisma/client";
import { saveCategory, saveGame, saveProduct } from "@/app/admin/actions";

const kinds = [
  ["CURRENCY", "Mata uang"], ["MEMBERSHIP", "Membership / pass"],
  ["SPECIAL", "Paket khusus"], ["VOUCHER", "Voucher"],
] as const;
function ActiveField({ active = true }: { active?: boolean }) {
  return <label className="admin-check"><input type="checkbox" name="active" defaultChecked={active} /> Aktif</label>;
}
export function CategoryForm({ category }: { category?: Category }) {
  return <form action={saveCategory} className="admin-form">
    <input type="hidden" name="id" value={category?.id ?? ""} />
    <label>Nama kategori<input name="name" defaultValue={category?.name} required maxLength={80} /></label>
    <ActiveField active={category?.active} />
    <button className="button small" type="submit">{category ? "Simpan kategori" : "Tambah kategori"}</button>
  </form>;
}
export function GameForm({ game, categories }: { game?: Game; categories: Category[] }) {
  return <form action={saveGame} className="admin-form">
    <input type="hidden" name="id" value={game?.id ?? ""} />
    <div className="fields">
      <label>Nama game<input name="name" defaultValue={game?.name} required maxLength={80} /></label>
      <label>Slug<input name="slug" defaultValue={game?.slug} required pattern="[a-z0-9]+(-[a-z0-9]+)*" maxLength={80} /></label>
      <label>Inisial<input name="initials" defaultValue={game?.initials} required maxLength={4} /></label>
      <label>Warna kartu<input name="color" type="color" defaultValue={game?.color ?? "#C8B8FF"} /></label>
      <label>Kategori<select name="categoryId" defaultValue={game?.categoryId} required>{categories.map(category => <option key={category.id} value={category.id}>{category.name}</option>)}</select></label>
      <label>Satuan produk<input name="unit" defaultValue={game?.unit} required maxLength={80} /></label>
      <label>Label ID akun<input name="userIdLabel" defaultValue={game?.userIdLabel ?? "User ID"} required maxLength={80} /></label>
      <label>Label server (opsional)<input name="serverLabel" defaultValue={game?.serverLabel ?? ""} maxLength={80} /></label>
    </div>
    <label className="admin-check"><input type="checkbox" name="popular" defaultChecked={game?.popular} /> Populer</label>
    <ActiveField active={game?.active} />
    <button className="button small" type="submit" disabled={!categories.length}>{game ? "Simpan game" : "Tambah game"}</button>
  </form>;
}
export function ProductForm({ product, games }: { product?: Product; games: Game[] }) {
  return <form action={saveProduct} className="admin-form">
    <input type="hidden" name="id" value={product?.id ?? ""} />
    <div className="fields">
      <label>Game<select name="gameId" defaultValue={product?.gameId} required>{games.map(game => <option key={game.id} value={game.id}>{game.name}</option>)}</select></label>
      <label>Nama produk<input name="name" defaultValue={product?.name} required maxLength={80} /></label>
      <label>Kelompok<select name="kind" defaultValue={product?.kind ?? "CURRENCY"}>{kinds.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
      <label>Harga demo (Rp)<input name="price" type="number" min={1} max={100000000} step={1} defaultValue={product?.price} required /></label>
    </div>
    <ActiveField active={product?.active} />
    <button className="button small" type="submit" disabled={!games.length}>{product ? "Simpan produk" : "Tambah produk"}</button>
  </form>;
}