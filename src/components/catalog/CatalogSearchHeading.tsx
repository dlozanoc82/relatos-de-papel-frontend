import { X } from "lucide-react";

interface CatalogSearchHeadingProps {
  query: string;
  onClearSearch: () => void;
}

export const CatalogSearchHeading = ({
  query,
  onClearSearch,
}: CatalogSearchHeadingProps) => {
  if (!query) {
    return <h1 className="sr-only">Catálogo de libros</h1>;
  }

  return (
    <div className="catalog-search-heading">
      <h1 className="catalog-search-title">Resultados para "{query}"</h1>

      <button
        type="button"
        className="catalog-clear-search"
        onClick={onClearSearch}
      >
        Limpiar búsqueda
        <X size={16} aria-hidden="true" />
      </button>
    </div>
  );
};
