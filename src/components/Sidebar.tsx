
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import {
  Home,
  BookOpen,
  FileText,
  CalendarCheck,
  Bell,
  CreditCard,
  Users,
  UserSearch,
  BarChart3,
  Settings,
  Upload,
  LogOut
} from "lucide-react";

interface SidebarProps {
  className?: string;
}

export function Sidebar({ className }: SidebarProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  
  const handleLogout = () => {
    logout();
    navigate("/");
  };
  
  // Determine menu items based on user role
  const getMenuItems = () => {
    if (!user) return [];
    
    switch (user.role) {
      case 'student':
        return [
          { icon: Home, label: "Dashboard", href: "/dashboard" },
          { icon: BookOpen, label: "Courses", href: "#courses" },
          { icon: FileText, label: "Results", href: "#results" },
          { icon: CreditCard, label: "Payments", href: "#payments" },
          { icon: CalendarCheck, label: "Timetable", href: "#timetable" },
          { icon: Bell, label: "Notifications", href: "#notifications" }
        ];
      case 'teacher':
        return [
          { icon: Home, label: "Dashboard", href: "/dashboard" },
          { icon: BookOpen, label: "My Courses", href: "#courses" },
          { icon: Upload, label: "Results Upload", href: "#results" },
          { icon: Users, label: "Attendance", href: "#attendance" },
          { icon: FileText, label: "Materials", href: "#materials" },
          { icon: Bell, label: "Announcements", href: "#announcements" }
        ];
      case 'admin':
        return [
          { icon: Home, label: "Dashboard", href: "/dashboard" },
          { icon: UserSearch, label: "User Management", href: "#users" },
          { icon: Bell, label: "Announcements", href: "#announcements" },
          { icon: BarChart3, label: "Analytics", href: "#analytics" },
          { icon: Settings, label: "Settings", href: "#settings" }
        ];
      default:
        return [];
    }
  };
  
  return (
    <aside
      className={cn(
        "fixed left-0 top-0 z-20 flex h-full w-64 flex-col border-r bg-background transition-transform lg:translate-x-0",
        className
      )}
    >
      <div className="flex h-14 items-center border-b px-4">
        <div className="flex items-center gap-1 font-medium">
          <span className="font-bold text-buk-purple text-xl">BUK</span>
          <span className="text-xl">Connect</span>
        </div>
      </div>
      <div className="flex-1 overflow-auto py-2">
        <nav className="grid items-start px-2 text-sm font-medium">
          {getMenuItems().map((item, index) => (
            <a
              key={index}
              href={item.href}
              className="flex items-center gap-3 rounded-md px-3 py-2 text-muted-foreground transition-all hover:text-foreground"
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </a>
          ))}
        </nav>
      </div>
      <div className="mt-auto p-4">
        <Button
          onClick={handleLogout}
          className="w-full justify-start"
          variant="outline"
        >
          <LogOut className="mr-2 h-4 w-4" />
          Log out
        </Button>
      </div>
    </aside>
  );
}
