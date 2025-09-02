import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { useParams } from "wouter";
import { isUnauthorizedError } from "@/lib/authUtils";
import UserProfileSection from "@/components/user-profile-section";
import MasonryGrid from "@/components/ui/masonry-grid";
import OutfitPost from "@/components/outfit-post";
import BottomNavigation from "@/components/bottom-navigation";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function Profile() {
  const { toast } = useToast();
  const { user: currentUser, isLoading: authLoading } = useAuth();
  const { userId } = useParams();
  
  // If no userId provided, show current user's profile
  const profileUserId = userId || currentUser?.id;
  const isOwnProfile = !userId || userId === currentUser?.id;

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
        <div className="min-h-screen bg-background">
          <div className="flex items-center justify-center min-h-screen">
            <div className="text-center">
              <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-lg font-display">✓</span>
              </div>
              <p className="text-muted-foreground">Loading profile...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const displayUser = isOwnProfile ? (profileUser || currentUser) : null;

  return (
    <div className="app-container">
      {/* Header */}
      <header className="bg-primary px-4 py-3 sticky top-0 z-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            {!isOwnProfile && (
              <Button
                variant="ghost"
                size="sm"
                className="text-white/80 hover:text-white hover:bg-white/10 -ml-2"
                onClick={() => window.history.back()}
                data-testid="button-back"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
            )}
            <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
              <span className="text-primary font-bold text-lg font-display">✓</span>
            </div>
            <h1 className="text-white font-bold text-xl font-display">
              {isOwnProfile ? "Your Profile" : "Profile"}
            </h1>
          </div>
          {isOwnProfile && (
            <Button
              variant="ghost"
              size="sm"
              className="text-white/80 hover:text-white hover:bg-white/10"
              onClick={() => window.location.href = '/api/logout'}
              data-testid="button-logout"
            >
              Logout
            </Button>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="pb-20">
        {/* User Profile Section */}
        {profileLoading ? (
          <section className="bg-white p-4 border-b border-border">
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
            user={displayUser} 
            stats={stats}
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
          ) : posts?.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📸</span>
              </div>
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
                  className="bg-primary hover:bg-primary/90 text-primary-foreground font-display"
                  data-testid="button-create-first-post"
                >
                  Share Your First Fit ✨
                </Button>
              )}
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

      <BottomNavigation currentPage="profile" />
    </div>
  );
}
