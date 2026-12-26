export type Game = {
  slug: string;
  name: string;
  initials: string;
  category: "Mobile" | "PC" | "Voucher";
  color: string;
  popular?: boolean;
  server?: boolean;
  unit: string;
};

// Data fixture khusus pratinjau tahap 1; bukan pricelist supplier.
export const games: Game[] = [
  { slug: "mobile-legends", name: "Mobile Legends", initials: "ML", category: "Mobile", color: "#C8B8FF", popular: true, server: true, unit: "Diamond" },
  { slug: "free-fire", name: "Free Fire", initials: "FF", category: "Mobile", color: "#FFD879", popular: true, unit: "Diamond" },
  { slug: "genshin-impact", name: "Genshin Impact", initials: "GI", category: "Mobile", color: "#BCEBDF", server: true, unit: "Genesis Crystal" },
  { slug: "honkai-star-rail", name: "Honkai: Star Rail", initials: "HS", category: "PC", color: "#D3CEFF", server: true, unit: "Shard" },
  { slug: "pubg-mobile", name: "PUBG Mobile", initials: "PG", category: "Mobile", color: "#FFBFA5", unit: "UC" },
  { slug: "honor-of-kings", name: "Honor of Kings", initials: "HK", category: "Mobile", color: "#F5C2DD", unit: "Token" },
  { slug: "valorant", name: "Valorant", initials: "V", category: "PC", color: "#FFB9C4", unit: "VP" },
  { slug: "roblox", name: "Roblox", initials: "R", category: "Voucher", color: "#ACE2FF", unit: "Voucher" },
];

export const demoProducts = [
  { amount: 50, price: 10000 },
  { amount: 100, price: 20000 },
  { amount: 250, price: 50000 },
  { amount: 500, price: 100000 },
];

export const rupiah = (amount: number) => new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(amount);
