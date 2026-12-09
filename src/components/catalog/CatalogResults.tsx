import type { ComponentProps } from "react";
import { BookGrid } from "../books/BookGrid";
import { CatalogEmptyState } from "./CatalogEmptyState";
import { useLoadMore } from "../../hooks/useLoadMore";
import { CatalogLoadMore } from "./CatalogLoadMore";

type CatalogBooks = ComponentProps<typeof BookGrid>["books"];
interface CatalogResultsProps {
  books: CatalogBooks;
  onClearSearch: () => void;
}

export const CatalogResults = ({
  books,
  onClearSearch,
}: CatalogResultsProps) => {
  const { visibleItems, hasMore, loadMore } = useLoadMore(books);

  if (books.length === 0) {
    return <CatalogEmptyState onClearSearch={onClearSearch} />;
  }

  return (
    <>
      <BookGrid books={visibleItems} />
      {hasMore && <CatalogLoadMore onLoadMore={loadMore} />}
    </>
  );
};
