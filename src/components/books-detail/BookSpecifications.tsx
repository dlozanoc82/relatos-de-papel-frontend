import { BOOK_FORMAT_LABELS, BOOK_EDITION_LABELS } from "../../constants/books";
import type { Book } from "../../types/books";

interface BookSpecificationsProps {
  book: Book;
}

interface SpecificationRowProps {
  label: string;
  value: string | number;
}

// Fila de características
const SpecificationRow = ({ label, value }: SpecificationRowProps) => (
  <div className="book-specification-row">
    <dt className="book-specification-label">{label}</dt>
    <dd className="book-specification-value">{value}</dd>
  </div>
);

// Ficha técnica del libro
export const BookSpecifications = ({ book }: BookSpecificationsProps) => {
  const specifications = [
    { label: "Autor", value: book.author },
    { label: "Editorial", value: book.publisher },
    { label: "ISBN", value: book.isbn ?? "No disponible" },
    { label: "Año de publicación", value: book.publicationYear },
    { label: "Idioma", value: book.language },
    { label: "Número de páginas", value: book.pages ?? "No disponible" },
    { label: "Formato", value: BOOK_FORMAT_LABELS[book.format] },
    { label: "Edición", value: BOOK_EDITION_LABELS[book.edition] },
    { label: "Géneros", value: book.genres.join(", ") },
  ];

  return (
    <section className="book-specifications">
      <h2 className="book-detail-section-title">Ficha técnica</h2>

      <dl className="book-specifications-list">
        {specifications.map(({ label, value }) => (
          <SpecificationRow key={label} label={label} value={value} />
        ))}
      </dl>
    </section>
  );
};
