import { Link } from "react-router";
import { ArrowLeft, BookX } from "lucide-react";
import { Container } from "../components/ui/Container";

export const NotFoundPage = () => (
  <section className="book-detail-page">
    <Container>
      <div className="book-not-found">
        <div className="book-not-found-icon">
          <BookX size={40} aria-hidden="true" />
        </div>

        <h1 className="book-not-found-title">Página no encontrada</h1>

        <p className="book-not-found-description">
          Esta página no existe o ha cambiado de lugar. Puedes volver al
          catálogo y seguir explorando nuestros libros.
        </p>

        <Link to="/books" className="book-not-found-link">
          <ArrowLeft size={18} aria-hidden="true" />
          Ir al catálogo
        </Link>
      </div>
    </Container>
  </section>
);
