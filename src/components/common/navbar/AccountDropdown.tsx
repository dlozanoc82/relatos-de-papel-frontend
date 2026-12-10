import { useId, useRef } from "react";
import { UserRound, LogOut } from "lucide-react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../../../hooks/useAuth";
import { IconButton } from "../../ui/IconButton";

export const AccountDropdown = () => {
  const popoverId = useId();
  const popoverRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const closeDropdown = () => {
    popoverRef.current?.hidePopover();
  };

  const handleLogout = () => {
    closeDropdown();
    logout();
    navigate("/", { replace: true });
  };

  if (!user) {
    return (
      <Link
        to="/login"
        className="ui-icon-button navbar-account"
        aria-label="Iniciar sesión"
      >
        <UserRound size={24} />
      </Link>
    );
  }

  const initials =
    `${user.firstName.charAt(0)}${user.lastName.charAt(0)}`.toUpperCase();
  const fullName = `${user.firstName} ${user.lastName}`;

  return (
    <div className="navbar-account">
      <IconButton popoverTarget={popoverId} aria-label="Opciones de mi cuenta">
        <UserRound size={24} />
      </IconButton>

      <div
        ref={popoverRef}
        id={popoverId}
        popover="auto"
        className="account-dropdown"
      >
        <div className="account-dropdown-header">
          <div className="account-dropdown-avatar" aria-hidden="true">
            {initials}
          </div>

          <div className="account-dropdown-user">
            <span className="account-dropdown-name">{fullName}</span>
            <span className="account-dropdown-email">{user.email}</span>
          </div>
        </div>

        <div className="account-dropdown-options">
          <Link
            to="/profile"
            className="account-dropdown-option"
            onClick={closeDropdown}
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
