import type { Book } from "../../types/books";
import { BookFormatChips } from "./BookFormatChips";

interface BookOverviewProps {
  book: Book;
}

// Información principal del libro
export const BookOverview = ({ book }: BookOverviewProps) => (
  <div className="book-detail-overview">
    <div className="book-detail-heading">
      <h1 className="book-detail-title">{book.title}</h1>
      <p className="book-detail-author">{book.author}</p>
    </div>

    <BookFormatChips format={book.format} edition={book.edition} />

    <section className="book-detail-synopsis">
      <h2 className="book-detail-section-title">Sinopsis</h2>

      <p className="book-detail-description">{book.description}</p>
    </section>
  </div>
);
