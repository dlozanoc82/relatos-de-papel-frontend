import { House, LibraryBig, Sparkles, TrendingUp, Tablet } from "lucide-react";

export const NAVIGATION_LINKS = [
  {
    label: "Inicio",
    path: "/",
    icon: House,
  },
  {
    label: "Catálogo",
    path: "/books",
    icon: LibraryBig,
  },
  {
    label: "Novedades",
    path: "/books?section=new-arrivals",
    icon: Sparkles,
  },
  {
    label: "Más vendidos",
    path: "/books?section=best-sellers",
    icon: TrendingUp,
  },
  {
    label: "Libros digitales",
    path: "/books?section=digital",
    icon: Tablet,
  },
];
