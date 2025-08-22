"use client";
import { useSidebar } from "@/contexts/SidebarContext";
import { usePathname } from "next/navigation";
import { MdLogout } from "react-icons/md";
import { Button } from "./ui/button";
import { Sheet, SheetContent } from "./ui/sheet";
import { NavItem } from "./NavItem";
import { Users, LayoutPanelTop, CreditCard } from "lucide-react";
import { DashboardData } from "./db";
import { Logo } from "@/app/(dashboard)/Logo";
import { RxDashboard } from "react-icons/rx";
import { signOut } from "firebase/auth";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { auth } from "@/app/firebase";
const iconMap = {
  Dashboard: RxDashboard,
  // LayoutPanelTop: LayoutPanelTop,
  // Analytics: Users,
  // DollarSign: CreditCard,
};

const SidebarContent = () => {
  const pathname = usePathname();
  const router = useRouter();
  const handleLogout = async () => {
    try {
      await signOut(auth);
      toast.success("Logged out successfully!");
      router.push("/sign-in");
    } catch (error) {
      toast.error("Logout failed!");
    }
  };
  return (
    <div className="h-full flex flex-col bg-white overflow-hidden">
      <div className="p-6 shrink-0">
        <Logo />
      </div>

      <nav className="flex-1 px-4 overflow-y-auto overflow-x-hidden">
        <div className="space-y-1">
          {DashboardData.navigationItems.map((item) => {
            if (!item.title) return null;

            const Icon = iconMap[item.icon as keyof typeof iconMap];
            return (
              <NavItem
                key={item.title}
                title={item.title}
                icon={Icon}
                path={item.path}
                active={
                  pathname === item.path ||
                  (item.submenuItems?.some(
                    (subItem) => pathname === subItem.path
                  ) ??
                    false)
                }
                hasSubmenu={item.hasSubmenu}
                submenuItems={item.submenuItems}
              />
            );
          })}
        </div>
      </nav>

      <div className="p-2 border-t border-[#e1e1e1] shrink-0">
        <Button
          onClick={handleLogout}
          variant="ghost"
          className="w-full cursor-pointer justify-start text-[#dc2626] hover:text-[#dc2626] hover:bg-red-50"
        >
          <MdLogout className="mr-3 h-4 w-4" />
          Logout
        </Button>
      </div>
    </div>
  );
};

export function Sidebar() {
  const { isOpen, close } = useSidebar();

  return (
    <>
      <div className="hidden md:block w-64 shrink-0">
        <div className="fixed top-0 bottom-0 w-64 border-r border-[#e1e1e1] overflow-hidden">
          <SidebarContent />
        </div>
      </div>

      <Sheet open={isOpen} onOpenChange={close}>
        <SheetContent side="left" className="w-72 p-0 overflow-hidden">
          <SidebarContent />
        </SheetContent>
      </Sheet>
    </>
  );
}
