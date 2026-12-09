import { useState } from "react";
import type { ComponentProps } from "react";
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { Container } from "../../ui/Container";
import { SectionHeading } from "../../ui/SectionHeading";
import { BookGrid } from "../../books/BookGrid";
import { BookShowCaseTabs } from "./BookShowcaseTabs";
import { BOOK_SHOWCASE_TABS } from "../../../constants/landing";
import { BOOKS_MOCK } from "../../../mocks/books.mock";

type ShowcaseTab = (typeof BOOK_SHOWCASE_TABS)[number]["id"];
type ShowcaseBooks = ComponentProps<typeof BookGrid>["books"];

export function BookShowcase() {
  const [activeTab, setActiveTab] = useState<ShowcaseTab>("new-arrivals");

  const featuredBooks = BOOKS_MOCK.filter(
    (book) => book.showcase === activeTab,
  ).slice(0, 4) as ShowcaseBooks;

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

          <div className="book-showcase-footer">
            <Link to="/books" className="book-showcase-link">
              Explorar catálogo
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
