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
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center animate-pulse-glow">
            <div className="logo-container w-16 h-16 rounded-3xl flex items-center justify-center mx-auto mb-4 shadow-glow">
              <span className="text-white font-bold text-2xl font-display">✓</span>
            </div>
            <p className="text-muted-foreground font-display font-medium">Loading your style feed...</p>
            <div className="mt-4 flex justify-center space-x-1">
              <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-secondary rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
              <div className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      {/* Enhanced Header */}
      <header className="header-primary px-4 py-4 sticky top-0 z-50 border-b border-white/20">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-primary font-bold text-xl font-display">✓</span>
            </div>
            <div>
              <h1 className="text-white font-bold text-xl font-display text-glow-pink">fit check</h1>
              <p className="text-white/70 text-xs font-cyber tracking-wider">STYLE FEED</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              className="nav-item text-white/80 hover:text-white hover:bg-white/20 rounded-xl p-2 transition-all duration-300"
              data-testid="button-notifications"
            >
              <Bell className="w-5 h-5" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="nav-item text-white/80 hover:text-white hover:bg-white/20 rounded-xl p-2 transition-all duration-300"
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
          ) : Array.isArray(posts) && posts.length === 0 ? (
            <div className="text-center py-16">
              <div className="glass-card w-24 h-24 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-glow animate-pulse-glow">
                <span className="text-4xl">📸</span>
              </div>
              <h3 className="font-bold text-2xl font-display mb-3 gradient-text">No fits yet!</h3>
              <p className="text-muted-foreground text-lg mb-6 max-w-sm mx-auto leading-relaxed">
                Be the first to share your style and inspire the community
              </p>
              <Button 
                className="btn-primary text-primary-foreground font-display px-8 py-3 text-lg rounded-2xl shadow-glow"
                data-testid="button-create-first-post"
              >
                <span className="mr-2">📱</span>
                Share Your First Fit ✨
              </Button>
              <div className="mt-8 flex justify-center space-x-4">
                <div className="glass-card px-4 py-2 rounded-xl">
                  <p className="text-sm font-medium text-primary">Day fits</p>
                </div>
                <div className="glass-card px-4 py-2 rounded-xl">
                  <p className="text-sm font-medium text-secondary">Night looks</p>
                </div>
                <div className="glass-card px-4 py-2 rounded-xl">
                  <p className="text-sm font-medium text-accent">Style inspo</p>
                </div>
              </div>
            </div>
          ) : Array.isArray(posts) ? (
            <MasonryGrid>
              {posts.map((post: any) => (
                <OutfitPost key={post.id} post={post} />
              ))}
            </MasonryGrid>
          ) : null}
        </section>
      </main>

      <BottomNavigation currentPage="home" />
    </div>
  );
}
