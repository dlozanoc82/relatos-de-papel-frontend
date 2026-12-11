import { useState } from "react";
import { useSearchParams } from "react-router";
import { Container } from "../components/ui/Container";
import { Breadcrumb } from "../components/ui/BreadCrumb";
import { CatalogToolbar } from "../components/catalog/CatalogToolbar";
import { CatalogResults } from "../components/catalog/CatalogResults";
import { CatalogHeading } from "../components/catalog/CatalogHeading";
import { CATALOG_SECTIONS, type CatalogSortOption } from "../constants/catalog";
import { getBooksBySection } from "../services/bookService";
import { getCatalogSection } from "../utils/catalogSection";
import { filterBooksByTitle } from "../utils/bookSearch";
import { sortBooks } from "../utils/bookSort";

export const CatalogPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [sortOption, setSortOption] = useState<CatalogSortOption>("default");

  const query = (searchParams.get("q") ?? "").trim();
  const section = getCatalogSection(searchParams.get("section"));
  const sectionTitle = section ? CATALOG_SECTIONS[section] : null;

  const sectionBooks = getBooksBySection(section);
  const filteredBooks = filterBooksByTitle(sectionBooks, query);
  const books = sortBooks(filteredBooks, sortOption);

  const breadcrumbItems = [
    { label: "Inicio", path: "/" },
    { label: "Catálogo", path: "/books" },
    ...(sectionTitle
      ? [
          {
            label: sectionTitle,
            path: `/books?section=${section}`,
          },
        ]
      : []),
    ...(query ? [{ label: "Resultados de búsqueda" }] : []),
  ];

  const handleClearSearch = () => {
    const nextParams = new URLSearchParams(searchParams);

    nextParams.delete("q");

    setSearchParams(nextParams);
  };

  return (
    <section className="catalog-page">
      <Container>
        <div className="catalog-content">
          <Breadcrumb items={breadcrumbItems} />

          <CatalogHeading
            sectionTitle={sectionTitle}
            query={query}
            onClearSearch={handleClearSearch}
          />

          <CatalogToolbar
            totalResults={books.length}
            sortOption={sortOption}
            onSortChange={setSortOption}
          />

          <CatalogResults
            key={JSON.stringify([section, query, sortOption])}
            books={books}
            onClearSearch={handleClearSearch}
          />
        </div>
      </Container>
    </section>
  );
};
