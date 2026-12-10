import { useSearchParams } from "react-router";
import { Container } from "../components/ui/Container";
import { Breadcrumb } from "../components/ui/BreadCrumb";
import { ProfileHeader } from "../components/profile/ProfileHeader";
import { ProfileTabs } from "../components/profile/ProfileTabs";
import { ProfileInformation } from "../components/profile/ProfileInformation";
import { useAuth } from "../hooks/useAuth";
import type { ProfileTab } from "../constants/profile";
import { OrderHistory } from "../components/order/OrderHistory";
import { getRecentOrdersByUserId } from "../services/orderService";

export const ProfilePage = () => {
  const { user } = useAuth();
  const [searchParams] = useSearchParams();

  const activeTab: ProfileTab =
    searchParams.get("tab") === "orders" ? "orders" : "profile";

  if (!user) return null;
  const recentOrders = getRecentOrdersByUserId(user.id);

  return (
    <div className="profile-page">
      <Container>
        <Breadcrumb
          items={[{ label: "Inicio", path: "/" }, { label: "Mi cuenta" }]}
        />
        <ProfileHeader firstName={user.firstName} />
        <ProfileTabs activeTab={activeTab} />
        <div className="profile-content">
          {activeTab === "profile" && <ProfileInformation user={user} />}
          {activeTab === "orders" && <OrderHistory orders={recentOrders} />}
        </div>
      </Container>
    </div>
  );
};
