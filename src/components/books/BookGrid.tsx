import type { ComponentProps } from "react";
import { BookCard } from "./BookCard";

interface BookGridProps {
  books: ComponentProps<typeof BookCard>["book"][];
}

export function BookGrid({ books }: BookGridProps) {
  return (
    <div className="book-grid">
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
}
