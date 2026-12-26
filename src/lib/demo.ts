export type CatalogGame = {
  slug: string;
  name: string;
  initials: string;
  category: string;
  color: string;
  popular: boolean;
};

export type PreviewProduct = {
  id: string;
  name: string;
  price: number;
  kind: "CURRENCY" | "MEMBERSHIP" | "SPECIAL" | "VOUCHER";
};

export type Game = CatalogGame & {
  unit: string;
  userIdLabel: string;
  serverLabel: string | null;
  products: PreviewProduct[];
};

export const rupiah = (amount: number) => new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(amount);