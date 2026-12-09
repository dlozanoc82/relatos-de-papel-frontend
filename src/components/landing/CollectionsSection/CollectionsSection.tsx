import { Container } from "../../ui/Container";
import { SectionHeading } from "../../ui/SectionHeading";
import { COLLECTIONS } from "../../../constants/landing";
import { CollectionBanner } from "./CollectionBanner";

export function CollectionsSection() {
  return (
    <section
      className="collections-section"
      aria-label="Colecciones especiales"
    >
      <Container>
        <div className="collections-content">
          <SectionHeading
            eyebrow="Selecciones especiales"
            title="Colecciones para descubrir"
            description="Diferentes formas de vivir la lectura."
          />

          <div className="collections-grid">
            {COLLECTIONS.map((collection) => (
              <CollectionBanner key={collection.id} collection={collection} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
