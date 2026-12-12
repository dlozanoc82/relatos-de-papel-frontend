import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router";
import { BOOKS_MOCK } from "../mocks/books.mock";
import { filterBooksByTitle } from "../utils/bookSearch";

const MIN_SEARCH_LENGTH = 2;
const MAX_SUGGESTIONS = 4;

export function useBookSearch() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const searchRef = useRef<HTMLDivElement>(null);

  const committedQuery = searchParams.get("q") ?? "";

  const [searchTerm, setSearchTerm] = useState(committedQuery);
  const [isOpen, setIsOpen] = useState(false);
  const [lastLocationKey, setLastLocationKey] = useState(location.key);

  // Sincroniza el campo con la URL tras cada navegación
  if (lastLocationKey !== location.key) {
    setLastLocationKey(location.key);
    setSearchTerm(committedQuery);
    setIsOpen(false);
  }

  const matches = filterBooksByTitle(BOOKS_MOCK, searchTerm);
  const suggestions = matches.slice(0, MAX_SUGGESTIONS);

  const showSuggestions =
    isOpen && searchTerm.trim().length >= MIN_SEARCH_LENGTH;

  useEffect(() => {
    function handleOutsideClick(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !searchRef.current?.contains(event.target)
      ) {
        setIsOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  function handleChange(value: string) {
    setSearchTerm(value);
    setIsOpen(true);
  }

  function handleFocus() {
    setIsOpen(true);
  }

  function handleClear() {
    setSearchTerm("");
    setIsOpen(false);

    if (location.pathname === "/books") {
      navigate("/books");
    }
  }

  function handleSearch() {
    const query = searchTerm.trim();

    const params = new URLSearchParams();

    if (query) {
      params.set("q", query);
    }

    setIsOpen(false);
    navigate(query ? `/books?${params.toString()}` : "/books");
  }

  function closeSuggestions() {
    setIsOpen(false);
  }

  return {
    searchRef,
    searchTerm,
    suggestions,
    totalResults: matches.length,
    showSuggestions,
    handleChange,
    handleFocus,
    handleClear,
    handleSearch,
    closeSuggestions,
  };
}
