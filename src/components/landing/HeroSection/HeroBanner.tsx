import { ArrowRight } from "lucide-react";
import type { HERO_SLIDES } from "../../../constants/landing";
import { Container } from "../../ui/Container";
import { Link } from "react-router";

interface HeroBannerProps {
  slide: (typeof HERO_SLIDES)[number];
  isPriority: boolean;
}

export function HeroBanner({ slide, isPriority }: HeroBannerProps) {
  return (
    <div className="hero-banner" data-campaign={slide.id}>
      <picture className="hero-picture">
        <source media="(max-width: 767px)" srcSet={slide.mobileImage} />

        <img
          src={slide.desktopImage}
          alt=""
          loading={isPriority ? "eager" : "lazy"}
          fetchPriority={isPriority ? "high" : "auto"}
        />
      </picture>

      <Container>
        <div className="hero-content">
          <span className="hero-eyebrow">{slide.eyebrow}</span>
          <h2 className="hero-title">{slide.title}</h2>
          <p className="hero-description">{slide.description}</p>
          <Link to={slide.path} className="hero-button">
            {slide.buttonText}
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </div>
  );
}
