import { SOCIAL_LINKS } from "../../../constants/footer";
import { Logo } from "../Logo";

function SocialLinks() {
  return (
    <div className="footer-socials">
      {SOCIAL_LINKS.map(({ label, icon: Icon, url }) =>
        url ? (
          <a
            key={label}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-social-link"
            aria-label={label}
          >
            <Icon size={18} aria-hidden="true" />
          </a>
        ) : (
          <span
            key={label}
            className="footer-social-link"
            aria-label={`${label}: próximamente`}
            role="img"
          >
            <Icon size={18} aria-hidden="true" />
          </span>
        ),
      )}
    </div>
  );
}

export function FooterBrand() {
  return (
    <div className="footer-brand">
      <Logo />
      <SocialLinks />
    </div>
  );
}
