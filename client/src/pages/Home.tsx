import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useQuery } from "@tanstack/react-query";
import { isUnauthorizedError } from "@/lib/authUtils";
import BottomNavigation from "@/components/BottomNavigation";
import MasonryGrid from "@/components/MasonryGrid";
import { Button } from "@/components/ui/button";
import { Bell, Send } from "lucide-react";

export default function Home() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading } = useAuth();

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, isLoading, toast]);

  const { data: outfits, isLoading: outfitsLoading, error } = useQuery({
    queryKey: ["/api/outfits"],
    retry: false,
  });

  useEffect(() => {
    if (error && isUnauthorizedError(error as Error)) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [error, toast]);

  if (isLoading) {
    return (
      <div className="app-container">
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="w-16 h-16 bg-primary rounded-full animate-pulse mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading your fits...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      {/* Header */}
      <header className="bg-primary px-4 py-3 sticky top-0 z-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
              <span className="text-primary font-bold text-lg font-display">✓</span>
            </div>
            <h1 className="text-white font-bold text-xl font-display">fit check</h1>
          </div>
          <div className="flex items-center space-x-3">
            <Button 
              variant="ghost" 
              size="icon" 
              className="text-white/80 hover:text-white hover:bg-white/10"
              data-testid="button-notifications"
            >
              <Bell className="h-5 w-5" />
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              className="text-white/80 hover:text-white hover:bg-white/10"
              data-testid="button-messages"
            >
              <Send className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pb-20">
        {outfitsLoading ? (
          <div className="p-4">
            <div className="masonry-grid">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="masonry-item">
                  <div className="bg-white rounded-lg overflow-hidden shadow-sm border border-border animate-pulse">
                    <div className="aspect-[3/4] bg-muted"></div>
                    <div className="p-3 space-y-2">
                      <div className="h-4 bg-muted rounded w-3/4"></div>
                      <div className="h-3 bg-muted rounded w-1/2"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : !outfits || outfits.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
            <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mb-6">
              <i className="fas fa-camera text-muted-foreground text-2xl"></i>
            </div>
            <h2 className="text-xl font-bold font-display mb-2">No fits to show yet!</h2>
            <p className="text-muted-foreground mb-6">Start sharing your daily outfits to build your style collage</p>
            <Button 
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-display font-semibold"
              data-testid="button-create-first-post"
            >
              Share Your First Fit ✨
            </Button>
          </div>
        ) : (
          <div className="p-4">
            <MasonryGrid outfits={outfits} />
          </div>
        )}
      </main>

      <BottomNavigation currentPage="feed" />
    </div>
  );
}
