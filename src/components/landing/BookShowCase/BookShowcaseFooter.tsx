import { Link } from "react-router";
import { ArrowRight } from "lucide-react";

// Enlace hacia el catálogo
export const BookShowcaseFooter = () => (
  <div className="book-showcase-footer">
    <Link to="/books" className="book-showcase-link">
      Explorar catálogo
      <ArrowRight size={18} aria-hidden="true" />
    </Link>
  </div>
);
