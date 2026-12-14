import { Link, Navigate, useLocation } from "react-router";
import { UserRound, ArrowLeft } from "lucide-react";
import { Container } from "../components/ui/Container";
import { LoginForm } from "../components/auth/LoginForm";
import { useAuth } from "../hooks/useAuth";

export const LoginPage = () => {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (isAuthenticated) {
    const destination =
      location.state?.from === "/checkout" ? "/checkout" : "/profile";

    return <Navigate to={destination} replace />;
  }
  return (
    <section className="login-page">
      <Container>
        <div className="login-wrapper">
          <div className="login-card">
            <header className="login-heading">
              <div className="login-icon">
                <UserRound size={30} aria-hidden="true" />
              </div>

              <h1 className="login-title">Iniciar sesión</h1>

              <p className="login-description">
                Bienvenido de nuevo. Accede a tu cuenta y continúa tu próxima
                historia.
              </p>
            </header>

            <LoginForm />

            <aside className="login-demo" aria-label="Credenciales de prueba">
              <p className="login-demo-title">Credenciales de prueba</p>
              <p>
                Correo: <code>santiago@example.com</code>
              </p>
              <p>
                Contraseña: <code>Santiago123*</code>
              </p>
            </aside>

            <footer className="login-footer">
              <Link to="/" className="login-back-link">
                <ArrowLeft size={18} aria-hidden="true" />
                Volver al inicio
              </Link>
            </footer>
          </div>
        </div>
      </Container>
    </section>
  );
};
