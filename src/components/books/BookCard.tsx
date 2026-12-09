import { Link } from "react-router";
import { BookOpen, Tablet } from "lucide-react";
import { BOOK_FORMAT_LABELS, BOOK_EDITION_LABELS } from "../../constants/books";
import { formatCurrency } from "../../utils/currency";

interface BookCardProps {
  book: {
    id: number;
    title: string;
    author: string;
    price: number;
    cover: string;
    format: keyof typeof BOOK_FORMAT_LABELS;
    edition: keyof typeof BOOK_EDITION_LABELS;
  };
}

export function BookCard({ book }: BookCardProps) {
  const { id, title, author, price, cover, format, edition } = book;

  const FormatIcon = format === "physical" ? BookOpen : Tablet;

  return (
    <article className="book-card">
      <Link
        to={`/books/${id}`}
        className="book-card-cover"
        aria-label={`Ver detalle de ${title}`}
      >
        <img
          src={cover}
          alt={`Portada de ${title}`}
          className="book-card-image"
          loading="lazy"
        />
      </Link>

      <div className="book-card-content">
        <div className="book-card-format">
          <FormatIcon size={14} aria-hidden="true" />
          <span>{BOOK_FORMAT_LABELS[format]}</span>
        </div>

        <h3 className="book-card-title" title={title}>
          {title}
        </h3>

        <p className="book-card-author" title={author}>
          {author}
        </p>

        <p className="book-card-edition">{BOOK_EDITION_LABELS[edition]}</p>

        <div className="book-card-footer">
          <p className="book-card-price">{formatCurrency(price)}</p>

          <Link
            to={`/books/${id}`}
            className="book-card-button"
            aria-label={`Ver detalle de ${title}`}
          >
            Ver detalle
          </Link>
        </div>
      </div>
    </article>
  );
}
