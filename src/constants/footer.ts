import {
  FaFacebookF,
  FaInstagram,
  FaXTwitter,
  FaLinkedinIn,
} from "react-icons/fa6";

export const SOCIAL_LINKS = [
  { label: "Facebook", icon: FaFacebookF, url: "" },
  { label: "Instagram", icon: FaInstagram, url: "" },
  { label: "X", icon: FaXTwitter, url: "" },
  { label: "LinkedIn", icon: FaLinkedinIn, url: "" },
];

export const FOOTER_LINKS = [
  {
    id: "company",
    title: "Nuestra librería",
    links: [
      { label: "Quiénes somos", path: "" },
      { label: "Catálogo", path: "/books" },
      { label: "Mi cuenta", path: "/profile" },
    ],
  },
  {
    id: "help",
    title: "Ayuda",
    links: [
      { label: "Preguntas frecuentes", path: "" },
      { label: "Envíos y devoluciones", path: "" },
      { label: "Estado de mi pedido", path: "" },
      { label: "Contáctanos", path: "" },
    ],
  },
  {
    id: "legal",
    title: "Información legal",
    links: [
      { label: "Términos y condiciones", path: "" },
      { label: "Política de privacidad", path: "" },
      { label: "Política de cookies", path: "" },
    ],
  },
];
