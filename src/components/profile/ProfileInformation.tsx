import type { User } from "../../types/user";
import { formatMonthYear } from "../../utils/date";

interface ProfileInformationProps {
  user: User;
}

interface ProfileFieldProps {
  label: string;
  value: string;
}

const ProfileField = ({ label, value }: ProfileFieldProps) => {
  return (
    <div className="profile-field">
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  );
};

export const ProfileInformation = ({ user }: ProfileInformationProps) => {
  const fullName = `${user.firstName} ${user.lastName}`;
  const initials =
    `${user.firstName.charAt(0)}${user.lastName.charAt(0)}`.toUpperCase();

  return (
    <section className="profile-information">
      <div className="profile-identity">
        <div className="profile-avatar" aria-hidden="true">
          {initials}
        </div>

        <div className="profile-identity-content">
          <h2>{fullName}</h2>
          <p>Cliente desde {formatMonthYear(user.createdAt)}</p>
        </div>
      </div>

      <div className="profile-information-section">
        <h3>Información personal</h3>

        <dl className="profile-fields">
          <ProfileField label="Nombres" value={user.firstName} />
          <ProfileField label="Apellidos" value={user.lastName} />
          <ProfileField label="Correo electrónico" value={user.email} />
          <ProfileField label="Teléfono" value={user.phone} />
        </dl>
      </div>

      <div className="profile-information-section">
        <h3>Información de residencia</h3>

        <dl className="profile-fields">
          <ProfileField label="Dirección" value={user.address} />
          <ProfileField label="Ciudad" value={user.city} />
          <ProfileField label="Departamento" value={user.department} />
          <ProfileField label="País" value={user.country} />
        </dl>
      </div>
    </section>
  );
};
