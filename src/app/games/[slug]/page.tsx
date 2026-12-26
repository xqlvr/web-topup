import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { games } from "@/lib/demo";
import { GamePreview } from "@/components/game-preview";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return games.map(game => ({ slug: game.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: games.find(game => game.slug === slug)?.name ?? "Game tidak ditemukan" };
}
export default async function GamePage({ params }: Props) {
  const { slug } = await params;
  const game = games.find(item => item.slug === slug);
  if (!game) notFound();
  return <><Link href="/#game" className="back-link">← Kembali ke katalog</Link><section className="panel game-banner" style={{ backgroundColor: game.color }}><div className="banner-initials">{game.initials}</div><div><span className="tag">{game.category} · DEMO</span><h1>{game.name}</h1><p>Pratinjau halaman top up {game.unit}.</p></div></section><GamePreview game={game} /></>;
}
