import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Bell, Send, Camera } from "lucide-react";
import MasonryGrid from "@/components/ui/masonry-grid";
import OutfitPost from "@/components/outfit-post";
import BottomNavigation from "@/components/bottom-navigation";
import { Skeleton } from "@/components/ui/skeleton";
import { ObjectUploader } from "@/components/ObjectUploader";

export default function Home() {
  const { toast } = useToast();
  const { user, isLoading: authLoading } = useAuth();
  const queryClient = useQueryClient();

  const { data: posts, isLoading: postsLoading } = useQuery({
    queryKey: ["/api/posts/feed"],
    retry: false,
  });

  const createPostMutation = useMutation({
    mutationFn: async (postData: any) => {
      return apiRequest("/api/posts", {
        method: "POST",
        body: JSON.stringify(postData),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/posts/feed"] });
      toast({
        title: "Success!",
        description: "Your outfit has been shared",
      });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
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
      toast({
        title: "Error",
        description: "Failed to share your outfit",
        variant: "destructive",
      });
    },
  });

  const handleUploadComplete = async (objectPath: string) => {
    // Create the post with the uploaded image
    createPostMutation.mutate({
      imageUrl: objectPath,
      caption: "Check out my fit!",
      timeOfDay: "afternoon"
    });
  };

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
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <img src="/fit.png" alt="Fit Logo" className="w-20 h-20 -mr-1" />
              <div className="text-4xl font-bold">
                fit<span className="text-[#FCACD7]">check</span>
              </div>
            </div>
            <p className="text-muted-foreground">loading your style feed...</p>
            <div className="mt-4 flex justify-center space-x-1">
              <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-[hsl(var(--baby-pink))] rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
              <div className="w-2 h-2 bg-[hsl(var(--navy-blue))] rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      {/* Enhanced Header */}
      <header className="bg-background px-4 py-2 sticky top-0 z-50 border-b">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <img src="/fit.png" alt="Fit Logo" className="w-[85px] h-[85px] -mr-2" />
            <h1 className="text-3xl font-bold tracking-tight text-chunky">
              fit<span className="text-[#FCACD7]">check</span>
            </h1>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              className="hover:bg-muted rounded-lg"
              data-testid="button-notifications"
            >
              <Bell className="w-5 h-5 text-[hsl(var(--baby-pink))]" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="hover:bg-muted rounded-lg"
              data-testid="button-messages"
            >
              <Send className="w-5 h-5 text-[hsl(var(--navy-blue))]" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pb-16">
        {/* Feed */}
        <section className="px-4 pt-1 pb-4">
          {postsLoading ? (
            <div className="grid grid-cols-2 gap-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="space-y-3">
                  <Skeleton className="w-full h-64 rounded-lg" />
                  <Skeleton className="w-3/4 h-4" />
                  <Skeleton className="w-1/2 h-3" />
                </div>
              ))}
            </div>
          ) : Array.isArray(posts) && posts.length === 0 ? (
            <div className="text-center pt-1 pb-4">
              <div className="mx-auto -mb-10 flex flex-col items-center justify-center">
                <img src="/fit.png" alt="Fit Logo" className="w-[480px] h-[480px]" />
              </div>
              <h3 className="text-2xl font-bold mb-4 tracking-tight text-chunky">no fits yet!</h3>
              <p className="text-muted-foreground mb-6 max-w-sm mx-auto leading-relaxed">
                be the first to share your style and inspire the community
              </p>
              <div className="flex flex-col space-y-3">
                <Button
                  onClick={async () => {
                    try {
                      const response = await fetch('/api/create-sample-posts', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' }
                      });
                      if (response.ok) {
                        window.location.reload();
                      }
                    } catch (error) {
                      console.error('Failed to create sample posts:', error);
                    }
                  }}
                  className="bg-blue-500 hover:bg-blue-600 text-white"
                >
                  🎭 Add Sample Posts
                </Button>
                <ObjectUploader
                  onComplete={handleUploadComplete}
                  buttonClassName="bg-[#FCACD7] text-white font-semibold px-8 py-3 hover:bg-[#FCACD7]/90"
                >
                <Camera className="w-5 h-5 mr-2" />
                share your first fit
              </ObjectUploader>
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
