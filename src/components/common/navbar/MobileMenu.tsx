import { useEffect, useRef } from "react";
import { X, UserRound } from "lucide-react";
import { Link, NavLink } from "react-router";

import { Logo } from "../Logo";
import { IconButton } from "../../ui/IconButton";
import { NAVIGATION_LINKS } from "../../../constants/navigation";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (isOpen) {
      dialog.showModal();
    } else {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const mediaQuery = window.matchMedia("(min-width: 768px)");

    const handleResize = () => {
      if (mediaQuery.matches) onClose();
    };

    handleResize();

    mediaQuery.addEventListener("change", handleResize);

    return () => {
      mediaQuery.removeEventListener("change", handleResize);
    };
  }, [isOpen, onClose]);

  return (
    <dialog
      ref={dialogRef}
      className="mobile-menu"
      aria-label="Menú de navegación"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="mobile-menu-panel">
        <header className="mobile-menu-header">
          <div onClick={onClose}>
            <Logo />
          </div>

          <IconButton onClick={onClose} aria-label="Cerrar menú" autoFocus>
            <X size={24} />
          </IconButton>
        </header>

        <nav className="mobile-menu-nav" aria-label="Navegación móvil">
          <span className="mobile-menu-label">Navegación</span>

          {NAVIGATION_LINKS.map(({ label, path, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              end={path === "/"}
              className="mobile-menu-link"
              onClick={onClose}
            >
              <Icon size={20} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <footer className="mobile-menu-footer">
          <Link to="/login" className="mobile-menu-login" onClick={onClose}>
            <UserRound size={20} />
            Iniciar sesión
          </Link>
        </footer>
      </div>
    </dialog>
  );
}
