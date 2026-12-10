import { useParams } from "react-router";
import { Container } from "../components/ui/Container";
import { Breadcrumb } from "../components/ui/BreadCrumb";
import { getBookById } from "../services/bookService";
import type { Book } from "../types/books";
import { BookOverview } from "../components/books-detail/BookOverview";
import { BookPurchase } from "../components/books-detail/BookPurchase";
import { BookSpecifications } from "../components/books-detail/BookSpecifications";
import { BookNotFound } from "../components/books-detail/BookNotFound";
import { useCart } from "../hooks/useCart";

interface BookCoverProps {
  cover: Book["cover"];
  title: Book["title"];
}

// Portada del libro
const BookCover = ({ cover, title }: BookCoverProps) => (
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

// Página de detalle
export const BookDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const { addToCart } = useCart();

  const bookId = Number(id);

  const book =
    Number.isInteger(bookId) && bookId > 0 ? getBookById(bookId) : undefined;

  if (!book) {
    return <BookNotFound />;
  }

  const breadcrumbItems = [
    { label: "Inicio", path: "/" },
    { label: "Catálogo", path: "/books" },
    { label: book.title },
  ];

  const handleAddToCart = () => {
    addToCart(book.id);
  };

  return (
    <section className="book-detail-page">
      <Container>
        <div className="book-detail-content">
          <Breadcrumb items={breadcrumbItems} />

          <div className="book-detail-grid">
            <BookCover cover={book.cover} title={book.title} />
            <BookOverview book={book} />
            <BookPurchase price={book.price} onAddToCart={handleAddToCart} />
          </div>

          <BookSpecifications book={book} />
        </div>
      </Container>
    </section>
  );
};
