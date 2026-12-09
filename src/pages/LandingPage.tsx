import { BenefitsSection } from "../components/landing/BenefitsSection/BenefitsSection";
import { BookShowcase } from "../components/landing/BookShowCase/BookShowCase";
import { CollectionsSection } from "../components/landing/CollectionsSection/CollectionsSection";
import { HeroCarousel } from "../components/landing/HeroSection/HeroCarousel";
import { NewsletterSection } from "../components/landing/NewsletterSection/NewsletterSection";

export const LandingPage = () => {
  return (
    <>
      <HeroCarousel />
      <BenefitsSection />
      <BookShowcase />
      <CollectionsSection />
      <NewsletterSection />
    </>
  );
};
