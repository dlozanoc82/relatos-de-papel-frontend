import { Package, UserRound } from "lucide-react";

export type ProfileTab = "profile" | "orders";

export const PROFILE_TABS = [
  {
    id: "profile",
    label: "Perfil",
    path: "/profile",
    icon: UserRound,
  },
  {
    id: "orders",
    label: "Pedidos",
    path: "/profile?tab=orders",
    icon: Package,
  },
] as const;
