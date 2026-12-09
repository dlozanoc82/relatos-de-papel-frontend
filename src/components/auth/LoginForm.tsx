import { useState } from "react";
import type { FormEvent } from "react";
import { Mail, LockKeyhole, Eye, EyeOff, ArrowRight } from "lucide-react";
import { Input } from "../ui/forms/Input";
import { Button } from "../ui/Button";

interface LoginFormProps {
  onSubmit: (email: string, password: string) => void;
  isLoading?: boolean;
  error?: string;
}

interface PasswordToggleProps {
  showPassword: boolean;
  onToggle: () => void;
  disabled?: boolean;
}

function PasswordToggle({
  showPassword,
  onToggle,
  disabled = false,
}: PasswordToggleProps) {
  return (
    <button
      type="button"
      className="login-password-toggle"
      aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
      onClick={onToggle}
      disabled={disabled}
    >
      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
    </button>
  );
}

export function LoginForm({
  onSubmit,
  isLoading = false,
  error,
}: LoginFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit(email.trim(), password);
  }

  function handleTogglePassword() {
    setShowPassword((current) => !current);
  }

  return (
    <form className="login-form" onSubmit={handleSubmit}>
      <Input
        type="email"
        name="email"
        label="Correo electrónico"
        placeholder="nombre@correo.com"
        autoComplete="email"
        size="lg"
        leftIcon={<Mail size={20} />}
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        disabled={isLoading}
        required
      />

      <Input
        type={showPassword ? "text" : "password"}
        name="password"
        label="Contraseña"
        placeholder="Introduce tu contraseña"
        autoComplete="current-password"
        size="lg"
        leftIcon={<LockKeyhole size={20} />}
        rightIcon={
          <PasswordToggle
            showPassword={showPassword}
            onToggle={handleTogglePassword}
            disabled={isLoading}
          />
        }
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        disabled={isLoading}
        required
      />

      {error && (
        <p className="login-form-error" role="alert">
          {error}
        </p>
      )}

      <Button
        type="submit"
        variant="primary"
        size="lg"
        fullWidth
        isLoading={isLoading}
        loadingText="Iniciando sesión..."
        rightIcon={<ArrowRight size={20} />}
      >
        Iniciar sesión
      </Button>
    </form>
  );
}
