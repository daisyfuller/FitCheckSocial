import { Button } from "@/components/ui/button";
import { Home, Search, Plus, Users, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import CreatePostModal from "./create-post-modal";

interface BottomNavigationProps {
  currentPage: "home" | "discover" | "friends" | "profile";
}

export default function BottomNavigation({ currentPage }: BottomNavigationProps) {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const handleNavigation = (page: string) => {
    switch (page) {
      case "home":
        window.location.href = "/";
        break;
      case "discover":
        window.location.href = "/discover";
        break;
      case "friends":
        window.location.href = "/friends";
        break;
      case "profile":
        window.location.href = "/profile";
        break;
    }
  };

  return (
    <>
      <nav className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto border-t border-border z-40" style={{backgroundColor: '#FFFEF8'}}>
        <div className="flex justify-around py-2">
          <Button
            variant="ghost"
            className="flex flex-col items-center py-2 px-4 h-auto"
            onClick={() => handleNavigation("home")}
            data-testid="nav-home"
          >
            <Home className={cn(
              "w-5 h-5 mb-1",
              currentPage === "home" ? "text-primary" : "text-muted-foreground"
            )} />
            <span className={cn(
              "text-xs",
              currentPage === "home" ? "text-primary font-medium" : "text-muted-foreground"
            )}>
              Feed
            </span>
          </Button>
          
          <Button
            variant="ghost"
            className="flex flex-col items-center py-2 px-4 h-auto"
            onClick={() => handleNavigation("discover")}
            data-testid="nav-discover"
          >
            <Search className={cn(
              "w-5 h-5 mb-1",
              currentPage === "discover" ? "text-primary" : "text-muted-foreground"
            )} />
            <span className={cn(
              "text-xs",
              currentPage === "discover" ? "text-primary font-medium" : "text-muted-foreground"
            )}>
              Discover
            </span>
          </Button>
          
          <Button
            variant="ghost"
            className="flex flex-col items-center py-2 px-4 h-auto relative"
            onClick={() => setIsCreateModalOpen(true)}
            data-testid="nav-create"
          >
            <div className="w-10 h-10 bg-[#FCACD7] rounded-full flex items-center justify-center mb-1">
              <Plus className="w-5 h-5 text-white" />
            </div>
          </Button>
          
          <Button
            variant="ghost"
            className="flex flex-col items-center py-2 px-4 h-auto"
            onClick={() => handleNavigation("friends")}
            data-testid="nav-friends"
          >
            <Users className={cn(
              "w-5 h-5 mb-1",
              currentPage === "friends" ? "text-primary" : "text-[hsl(var(--navy-blue))]"
            )} />
            <span className={cn(
              "text-xs",
              currentPage === "friends" ? "text-primary font-medium" : "text-[hsl(var(--navy-blue))]"
            )}>
              Friends
            </span>
          </Button>
          
          <Button
            variant="ghost"
            className="flex flex-col items-center py-2 px-4 h-auto"
            onClick={() => handleNavigation("profile")}
            data-testid="nav-profile"
          >
            <User className={cn(
              "w-5 h-5 mb-1",
              currentPage === "profile" ? "text-primary" : "text-muted-foreground"
            )} />
            <span className={cn(
              "text-xs",
              currentPage === "profile" ? "text-primary font-medium" : "text-muted-foreground"
            )}>
              Profile
            </span>
          </Button>
        </div>
      </nav>

      <CreatePostModal 
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
      />
    </>
  );
}
