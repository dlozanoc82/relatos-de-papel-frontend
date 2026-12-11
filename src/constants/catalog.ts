export const CATALOG_SORT_OPTIONS = [
  {
    label: "Relevancia",
    value: "default",
  },
  {
    label: "Menor precio",
    value: "price-asc",
  },
  {
    label: "Mayor precio",
    value: "price-desc",
  },
  {
    label: "Título: A-Z",
    value: "title-asc",
  },
  {
    label: "Título: Z-A",
    value: "title-desc",
  },
] as const;

export type CatalogSortOption = (typeof CATALOG_SORT_OPTIONS)[number]["value"];

export const CATALOG_SECTIONS = {
  "new-arrivals": "Novedades",
  "best-sellers": "Más vendidos",
  digital: "Libros digitales",
} as const;

export type CatalogSection = keyof typeof CATALOG_SECTIONS;
