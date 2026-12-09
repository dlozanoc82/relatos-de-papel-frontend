import { useState } from "react";
import { Menu } from "lucide-react";
import { Container } from "../../ui/Container";
import { IconButton } from "../../ui/IconButton";
import { Logo } from "../Logo";
import { NavLinks } from "./NavLinks";
import { NavActions } from "./NavActions";
import { MobileMenu } from "./MobileMenu";
import { SearchBar } from "../../search/SearchBar";

interface MobileMenuToggleProps {
  isOpen: boolean;
  onOpen: () => void;
}

function MobileMenuToggle({ isOpen, onOpen }: MobileMenuToggleProps) {
  return (
    <div className="navbar-menu-toggle">
      <IconButton
        aria-label="Abrir menú"
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        onClick={onOpen}
      >
        <Menu size={24} />
      </IconButton>
    </div>
  );
}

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
