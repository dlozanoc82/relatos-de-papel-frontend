import { Link } from "react-router";
import { UserRound, ArrowLeft } from "lucide-react";
import { Container } from "../components/ui/Container";
import { LoginForm } from "../components/auth/LoginForm";

export const LoginPage = () => {
  function handleLogin(email: string, password: string) {
    // Authentication integration pending
    void email;
    void password;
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

            <LoginForm onSubmit={handleLogin} />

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
