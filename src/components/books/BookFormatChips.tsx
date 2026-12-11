import { BookOpen, Tablet } from "lucide-react";
import type { BookFormat, BookEdition } from "../../types/books";
import { BOOK_FORMAT_LABELS, BOOK_EDITION_LABELS } from "../../constants/books";

interface BookFormatChipsProps {
  format: BookFormat;
  edition: BookEdition;
}

export const BookFormatChips = ({ format, edition }: BookFormatChipsProps) => {
  const FormatIcon = format === "physical" ? BookOpen : Tablet;

  return (
    <div className="book-format-chips">
      <span className="book-format-chip">
        <FormatIcon size={14} />
        {BOOK_FORMAT_LABELS[format]}
      </span>

      <span className="book-edition-chip">{BOOK_EDITION_LABELS[edition]}</span>
    </div>
  );
};
