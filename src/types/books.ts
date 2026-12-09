export type BookFormat = "physical" | "digital";

export type BookEdition = "hardcover" | "paperback" | "pocket" | "epub" | "pdf";

export interface Book {
  id: number;
  title: string;
  author: string;
  description: string;
  genres: string[];
  language: string;
  isbn: string | null;
  publisher: string;
  publicationYear: number;
  pages: number | null;
  format: BookFormat;
  edition: BookEdition;
  price: number;
  cover: string;
  isNewArrival: boolean;
  isBestSeller: boolean;
  isRecommended: boolean;
  createdAt: string;
  updatedAt: string;
}
