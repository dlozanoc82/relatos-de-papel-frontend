import { Container } from "../ui/Container";
import { Link } from "react-router";
import { ArrowLeft, BookOpen } from "lucide-react";

export const BookNotFound = () => (
  <section className="book-detail-page">
    <Container>
      <div className="book-not-found">
        <div className="book-not-found-icon">
          <BookOpen size={40} aria-hidden="true" />
        </div>

        <h1 className="book-not-found-title">Libro no encontrado</h1>

        <p className="book-not-found-description">
          El libro que estás buscando no está disponible en nuestro catálogo.
        </p>

        <Link to="/books" className="book-not-found-link">
          <ArrowLeft size={18} aria-hidden="true" />
          Volver al catálogo
        </Link>
      </div>
    </Container>
  </section>
);
