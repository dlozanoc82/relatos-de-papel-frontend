import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { BookFormatChips } from "./BookFormatChips";
import { formatCurrency } from "../../utils/currency";
import type { Book } from "../../types/books";

interface BookCardProps {
  book: Book;
}

export const BookCard = ({ book }: BookCardProps) => {
  const bookPath = `/books/${book.id}`;

  return (
    <article className="book-card">
      <Link to={bookPath} className="book-card-cover">
        <img src={book.cover} alt={book.title} loading="lazy" />
      </Link>

      <div className="book-card-content">
        <div className="book-card-info">
          <BookFormatChips format={book.format} edition={book.edition} />

          <div className="book-card-heading">
            <Link to={bookPath}>
              <h3 className="book-card-title">{book.title}</h3>
            </Link>

            <p className="book-card-author">{book.author}</p>
          </div>
        </div>

        <div className="book-card-footer">
          <span className="book-card-price">{formatCurrency(book.price)}</span>

          <Link to={bookPath} className="book-card-button">
            Ver detalle
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
};
