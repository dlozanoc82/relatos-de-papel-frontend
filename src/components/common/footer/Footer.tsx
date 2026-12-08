import { useState } from "react";
import { Container } from "../../ui/Container";
import { FOOTER_LINKS } from "../../../constants/footer";
import { FooterBottom } from "./FooterBottom";
import { FooterBrand } from "./FooterBrand";
import { FooterLinks } from "./FooterLinks";

export function Footer() {
  const [activeGroup, setActiveGroup] = useState<string | null>(null);

  function handleToggle(id: string) {
    setActiveGroup((current) => (current === id ? null : id));
  }

  return (
    <footer className="footer">
      <Container>
        <div className="footer-content">
          <FooterBrand />

          {FOOTER_LINKS.map((group) => (
            <FooterLinks
              key={group.id}
              group={group}
              isOpen={activeGroup === group.id}
              onToggle={() => handleToggle(group.id)}
            />
          ))}
        </div>

        <FooterBottom />
      </Container>
    </footer>
  );
}
