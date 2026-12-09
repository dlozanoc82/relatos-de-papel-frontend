import { Link } from "react-router";
import { ChevronRight, House } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  path?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  showHomeIcon?: boolean;
}

export function Breadcrumb({ items, showHomeIcon = true }: BreadcrumbProps) {
  return (
    <nav className="breadcrumb" aria-label="Ruta de navegación">
      <ol className="breadcrumb-list">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li key={index} className="breadcrumb-item">
              {index > 0 && (
                <ChevronRight
                  size={14}
                  className="breadcrumb-separator"
                  aria-hidden="true"
                />
              )}

              {!isLast && item.path ? (
                <Link to={item.path} className="breadcrumb-link">
                  {index === 0 && showHomeIcon && (
                    <House size={15} aria-hidden="true" />
                  )}
                  {item.label}
                </Link>
              ) : (
                <span
                  className="breadcrumb-current"
                  aria-current={isLast ? "page" : undefined}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
