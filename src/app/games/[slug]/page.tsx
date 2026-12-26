import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getGame } from "@/lib/catalog";
export const dynamic = "force-dynamic";
import { GamePreview } from "@/components/game-preview";
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: (await getGame(slug))?.name ?? "Game tidak ditemukan" };
}
export default async function GamePage({ params }: Props) {
  const { slug } = await params;
  const game = await getGame(slug);
  if (!game) notFound();
  return <><Link href="/#game" className="back-link">← Kembali ke katalog</Link><section className="panel game-banner" style={{ backgroundColor: game.color }}><div className="banner-initials">{game.initials}</div><div><span className="tag">{game.category.name} · DEMO</span><h1>{game.name}</h1><p>Pratinjau halaman top up {game.unit}.</p></div></section><GamePreview game={{ slug: game.slug, name: game.name, initials: game.initials, category: game.category.name, color: game.color, popular: game.popular, unit: game.unit, userIdLabel: game.userIdLabel, serverLabel: game.serverLabel, products: game.products }} /></>;
}
