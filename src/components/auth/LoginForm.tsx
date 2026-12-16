import { useState, type FormEvent } from "react";
import { useLocation, useNavigate } from "react-router";
import { Mail, LockKeyhole, ArrowRight } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import { AUTH_ERROR_MESSAGES } from "../../constants/auth";
import { Input } from "../ui/forms/Input";
import { Button } from "../ui/Button";
import { PasswordToggle } from "./PasswordToggle";

export const LoginForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    const success = login({ email, password });

    if (!success) {
      setError(AUTH_ERROR_MESSAGES.INVALID_CREDENTIALS);
      return;
    }

    const destination =
      location.state?.from === "/checkout" ? "/checkout" : "/profile";

    navigate(destination, { replace: true });
  };

  const handleTogglePassword = () => {
    setShowPassword((current) => !current);
  };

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
        onChange={(event) => {
          setEmail(event.target.value);
          setError("");
        }}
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
          />
        }
        value={password}
        onChange={(event) => {
          setPassword(event.target.value);
          setError("");
        }}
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
        rightIcon={<ArrowRight size={20} />}
      >
        Iniciar sesión
      </Button>
    </form>
  );
};
