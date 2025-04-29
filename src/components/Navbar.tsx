import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { 
  Bell, 
  LogOut,
  Menu, 
  X,
  ChevronDown
} from "lucide-react";
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { mockNotifications } from "@/utils/mockData";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  const unreadNotifications = mockNotifications.filter(n => !n.read);

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-2">
          <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[240px] sm:w-[300px]">
              <SheetHeader>
                <SheetTitle className="text-left">
                  <div className="flex items-center space-x-2">
                    <img 
                      src="/lovable-uploads/eb017054-3fd0-4935-a712-f04fe7c21fc0.png" 
                      alt="BUK Logo" 
                      className="h-8 w-auto"
                    />
                    <span className="font-medium">BUK Companion App</span>
                  </div>
                </SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-4 mt-8">
                <a href="/dashboard" className="flex items-center gap-2 px-2 py-1 rounded-md hover:bg-muted">
                  Dashboard
                </a>
                {user?.role === 'student' && (
                  <>
                    <a href="#" className="flex items-center gap-2 px-2 py-1 rounded-md hover:bg-muted">
                      Courses
                    </a>
                    <a href="#" className="flex items-center gap-2 px-2 py-1 rounded-md hover:bg-muted">
                      Results
                    </a>
                    <a href="#" className="flex items-center gap-2 px-2 py-1 rounded-md hover:bg-muted">
                      Payments
                    </a>
                    <a href="#" className="flex items-center gap-2 px-2 py-1 rounded-md hover:bg-muted">
                      Timetable
                    </a>
                  </>
                )}
                {user?.role === 'teacher' && (
                  <>
                    <a href="#" className="flex items-center gap-2 px-2 py-1 rounded-md hover:bg-muted">
                      My Courses
                    </a>
                    <a href="#" className="flex items-center gap-2 px-2 py-1 rounded-md hover:bg-muted">
                      Results Upload
                    </a>
                    <a href="#" className="flex items-center gap-2 px-2 py-1 rounded-md hover:bg-muted">
                      Attendance
                    </a>
                    <a href="#" className="flex items-center gap-2 px-2 py-1 rounded-md hover:bg-muted">
                      Materials
                    </a>
                  </>
                )}
                {user?.role === 'admin' && (
                  <>
                    <a href="#" className="flex items-center gap-2 px-2 py-1 rounded-md hover:bg-muted">
                      User Management
                    </a>
                    <a href="#" className="flex items-center gap-2 px-2 py-1 rounded-md hover:bg-muted">
                      Announcements
                    </a>
                    <a href="#" className="flex items-center gap-2 px-2 py-1 rounded-md hover:bg-muted">
                      Analytics
                    </a>
                    <a href="#" className="flex items-center gap-2 px-2 py-1 rounded-md hover:bg-muted">
                      Settings
                    </a>
                  </>
                )}
              </nav>
              <div className="absolute bottom-4 left-4">
                <Button variant="outline" onClick={handleLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </Button>
              </div>
            </SheetContent>
          </Sheet>
          <div className="flex items-center gap-2">
            <img 
              src="/lovable-uploads/eb017054-3fd0-4935-a712-f04fe7c21fc0.png" 
              alt="BUK Logo" 
              className="h-8 w-auto hidden sm:block"
            />
            <span className="font-medium text-buk-blue text-xl">BUK Companion App</span>
          </div>
        </div>
        <nav className="hidden md:flex items-center gap-6">
          <a href="/dashboard" className="text-sm font-medium hover:text-primary">
            Dashboard
          </a>
          {user?.role === 'student' && (
            <>
              <a href="#" className="text-sm font-medium hover:text-primary">
                Courses
              </a>
              <a href="#" className="text-sm font-medium hover:text-primary">
                Results
              </a>
              <a href="#" className="text-sm font-medium hover:text-primary">
                Payments
              </a>
              <a href="#" className="text-sm font-medium hover:text-primary">
                Timetable
              </a>
            </>
          )}
          {user?.role === 'teacher' && (
            <>
              <a href="#" className="text-sm font-medium hover:text-primary">
                My Courses
              </a>
              <a href="#" className="text-sm font-medium hover:text-primary">
                Results Upload
              </a>
              <a href="#" className="text-sm font-medium hover:text-primary">
                Attendance
              </a>
              <a href="#" className="text-sm font-medium hover:text-primary">
                Materials
              </a>
            </>
          )}
          {user?.role === 'admin' && (
            <>
              <a href="#" className="text-sm font-medium hover:text-primary">
                User Management
              </a>
              <a href="#" className="text-sm font-medium hover:text-primary">
                Announcements
              </a>
              <a href="#" className="text-sm font-medium hover:text-primary">
                Analytics
              </a>
              <a href="#" className="text-sm font-medium hover:text-primary">
                Settings
              </a>
            </>
          )}
        </nav>
        <div className="flex items-center gap-2">
          {user && (
            <>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="relative">
                    <Bell className="h-5 w-5" />
                    {unreadNotifications.length > 0 && (
                      <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-500"></span>
                    )}
                    <span className="sr-only">Notifications</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-80">
                  <DropdownMenuLabel>Notifications</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuGroup className="max-h-80 overflow-auto">
                    {mockNotifications.length > 0 ? (
                      mockNotifications.map((notification) => (
                        <DropdownMenuItem key={notification.id} className="cursor-pointer">
                          <div className="flex flex-col gap-1">
                            <div className="flex items-center justify-between">
                              <span className="font-medium">{notification.title}</span>
                              <span className="text-xs text-muted-foreground">{notification.date}</span>
                            </div>
                            <p className="text-sm text-muted-foreground">{notification.message}</p>
                          </div>
                        </DropdownMenuItem>
                      ))
                    ) : (
                      <div className="px-2 py-4 text-center text-muted-foreground">
                        No notifications
                      </div>
                    )}
                  </DropdownMenuGroup>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="cursor-pointer justify-center">
                    View all notifications
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-8 flex items-center gap-2">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={user.avatar} alt={user.name} />
                      <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                    </Avatar>
                    <span className="hidden md:inline text-sm font-medium">{user.name}</span>
                    <ChevronDown className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">{user.name}</p>
                      <p className="text-xs leading-none text-muted-foreground">
                        {user.email}
                      </p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuGroup>
                    <DropdownMenuItem>
                      Profile
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      Settings
                    </DropdownMenuItem>
                  </DropdownMenuGroup>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="text-red-500">
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Log out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
