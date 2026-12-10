import { Link } from "react-router";
import { PROFILE_TABS, type ProfileTab } from "../../constants/profile";

interface ProfileTabsProps {
  activeTab: ProfileTab;
}

export const ProfileTabs = ({ activeTab }: ProfileTabsProps) => {
  return (
    <nav className="profile-tabs" aria-label="Navegación de mi cuenta">
      {PROFILE_TABS.map(({ id, label, path, icon: Icon }) => {
        const isActive = activeTab === id;

        return (
          <Link
            key={id}
            to={path}
            className="profile-tab"
            data-active={isActive}
            aria-current={isActive ? "page" : undefined}
          >
            <Icon size={20} />
            <span>{label}</span>
          </Link>
        );
      })}
    </nav>
  );
};
