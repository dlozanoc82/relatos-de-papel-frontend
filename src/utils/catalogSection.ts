import { CATALOG_SECTIONS, type CatalogSection } from "../constants/catalog";

export const getCatalogSection = (
  value: string | null,
): CatalogSection | null => {
  if (value && Object.hasOwn(CATALOG_SECTIONS, value)) {
    return value as CatalogSection;
  }

  return null;
};
