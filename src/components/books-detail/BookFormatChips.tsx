import { BookOpen, Tablet, Book as BookIcon } from "lucide-react";
import { BOOK_FORMAT_LABELS, BOOK_EDITION_LABELS } from "../../constants/books";
import type { Book } from "../../types/books";

interface BookFormatChipsProps {
  format: Book["format"];
  edition: Book["edition"];
}

// Chips de formato y edición
export const BookFormatChips = ({ format, edition }: BookFormatChipsProps) => {
  const FormatIcon = format === "physical" ? BookOpen : Tablet;

  return (
    <div className="book-detail-chips">
      <span className="book-detail-chip" data-format={format}>
        <FormatIcon size={16} aria-hidden="true" />
        Libro {BOOK_FORMAT_LABELS[format].toLowerCase()}
      </span>

      <span className="book-detail-chip book-detail-chip-edition">
        <BookIcon size={16} aria-hidden="true" />
        {BOOK_EDITION_LABELS[edition]}
      </span>
    </div>
  );
};
