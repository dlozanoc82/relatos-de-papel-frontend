import type { Book } from "../../types/books";

interface BookCoverProps {
  cover: Book["cover"];
  title: Book["title"];
}

// Portada del libro
export const BookCover = ({ cover, title }: BookCoverProps) => (
  <div className="book-detail-cover">
    <img
      src={cover}
      alt={`Portada ilustrativa de ${title}`}
      className="book-detail-image"
      width={400}
      height={600}
    />
  </div>
);
