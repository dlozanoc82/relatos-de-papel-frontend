import { BOOKS_MOCK } from "../mocks/books.mock";
import type { Book } from "../types/books";

type FeaturedBookProperty = "isNewArrival" | "isBestSeller" | "isRecommended";

export const getBookById = (id: number): Book | undefined =>
  BOOKS_MOCK.find((book) => book.id === id);

export const getFeaturedBooks = (
  property: FeaturedBookProperty,
  limit = 4,
): Book[] => BOOKS_MOCK.filter((book) => book[property]).slice(0, limit);
