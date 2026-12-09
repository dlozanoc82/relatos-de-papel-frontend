import { useState } from "react";
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { Container } from "../../ui/Container";
import { SectionHeading } from "../../ui/SectionHeading";
import { BookGrid } from "../../books/BookGrid";

import { BOOK_SHOWCASE_TABS } from "../../../constants/landing";
import { getFeaturedBooks } from "../../../services/bookService";
import { BookShowCaseTabs } from "./BookShowCaseTabs";

type ShowcaseTab = (typeof BOOK_SHOWCASE_TABS)[number]["id"];

// Enlace hacia el catálogo
const BookShowcaseFooter = () => (
  <div className="book-showcase-footer">
    <Link to="/books" className="book-showcase-link">
      Explorar catálogo
      <ArrowRight size={18} aria-hidden="true" />
    </Link>
  </div>
);

// Sección de libros destacados
export const BookShowcase = () => {
  const [activeTab, setActiveTab] = useState<ShowcaseTab>("new-arrivals");

  const selectedTab =
    BOOK_SHOWCASE_TABS.find((tab) => tab.id === activeTab) ??
    BOOK_SHOWCASE_TABS[0];

  const featuredBooks = getFeaturedBooks(selectedTab.property);

  return (
    <section className="book-showcase" aria-label="Libros destacados">
      <Container>
        <div className="book-showcase-content">
          <SectionHeading
            eyebrow="Encuentra tu próxima historia"
            title="Descubre tu próxima lectura"
            description="Historias que inspiran, emocionan y te acompañan."
          />
          <BookShowCaseTabs activeTab={activeTab} onTabChange={setActiveTab} />
          <BookGrid books={featuredBooks} />
          <BookShowcaseFooter />
        </div>
      </Container>
    </section>
  );
};
