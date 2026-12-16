interface ProfileFieldProps {
  label: string;
  value: string;
}

export const ProfileField = ({ label, value }: ProfileFieldProps) => {
  return (
    <div className="profile-field">
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  );
};
