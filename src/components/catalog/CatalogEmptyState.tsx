import { SearchX, ArrowRight } from "lucide-react";
import { Button } from "../ui/Button";

interface CatalogEmptyStateProps {
  onClearSearch: () => void;
}

export function CatalogEmptyState({ onClearSearch }: CatalogEmptyStateProps) {
  return (
    <div className="catalog-empty">
      <div className="catalog-empty-icon">
        <SearchX size={40} aria-hidden="true" />
      </div>

      <h2 className="catalog-empty-title">No encontramos libros</h2>

      <p className="catalog-empty-description">
        Comprueba el título o intenta realizar otra búsqueda.
      </p>

      <Button
        variant="primary"
        rightIcon={<ArrowRight size={18} />}
        onClick={onClearSearch}
      >
        Ver todos los libros
      </Button>
    </div>
  );
}
