import { Eye, EyeOff } from "lucide-react";

interface PasswordToggleProps {
  showPassword: boolean;
  onToggle: () => void;
}

export const PasswordToggle = ({ showPassword, onToggle }: PasswordToggleProps) => {
  return (
    <button
      type="button"
      className="login-password-toggle"
      aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
      onClick={onToggle}
    >
      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
    </button>
  );
};
