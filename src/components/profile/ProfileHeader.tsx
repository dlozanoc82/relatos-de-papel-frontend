interface ProfileHeaderProps {
  firstName: string;
}

export const ProfileHeader = ({ firstName }: ProfileHeaderProps) => {
  return (
    <header className="profile-header">
      <h1>Mi cuenta</h1>
      <p>Hola, {firstName}. Consulta tu información personal y tus pedidos.</p>
    </header>
  );
};
