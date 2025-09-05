import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { useParams } from "wouter";
import { isUnauthorizedError } from "@/lib/authUtils";
import UserProfileSection from "@/components/user-profile-section";
import MasonryGrid from "@/components/ui/masonry-grid";
import OutfitPostSimple from "@/components/outfit-post-simple";
import BottomNavigation from "@/components/bottom-navigation";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function Profile() {
  const { toast } = useToast();
  const { user: currentUser, isLoading: authLoading } = useAuth();
  const { userId } = useParams();
  
  // If no userId provided, show current user's profile
  const profileUserId = userId || (currentUser as any)?.id || '';
  const isOwnProfile = !userId || userId === (currentUser as any)?.id;

  const { data: profileUser, isLoading: profileLoading } = useQuery({
    queryKey: [`/api/auth/user`],
    enabled: isOwnProfile,
    retry: false,
  });

  const { data: posts, isLoading: postsLoading } = useQuery({
    queryKey: [`/api/posts/user/${profileUserId}`],
    enabled: !!profileUserId,
    retry: false,
  });

  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: [`/api/users/${profileUserId}/stats`],
    enabled: !!profileUserId,
    retry: false,
  });

  useEffect(() => {
    if (!authLoading && !currentUser) {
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
  }, [currentUser, authLoading, toast]);

  if (authLoading || !currentUser) {
    return (
      <div className="app-container">
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center animate-pulse-glow">
            <p className="text-muted-foreground text-bubble">loading profile...</p>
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

  const displayUser = isOwnProfile ? (profileUser || currentUser) : null;

  return (
    <div className="app-container">
      {/* Enhanced Header */}
      <header className="header-primary px-4 py-2 sticky top-0 z-50 border-b border-white/20">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            {!isOwnProfile && (
              <Button
                variant="ghost"
                size="sm"
                className="nav-item text-white/80 hover:text-white hover:bg-white/20 rounded-xl p-2 -ml-2"
                onClick={() => window.history.back()}
                data-testid="button-back"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
            )}
            <div>
              <div className="flex items-center">
                <img src="/fit.png" alt="Fit Logo" className="w-[85px] h-[85px] -mr-2" />
                <h1 className="text-3xl font-bold tracking-tight text-chunky">
                  fit<span className="text-[#FCACD7]">check</span>
                </h1>
              </div>
              <p className="text-white/70 text-xs font-cyber tracking-wider">STYLE ARCHIVE</p>
            </div>
          </div>
          {isOwnProfile && (
            <Button
              variant="ghost"
              size="sm"
              className="nav-item text-white/80 hover:text-white hover:bg-white/20 rounded-xl px-4 py-2"
              onClick={() => window.location.href = '/api/logout'}
              data-testid="button-logout"
            >
              <span className="text-bubble">logout</span>
            </Button>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="pb-20">
        {/* User Profile Section */}
        {profileLoading ? (
          <section className="p-4 border-b border-border" style={{backgroundColor: '#FFFEF8'}}>
            <div className="flex items-center space-x-4 mb-4">
              <Skeleton className="w-20 h-20 rounded-full" />
              <div className="flex-1">
                <Skeleton className="w-32 h-6 mb-2" />
                <Skeleton className="w-48 h-4 mb-2" />
                <div className="flex gap-2">
                  <Skeleton className="w-16 h-6 rounded-full" />
                  <Skeleton className="w-20 h-6 rounded-full" />
                </div>
              </div>
            </div>
          </section>
        ) : displayUser ? (
          <UserProfileSection 
            user={{ id: (displayUser as any)?.id || '', ...displayUser }} 
            stats={stats as { postsCount: number; followersCount: number; followingCount: number; likesCount: number; } | undefined}
            isOwnProfile={isOwnProfile}
          />
        ) : null}

        {/* Outfit Grid */}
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
            <div className="text-center py-12">
              <h3 className="font-bold text-lg font-display mb-2">
                {isOwnProfile ? "No fits shared yet!" : "No posts yet"}
              </h3>
              <p className="text-muted-foreground text-sm mb-4">
                {isOwnProfile 
                  ? "Start building your style collage" 
                  : "This user hasn't shared any fits yet"
                }
              </p>
              {isOwnProfile && (
                <Button 
                  className="bg-[#FCACD7] hover:bg-[#FCACD7]/90 text-white font-display"
                  data-testid="button-create-first-post"
                >
                  Share Your First Fit
                </Button>
              )}
            </div>
          ) : (
            <MasonryGrid>
              {Array.isArray(posts) ? posts.map((post: any) => (
                <OutfitPostSimple key={post.id} post={post} />
              )) : null}
            </MasonryGrid>
          )}
        </section>
      </main>

      <BottomNavigation currentPage="profile" />
    </div>
  );
}
