function normalizeText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export function filterBooksByTitle<T extends { title: string }>(
  books: T[],
  query: string,
): T[] {
  const normalizedQuery = normalizeText(query);

  if (!normalizedQuery) {
    return books;
  }

  return books.filter((book) =>
    normalizeText(book.title).includes(normalizedQuery),
  );
}
