import data from "./products.json";

export type Category = "stickers" | "drinkware" | "apparel" | "desk";

export type Variant = { id: string; name: string };

export type Product = {
  id: string;
  slug: string;
  name: string;
  description: string;
  category: Category;
  priceCents: number;
  image: string;
  variants?: Variant[];
};

export const products = data as Product[];

const TOKENS_PER_CENT = 1000;

export function formatDollars(cents: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(cents / 100);
}

export function formatTokens(cents: number) {
  const tokens = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(
    cents * TOKENS_PER_CENT,
  );
  return `≈ ${tokens} tokens`;
}
