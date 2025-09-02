import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { Button } from "@/components/ui/button";
import { Bell, Send } from "lucide-react";
import MasonryGrid from "@/components/ui/masonry-grid";
import OutfitPost from "@/components/outfit-post";
import BottomNavigation from "@/components/bottom-navigation";
import { Skeleton } from "@/components/ui/skeleton";

export default function Home() {
  const { toast } = useToast();
  const { user, isLoading: authLoading } = useAuth();

  const { data: posts, isLoading: postsLoading } = useQuery({
    queryKey: ["/api/posts/feed"],
    retry: false,
  });

  useEffect(() => {
    if (!authLoading && !user) {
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
  }, [user, authLoading, toast]);

  if (authLoading || !user) {
    return (
      <div className="app-container">
        <div className="min-h-screen bg-background">
          <div className="flex items-center justify-center min-h-screen">
            <div className="text-center">
              <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-lg font-display">✓</span>
              </div>
              <p className="text-muted-foreground">Loading your style feed...</p>
            </div>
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
              size="sm"
              className="text-white/80 hover:text-white hover:bg-white/10"
              data-testid="button-notifications"
            >
              <Bell className="w-5 h-5" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="text-white/80 hover:text-white hover:bg-white/10"
              data-testid="button-messages"
            >
              <Send className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pb-20">
        {/* Feed */}
        <section className="p-4">
          {postsLoading ? (
            <div className="masonry-grid">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="masonry-item">
                  <Skeleton className="w-full h-64 rounded-lg mb-3" />
                  <Skeleton className="w-3/4 h-4 mb-2" />
                  <Skeleton className="w-1/2 h-3" />
                </div>
              ))}
            </div>
          ) : posts?.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📸</span>
              </div>
              <h3 className="font-bold text-lg font-display mb-2">No fits yet!</h3>
              <p className="text-muted-foreground text-sm mb-4">
                Be the first to share your style
              </p>
              <Button 
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-display"
                data-testid="button-create-first-post"
              >
                Share Your First Fit ✨
              </Button>
            </div>
          ) : (
            <MasonryGrid>
              {posts?.map((post: any) => (
                <OutfitPost key={post.id} post={post} />
              ))}
            </MasonryGrid>
          )}
        </section>
      </main>

      <BottomNavigation currentPage="home" />
    </div>
  );
}
