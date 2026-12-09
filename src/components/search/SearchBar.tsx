import type { FormEvent } from "react";
import { Search, X } from "lucide-react";
import { Input } from "../ui/forms/Input";
import { Button } from "../ui/Button";
import { SearchSuggestions } from "./SearchSuggestions";
import { useBookSearch } from "../../hooks/useBookSearch";

export function SearchBar() {
  const {
    searchRef,
    searchTerm,
    suggestions,
    totalResults,
    showSuggestions,
    handleChange,
    handleFocus,
    handleClear,
    handleSearch,
    closeSuggestions,
  } = useBookSearch();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    handleSearch();
  }

  return (
    <div className="search-wrapper" ref={searchRef}>
      <form className="search-bar" role="search" onSubmit={handleSubmit}>
        <Input
          type="text"
          name="q"
          variant="ghost"
          size="lg"
          placeholder="¿Qué libro estás buscando?"
          aria-label="Buscar libros por título"
          autoComplete="off"
          leftIcon={<Search size={20} />}
          rightIcon={searchTerm && <ClearSearchButton onClick={handleClear} />}
          value={searchTerm}
          onFocus={handleFocus}
          onChange={(event) => handleChange(event.target.value)}
        />

        <Button type="submit" size="md" className="search-submit">
          Buscar
        </Button>
      </form>

      {showSuggestions && (
        <SearchSuggestions
          books={suggestions}
          query={searchTerm}
          totalResults={totalResults}
          onSelect={closeSuggestions}
          onViewAll={handleSearch}
        />
      )}
    </div>
  );
}

function ClearSearchButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      className="search-clear"
      aria-label="Limpiar búsqueda"
      onClick={onClick}
    >
      <X size={18} />
    </button>
  );
}
