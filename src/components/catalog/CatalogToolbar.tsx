import { Select } from "../ui/forms/Select";
import {
  CATALOG_SORT_OPTIONS,
  type CatalogSortOption,
} from "../../constants/catalog";

interface CatalogToolbarProps {
  totalResults: number;
  sortOption: CatalogSortOption;
  onSortChange: (value: CatalogSortOption) => void;
}

export function CatalogToolbar({
  totalResults,
  sortOption,
  onSortChange,
}: CatalogToolbarProps) {
  function handleSortChange(value: string) {
    const option = CATALOG_SORT_OPTIONS.find((item) => item.value === value);

    if (option) {
      onSortChange(option.value);
    }
  }

  return (
    <div className="catalog-toolbar">
      <p className="catalog-results-count" aria-live="polite">
        {totalResults}{" "}
        {totalResults === 1 ? "libro encontrado" : "libros encontrados"}
      </p>

      {totalResults > 0 && (
        <div className="catalog-sort">
          <label htmlFor="catalog-sort" className="catalog-sort-label">
            Ordenar por:
          </label>

          <Select
            id="catalog-sort"
            options={CATALOG_SORT_OPTIONS}
            value={sortOption}
            size="sm"
            fullWidth={false}
            onChange={(event) => handleSortChange(event.target.value)}
          />
        </div>
      )}
    </div>
  );
}
