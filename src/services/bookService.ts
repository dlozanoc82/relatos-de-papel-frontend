import { BOOKS_MOCK } from "../mocks/books.mock";
import type { Book } from "../types/books";
import type { CatalogSection } from "../constants/catalog";

type FeaturedBookProperty = "isNewArrival" | "isBestSeller" | "isRecommended";

export const getBookById = (id: number): Book | undefined =>
  BOOKS_MOCK.find((book) => book.id === id);

export const getFeaturedBooks = (
  property: FeaturedBookProperty,
  limit = 4,
): Book[] => BOOKS_MOCK.filter((book) => book[property]).slice(0, limit);

export const getBooksBySection = (section: CatalogSection | null): Book[] => {
  switch (section) {
    case "new-arrivals":
      return BOOKS_MOCK.filter((book) => book.isNewArrival);

    case "best-sellers":
      return BOOKS_MOCK.filter((book) => book.isBestSeller);

    case "digital":
      return BOOKS_MOCK.filter((book) => book.format === "digital");

    default:
      return BOOKS_MOCK;
  }
};
