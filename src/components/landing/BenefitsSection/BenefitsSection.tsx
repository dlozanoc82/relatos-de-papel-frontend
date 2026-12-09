import { BENEFITS } from "../../../constants/landing";
import { Container } from "../../ui/Container";

export function BenefitsSection() {
  return (
    <section
      className="benefits-section"
      aria-label="Beneficios de nuestra librería"
    >
      <Container>
        <ul className="benefits-grid">
          {BENEFITS.map(({ id, icon: Icon, title, description }) => (
            <li key={id} className="benefit-item">
              <Icon className="benefit-icon" aria-hidden="true" />
              <div className="benefit-content">
                <h2 className="benefit-title">{title}</h2>
                <p className="benefit-description">{description}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
