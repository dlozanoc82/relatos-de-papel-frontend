import type { CatalogSortOption } from "../constants/catalog";

export function sortBooks<T extends { title: string; price: number }>(
  books: T[],
  sortOption: CatalogSortOption,
): T[] {
  switch (sortOption) {
    case "price-asc":
      return [...books].sort((a, b) => a.price - b.price);

    case "price-desc":
      return [...books].sort((a, b) => b.price - a.price);

    case "title-asc":
      return [...books].sort((a, b) => a.title.localeCompare(b.title, "es"));

    case "title-desc":
      return [...books].sort((a, b) => b.title.localeCompare(a.title, "es"));

    default:
      return books;
  }
}
