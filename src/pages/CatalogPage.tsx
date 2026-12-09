import { useState } from "react";
import type { ComponentProps } from "react";
import { useSearchParams } from "react-router";
import { Container } from "../components/ui/Container";
import { Breadcrumb } from "../components/ui/BreadCrumb";
import { BookGrid } from "../components/books/BookGrid";
import { CatalogToolbar } from "../components/catalog/CatalogToolbar";
import { BOOKS_MOCK } from "../mocks/books.mock";
import { filterBooksByTitle } from "../utils/bookSearch";
import { sortBooks } from "../utils/bookSort";
import type { CatalogSortOption } from "../constants/catalog";
import { CatalogResults } from "../components/catalog/CatalogResults";
import { CatalogSearchHeading } from "../components/catalog/CatalogSearchHeading";

type CatalogBooks = ComponentProps<typeof BookGrid>["books"];

export const CatalogPage = () => {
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

  const handleClearSearch = () => {
    setSearchParams({});
  };

  return (
    <section className="catalog-page">
      <Container>
        <div className="catalog-content">
          <Breadcrumb items={breadcrumbItems} />

          <CatalogSearchHeading
            query={query}
            onClearSearch={handleClearSearch}
          />

          <CatalogToolbar
            totalResults={books.length}
            sortOption={sortOption}
            onSortChange={setSortOption}
          />

          <CatalogResults
            key={JSON.stringify([query, sortOption])}
            books={books}
            onClearSearch={handleClearSearch}
          />
        </div>
      </Container>
    </section>
  );
};
