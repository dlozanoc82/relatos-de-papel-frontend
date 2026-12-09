import { useState } from "react";
import type { ComponentProps } from "react";
import { useSearchParams } from "react-router";
import { X } from "lucide-react";
import { Container } from "../components/ui/Container";
import { BookGrid } from "../components/books/BookGrid";
import { CatalogToolbar } from "../components/catalog/CatalogToolbar";
import { CatalogEmptyState } from "../components/catalog/CatalogEmptyState";
import { BOOKS_MOCK } from "../mocks/books.mock";
import { filterBooksByTitle } from "../utils/bookSearch";
import { sortBooks } from "../utils/bookSort";
import type { CatalogSortOption } from "../constants/catalog";
import { Breadcrumb } from "../components/ui/BreadCrumb";

type CatalogBooks = ComponentProps<typeof BookGrid>["books"];

export default function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [sortOption, setSortOption] = useState<CatalogSortOption>("default");

  const query = (searchParams.get("q") ?? "").trim();

  const filteredBooks = filterBooksByTitle(BOOKS_MOCK, query);

  const books = sortBooks(filteredBooks, sortOption) as CatalogBooks;

  const breadcrumbItems = [
    { label: "Inicio", path: "/" },
    { label: "Catálogo", path: "/books" },
    ...(query ? [{ label: "Resultados de búsqueda" }] : []),
  ];

  function handleClearSearch() {
    setSearchParams({});
  }

  return (
    <section className="catalog-page">
      <Container>
        <div className="catalog-content">
          <Breadcrumb items={breadcrumbItems} />

          {query ? (
            <div className="catalog-search-heading">
              <h1 className="catalog-search-title">
                Resultados para "{query}"
              </h1>

              <button
                type="button"
                className="catalog-clear-search"
                onClick={handleClearSearch}
              >
                Limpiar búsqueda
                <X size={16} aria-hidden="true" />
              </button>
            </div>
          ) : (
            <h1 className="sr-only">Catálogo de libros</h1>
          )}

          <CatalogToolbar
            totalResults={books.length}
            sortOption={sortOption}
            onSortChange={setSortOption}
          />

          {books.length > 0 ? (
            <BookGrid books={books} />
          ) : (
            <CatalogEmptyState onClearSearch={handleClearSearch} />
          )}
        </div>
      </Container>
    </section>
  );
}
