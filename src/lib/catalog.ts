import "server-only";
import { db } from "@/lib/db";
import { z } from "zod";

export async function getCatalog() {
  const [games, categories] = await Promise.all([
    db.game.findMany({
      where: { active: true, category: { active: true }, products: { some: { active: true } } },
      include: { category: true },
      orderBy: [{ popular: "desc" }, { name: "asc" }],
    }),
    db.category.findMany({ where: { active: true }, orderBy: { name: "asc" } }),
  ]);
  return {
    games: games.map(game => ({
      slug: game.slug, name: game.name, initials: game.initials, color: game.color,
      popular: game.popular, category: game.category.name,
    })),
    categories: categories.map(category => category.name),
  };
}

export async function getGame(slug: string) {
  if (!z.string().max(80).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).safeParse(slug).success) return null;
  return db.game.findFirst({
    where: { slug, active: true, category: { active: true }, products: { some: { active: true } } },
    include: {
      category: true,
      products: {
        where: { active: true },
        select: { id: true, name: true, price: true, kind: true },
        orderBy: [{ kind: "asc" }, { price: "asc" }],
      },
    },
  });
}