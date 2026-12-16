import { Menu } from "lucide-react";
import { IconButton } from "../../ui/IconButton";

interface MobileMenuToggleProps {
  isOpen: boolean;
  onOpen: () => void;
}

export function MobileMenuToggle({ isOpen, onOpen }: MobileMenuToggleProps) {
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
