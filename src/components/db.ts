interface NavItem {
  title: string;
  icon: string;
  path: string;
  active: boolean;
  hasSubmenu?: boolean;
  submenuItems?: { title: string; path: string }[];
}
export const DashboardData: { navigationItems: NavItem[] } = {
  navigationItems: [
    {
      title: "Retrospectives",
      icon: "Dashboard",
      active: true,
      path: "/retrospectives",
    },
    // {
    //   title: "Templates",
    //   icon: "LayoutPanelTop",
    //   active: false,
    //   path: "/templates",
    // },
    // {
    //   title: "PAM Analytics",
    //   icon: "Users",
    //   active: false,
    //   path: "/pam-analytics",
    //   hasSubmenu: false,
    // },
    // {
    //   title: "Gold Card",
    //   icon: "DollarSign",
    //   active: false,
    //   path: "/gold-card/overview",
    //   hasSubmenu: true,
    //   submenuItems: [
    //     { title: "Overview", path: "/gold-card/overview" },
    //     {
    //       title: "Practice Management",
    //       path: "/gold-card/practice-management",
    //     },
    //   ],
    // },
  ],
};
