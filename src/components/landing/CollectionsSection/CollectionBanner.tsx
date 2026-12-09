import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { COLLECTIONS } from "../../../constants/landing";

interface CollectionBannerProps {
  collection: (typeof COLLECTIONS)[number];
}

export function CollectionBanner({ collection }: CollectionBannerProps) {
  const { id, eyebrow, title, description, buttonText, image, path } =
    collection;

  return (
    <article className="collection-banner" data-collection={id}>
      <img
        src={image}
        alt=""
        loading="lazy"
        className="collection-banner-image"
      />

      <div className="collection-banner-content">
        <span className="collection-banner-eyebrow">{eyebrow}</span>
        <h3 className="collection-banner-title">{title}</h3>
        <p className="collection-banner-description">{description}</p>
        <Link to={path} className="collection-banner-button">
          {buttonText}
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
