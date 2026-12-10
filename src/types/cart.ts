import type { Book } from "./books";

export interface CartItem {
  bookId: number;
  quantity: number;
}

export interface CartItemDetail {
  book: Book;
  quantity: number;
  total: number;
}
