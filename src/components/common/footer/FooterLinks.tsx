import { ChevronDown } from "lucide-react";
import type { FOOTER_LINKS } from "../../../constants/footer";
import { Link } from "react-router";

interface FooterLinksProps {
  group: (typeof FOOTER_LINKS)[number];
  isOpen: boolean;
  onToggle: () => void;
}

export function FooterLinks({ group, isOpen, onToggle }: FooterLinksProps) {
  const { id, title, links } = group;

  return (
    <section className="footer-group" data-open={isOpen}>
      <h3 className="footer-title">{title}</h3>

      <button
        type="button"
        className="footer-toggle"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`footer-${id}`}
      >
        {title}

        <ChevronDown size={18} className="footer-chevron" aria-hidden="true" />
      </button>

      <div id={`footer-${id}`} className="footer-collapse">
        <div className="footer-collapse-inner">
          <ul className="footer-links">
            {links.map(({ label, path }) => (
              <li key={label}>
                <Link to={path} className="footer-link">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
