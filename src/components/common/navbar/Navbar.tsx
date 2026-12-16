import { useState } from "react";
import { Container } from "../../ui/Container";
import { Logo } from "../Logo";
import { NavLinks } from "./NavLinks";
import { NavActions } from "./NavActions";
import { MobileMenu } from "./MobileMenu";
import { MobileMenuToggle } from "./MobileMenuToggle";
import { SearchBar } from "../../search/SearchBar";

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <header className="navbar">
        <Container>
          <div className="navbar-content">
            <div className="navbar-brand">
              <MobileMenuToggle
                isOpen={isMenuOpen}
                onOpen={() => setIsMenuOpen(true)}
              />
              <Logo />
            </div>

            <div className="navbar-search">
              <SearchBar />
            </div>

            <NavActions />
          </div>
        </Container>

        <div className="navbar-navigation">
          <Container>
            <NavLinks />
          </Container>
        </div>
      </header>

      <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  );
}
