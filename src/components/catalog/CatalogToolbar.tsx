import { ArrowDownUp } from "lucide-react";
import { DropdownSelect } from "../ui/forms/DropdownSelect";
import {
  CATALOG_SORT_OPTIONS,
  type CatalogSortOption,
} from "../../constants/catalog";

interface CatalogToolbarProps {
  totalResults: number;
  sortOption: CatalogSortOption;
  onSortChange: (value: CatalogSortOption) => void;
}

export const CatalogToolbar = ({
  totalResults,
  sortOption,
  onSortChange,
}: CatalogToolbarProps) => {
  const resultsLabel =
    totalResults === 1 ? "libro encontrado" : "libros encontrados";

  const handleSortChange = (value: string) => {
    const option = CATALOG_SORT_OPTIONS.find((item) => item.value === value);

    if (option) {
      onSortChange(option.value);
    }
  };

  return (
    <div className="catalog-toolbar">
      <p className="catalog-results-count" aria-live="polite">
        {totalResults} {resultsLabel}
      </p>

      {totalResults > 0 && (
        <div className="catalog-sort">
          <DropdownSelect
            options={CATALOG_SORT_OPTIONS}
            value={sortOption}
            onChange={handleSortChange}
            prefix="Ordenar por:"
            leftIcon={<ArrowDownUp size={18} />}
            ariaLabel="Ordenar libros por"
          />
        </div>
      )}
    </div>
  );
};
