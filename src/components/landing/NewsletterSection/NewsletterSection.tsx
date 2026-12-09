import { Container } from "../../ui/Container";
import { NewsletterForm } from "./NewsletterForm";

export function NewsletterSection() {
  return (
    <section className="newsletter-section" aria-labelledby="newsletter-title">
      <Container>
        <div className="newsletter-content">
          <div className="newsletter-heading">
            <span className="newsletter-eyebrow">
              Forma parte de nuestra comunidad
            </span>

            <h2 id="newsletter-title" className="newsletter-title">
              Las mejores historias, en tu correo.
            </h2>

            <p className="newsletter-description">
              Recibe novedades literarias, recomendaciones y ofertas especiales.
            </p>
          </div>

          <NewsletterForm />
        </div>
      </Container>
    </section>
  );
}
