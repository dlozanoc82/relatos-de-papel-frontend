import { X } from "lucide-react";
import { Button } from "../ui/Button";

interface CatalogHeadingProps {
  sectionTitle: string | null;
  query: string;
  onClearSearch: () => void;
}

export const CatalogHeading = ({
  sectionTitle,
  query,
  onClearSearch,
}: CatalogHeadingProps) => {
  const title = query ? `Resultados para "${query}"` : sectionTitle ?? "Catálogo";

  return (
    <div className="catalog-heading">
      <h1 className="catalog-heading-title">{title}</h1>

      {query && (
        <Button
          variant="outline"
          size="sm"
          leftIcon={<X size={16} />}
          onClick={onClearSearch}
        >
          Limpiar búsqueda
        </Button>
      )}
    </div>
  );
};
