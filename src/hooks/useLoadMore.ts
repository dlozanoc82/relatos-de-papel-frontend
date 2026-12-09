import { useState } from "react";
import { INITIAL_PAGE_SIZE, LOAD_MORE_SIZE } from "../constants/pagination";

export const useLoadMore = <T>(
  items: T[],
  initialSize = INITIAL_PAGE_SIZE,
  increment = LOAD_MORE_SIZE,
) => {
  const [visibleCount, setVisibleCount] = useState(initialSize);

  const visibleItems = items.slice(0, visibleCount);
  const hasMore = visibleCount < items.length;

  const loadMore = () => {
    setVisibleCount((current) => Math.min(current + increment, items.length));
  };

  const reset = () => {
    setVisibleCount(initialSize);
  };

  return {
    visibleItems,
    hasMore,
    loadMore,
    reset,
  };
};
