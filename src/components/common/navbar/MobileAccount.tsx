import { useId, useRef } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../../../hooks/useAuth";
import { ChevronUp, LogOut, UserRound } from "lucide-react";

interface MobileAccountProps {
  onClose: () => void;
}

export const MobileAccount = ({ onClose }: MobileAccountProps) => {
  const popoverId = useId();
  const popoverRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const closeAccount = () => {
    popoverRef.current?.hidePopover();
    onClose();
  };

  const handleLogout = () => {
    closeAccount();
    logout();
    navigate("/", { replace: true });
  };

  if (!user) {
    return (
      <Link to="/login" className="mobile-menu-login" onClick={onClose}>
        <UserRound size={20} />
        Iniciar sesión
      </Link>
    );
  }

  const fullName = `${user.firstName} ${user.lastName}`;
  const initials =
    `${user.firstName.charAt(0)}${user.lastName.charAt(0)}`.toUpperCase();

  return (
    <div className="mobile-account">
      <button
        type="button"
        className="mobile-account-trigger"
        popoverTarget={popoverId}
        aria-label="Opciones de mi cuenta"
      >
        <div className="account-avatar" aria-hidden="true">
          {initials}
        </div>

        <div className="account-user">
          <span className="account-name">{fullName}</span>
          <span className="account-email">{user.email}</span>
        </div>

        <ChevronUp size={18} className="mobile-account-chevron" />
      </button>

      <div
        ref={popoverRef}
        id={popoverId}
        popover="auto"
        className="mobile-account-popover"
      >
        <div className="account-dropdown-options">
          <Link
            to="/profile"
            className="account-dropdown-option"
            onClick={closeAccount}
          >
            <UserRound size={18} />
            Mi perfil
          </Link>

          <button
            type="button"
            className="account-dropdown-option account-dropdown-logout"
            onClick={handleLogout}
          >
            <LogOut size={18} />
            Cerrar sesión
          </button>
        </div>
      </div>
    </div>
  );
};
