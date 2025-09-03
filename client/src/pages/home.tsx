import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { Button } from "@/components/ui/button";
import { Bell, Send } from "lucide-react";
import FitLogo from "@/components/fit-logo";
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
            <FitLogo size="lg" className="mx-auto mb-4 w-16 h-16" />
            <p className="text-muted-foreground">loading your style feed...</p>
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
            <img 
              src="/public-objects/fit-logo.png"
              alt="fit check logo"
              className="w-14 h-14 object-contain"
              style={{maxWidth: '56px', maxHeight: '56px'}}
            />
            <div>
              <h1 className="text-white text-2xl font-bold tracking-tight">fit check</h1>
              <p className="text-white/70 text-xs font-medium tracking-wider">STYLE FEED</p>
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
              <img 
                src="/public-objects/fit-logo.png"
                alt="fit check logo"
                className="w-14 h-14 mx-auto mb-6 animate-pulse-glow object-contain"
                style={{
                  maxWidth: '56px', 
                  maxHeight: '56px',
                  filter: 'brightness(0) saturate(100%) invert(84%) sepia(57%) saturate(4841%) hue-rotate(292deg) brightness(101%) contrast(101%)'
                }}
              />
              <h3 className="text-3xl font-bold mb-3 tracking-tight">no fits yet!</h3>
              <p className="text-muted-foreground text-lg mb-6 max-w-sm mx-auto leading-relaxed">
                be the first to share your style and inspire the community
              </p>
              <Button 
                className="btn-primary text-primary-foreground font-semibold px-8 py-3 text-lg rounded-2xl shadow-glow"
                data-testid="button-create-first-post"
              >
                share your first fit
              </Button>
              <div className="mt-8 flex justify-center space-x-4">
                <div className="glass-card px-4 py-2 rounded-xl">
                  <p className="text-sm font-medium text-primary">day fits</p>
                </div>
                <div className="glass-card px-4 py-2 rounded-xl">
                  <p className="text-sm font-medium text-secondary">night looks</p>
                </div>
                <div className="glass-card px-4 py-2 rounded-xl">
                  <p className="text-sm font-medium text-accent">style inspo</p>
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
