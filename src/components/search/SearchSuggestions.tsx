import type { ComponentProps } from "react";
import { ArrowRight, SearchX } from "lucide-react";
import { SearchSuggestionItem } from "./SearchSuggestionItem";

interface SearchSuggestionsProps {
  books: ComponentProps<typeof SearchSuggestionItem>["book"][];
  query: string;
  totalResults: number;
  onSelect: () => void;
  onViewAll: () => void;
}

export function SearchSuggestions({
  books,
  query,
  totalResults,
  onSelect,
  onViewAll,
}: SearchSuggestionsProps) {
  return (
    <div className="search-suggestions" aria-label="Sugerencias de búsqueda">
      <div className="search-suggestions-header" aria-live="polite">
        <span>Libros encontrados</span>
        <span>{totalResults}</span>
      </div>

      {books.length > 0 ? (
        <ul className="search-suggestions-list">
          {books.map((book) => (
            <li key={book.id}>
              <SearchSuggestionItem book={book} onSelect={onSelect} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="search-empty">
          <SearchX size={32} aria-hidden="true" />
          <p>No encontramos libros con ese título.</p>
        </div>
      )}

      <button type="button" className="search-view-all" onClick={onViewAll}>
        <span>Ver todos los resultados para "{query}"</span>
        <ArrowRight size={18} aria-hidden="true" />
      </button>
    </div>
  );
}
