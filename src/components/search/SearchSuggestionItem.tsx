import { Link } from "react-router";
import { ChevronRight } from "lucide-react";
import { formatCurrency } from "../../utils/currency";

interface SearchSuggestionItemProps {
  book: {
    id: number;
    title: string;
    author: string;
    price: number;
    cover: string;
  };
  onSelect: () => void;
}

export function SearchSuggestionItem({
  book,
  onSelect,
}: SearchSuggestionItemProps) {
  return (
    <Link
      to={`/books/${book.id}`}
      className="search-suggestion-item"
      onClick={onSelect}
    >
      <img
        src={book.cover}
        alt=""
        className="search-suggestion-cover"
        loading="lazy"
      />

      <div className="search-suggestion-content">
        <h3 className="search-suggestion-title">{book.title}</h3>

        <p className="search-suggestion-author">{book.author}</p>

        <p className="search-suggestion-price">{formatCurrency(book.price)}</p>
      </div>

      <ChevronRight
        size={18}
        className="search-suggestion-arrow"
        aria-hidden="true"
      />
    </Link>
  );
}
