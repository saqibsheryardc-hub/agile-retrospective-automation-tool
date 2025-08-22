import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useSidebar } from "@/contexts/SidebarContext";
import { Bell, CreditCard, LayoutPanelTop, Users } from "lucide-react";

import { usePathname, useRouter } from "next/navigation";
import { FiSidebar } from "react-icons/fi";
import { Button } from "./ui/button";
import { DashboardData } from "./db";
import { getAuth, signOut } from "firebase/auth";
import { auth } from "@/app/firebase";
import { toast } from "sonner";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import ChangePasswordModal from "../app/(dashboard)/retrospectives/parts/ChangePasswordModal";
import { useState, useEffect } from "react";
import { RxDashboard } from "react-icons/rx";

type SubMenuItem = {
  title: string;
  path: string;
};

type NavigationItem = {
  title: string;
  icon: string;
  active: boolean;
  path: string;
  hasSubmenu?: boolean;
  submenuItems?: SubMenuItem[];
};

type Breadcrumb = {
  title: string;
  icon: string | null;
};

export function Header() {
  const { toggle } = useSidebar();
  const pathname = usePathname();
  const router = useRouter();
  const auth = getAuth();
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState(null);
  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      setUser(user);
    });
    return () => unsubscribe();
  }, []);
  const getInitials = (name: string) => {
    if (!name) return "NA";
    const [first, last] = name.split(" ");
    return `${first?.[0] || ""}${last?.[0] || ""}`.toUpperCase();
  };
  const handleLogout = async () => {
    try {
      await signOut(auth);
      toast.success("Logged out successfully!");
      router.push("/sign-in");
    } catch (error) {
      toast.error("Logout failed!");
    }
  };
  const { navigationItems } = DashboardData;

  const findCurrentNavItem = (path: string): NavigationItem[] => {
    const mainItem = navigationItems.find(
      (item: NavigationItem) => item.path === path
    );
    if (mainItem) return [mainItem];

    for (const item of navigationItems) {
      if (item.hasSubmenu && item.submenuItems) {
        const subItem = item.submenuItems.find(
          (sub: SubMenuItem) => sub.path === path
        );
        if (subItem) return [item];
      }
    }

    for (const item of navigationItems) {
      if (path.startsWith(item.path)) return [item];
      if (item.hasSubmenu && item.submenuItems) {
        for (const subItem of item.submenuItems) {
          if (path.startsWith(subItem.path)) return [item];
        }
      }
    }

    return [navigationItems[0]];
  };

  const currentNavItems = findCurrentNavItem(pathname);
  const breadcrumbs: Breadcrumb[] = currentNavItems.map(
    (item: NavigationItem) => ({
      title: item.title,
      icon: item.icon || currentNavItems[0].icon,
    })
  );

  // if (!breadcrumbs[breadcrumbs.length - 1].title.includes("Overview")) {
  //   breadcrumbs.push({ title: "Overview", icon: null });
  // }

  const iconMap = {
    Dashboard: RxDashboard,
    // LayoutPanelTop: LayoutPanelTop,
    // Analytics: Users,
    // DollarSign: CreditCard,
  };
  return (
    <header className="bg-white border-b border-[#e1e1e1] text-[var(--black-color)] px-4 sm:px-6 py-4">
      <div className="flex sm:items-center items-start justify-between">
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggle}
            className="md:hidden"
          >
            <FiSidebar className="h-5 w-5" />
          </Button>
          <span className="h-5 w-[1px] bg-[#e1e1e1] md:hidden" />
          <div className="flex sm:items-center gap-2">
            <div className="flex items-center gap-2 text-sm text-[#848484] flex-wrap">
              {breadcrumbs.map((breadcrumb: Breadcrumb, index: number) => {
                const Icon = breadcrumb.icon
                  ? iconMap[breadcrumb.icon as keyof typeof iconMap]
                  : null;
                return (
                  <div
                    key={breadcrumb.title}
                    className="flex items-center gap-2"
                  >
                    {Icon && <Icon className="h-4 w-4 text-[#171717]" />}
                    <span className="text-[#171717]">{breadcrumb.title}</span>
                    {index < breadcrumbs.length - 1 && (
                      <span className="text-[#171717]">/</span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 md:gap-4">
          {/* <Bell className="h-5 w-5" /> */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <div className="flex items-center gap-2 sm:gap-4 cursor-pointer">
                <Avatar className="h-8 w-8">
                  <AvatarImage
                    src={user?.photoURL || undefined}
                    alt="profile"
                  />
                  <AvatarFallback className="bg-[#3f92ff46] p-1 Quicksand text-sm font-extrabold text-[#171717]">
                    {user?.displayName
                      ? getInitials(user.displayName)
                      : getInitials(user?.email)}
                  </AvatarFallback>
                </Avatar>
                <span className="hidden sm:inline text-sm font-medium text-[#171717]">
                  {user?.displayName || user?.email || "User"}
                </span>
              </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem
                onSelect={(e) => {
                  e.preventDefault();
                  setOpen(true);
                }}
                className="font-medium cursor-pointer"
              >
                Change Password
              </DropdownMenuItem>

              <DropdownMenuItem
                onClick={handleLogout}
                className="text-red-800 flex justify-between items-center font-medium focus:text-red-700"
              >
                <span>Logout</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <ChangePasswordModal open={open} setOpen={setOpen} />
      </div>
    </header>
  );
}
