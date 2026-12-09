import newArrivalsDesktop from "../assets/images/banners/desktop/new-arrivals.webp";
import classicBooksDesktop from "../assets/images/banners/desktop/classic-books.webp";
import digitalLibraryDesktop from "../assets/images/banners/desktop/digital-library.webp";
import giftBooksDesktop from "../assets/images/banners/desktop/gift-books.webp";
import newArrivalsMobile from "../assets/images/banners/mobile/new-arrivals.webp";
import classicBooksMobile from "../assets/images/banners/mobile/classic-books.webp";
import digitalLibraryMobile from "../assets/images/banners/mobile/digital-library.webp";
import giftBooksMobile from "../assets/images/banners/mobile/gift-books.webp";
import { BookOpen, LibraryBig, ShieldCheck, Smartphone } from "lucide-react";
import classicCollection from "../assets/images/collections/classic-collection.webp";
import digitalCollection from "../assets/images/collections/digital-collection.webp";

export const HERO_SLIDES = [
  {
    id: "new-arrivals",
    eyebrow: "Novedades literarias",
    title: "Tu próxima gran historia está aquí.",
    description: "Descubre nuevas lecturas y autores que te sorprenderán.",
    buttonText: "Descubrir novedades",
    desktopImage: newArrivalsDesktop,
    mobileImage: newArrivalsMobile,
    path: "/books",
  },
  {
    id: "classic-books",
    eyebrow: "Lecturas imprescindibles",
    title: "Historias que nunca pasan de moda.",
    description: "Redescubre los grandes clásicos de la literatura.",
    buttonText: "Explorar colección",
    desktopImage: classicBooksDesktop,
    mobileImage: classicBooksMobile,
    path: "/books",
  },
  {
    id: "digital-library",
    eyebrow: "Tu biblioteca digital",
    title: "Lleva tus historias a todas partes.",
    description: "Descubre una nueva forma de disfrutar la lectura.",
    buttonText: "Descubrir eBooks",
    desktopImage: digitalLibraryDesktop,
    mobileImage: digitalLibraryMobile,
    path: "/books",
  },
  {
    id: "gift-books",
    eyebrow: "Regala historias",
    title: "El mejor regalo comienza con un libro.",
    description: "Encuentra historias para las personas que más quieres.",
    buttonText: "Explorar catálogo",
    desktopImage: giftBooksDesktop,
    mobileImage: giftBooksMobile,
    path: "/books",
  },
];

export const BENEFITS = [
  {
    id: "book-formats",
    icon: BookOpen,
    title: "Libros físicos y digitales",
    description: "Disfruta la lectura en tu formato favorito.",
  },
  {
    id: "book-variety",
    icon: LibraryBig,
    title: "Variedad literaria",
    description: "Descubre libros para todos los gustos.",
  },
  {
    id: "secure-shopping",
    icon: ShieldCheck,
    title: "Compra segura",
    description: "Disfruta una experiencia de compra confiable.",
  },
  {
    id: "digital-reading",
    icon: Smartphone,
    title: "Lectura sin límites",
    description: "Accede a tus libros digitales desde cualquier lugar.",
  },
];

export const BOOK_SHOWCASE_TABS = [
  {
    id: "new-arrivals",
    label: "Novedades",
    property: "isNewArrival",
  },
  {
    id: "best-sellers",
    label: "Más vendidos",
    property: "isBestSeller",
  },
  {
    id: "recommended",
    label: "Recomendados",
    property: "isRecommended",
  },
] as const;

export const COLLECTIONS = [
  {
    id: "classic-collection",
    eyebrow: "Literatura universal",
    title: "Clásicos imprescindibles",
    description: "Grandes historias que trascienden generaciones.",
    buttonText: "Explorar colección",
    image: classicCollection,
    path: "/books",
  },
  {
    id: "digital-collection",
    eyebrow: "Lectura sin límites",
    title: "Tu biblioteca digital",
    description: "Todas tus historias favoritas, siempre contigo.",
    buttonText: "Descubrir eBooks",
    image: digitalCollection,
    path: "/books",
  },
] as const;
