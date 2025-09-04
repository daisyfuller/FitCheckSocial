import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Heart, MessageCircle, Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { apiRequest } from "@/lib/queryClient";
import { cn } from "@/lib/utils";

interface OutfitPostProps {
  post: {
    id: string;
    imageUrl: string;
    caption?: string;
    timeOfDay: "day" | "night";
    createdAt: string;
    user: {
      id: string;
      username: string;
      profileImageUrl?: string;
    };
    likeCount: number;
    commentCount: number;
    isLiked: boolean;
  };
}

export default function OutfitPost({ post }: OutfitPostProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isLiked, setIsLiked] = useState(post.isLiked);
  const [likeCount, setLikeCount] = useState(post.likeCount);

  const likeMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest("POST", `/api/posts/${post.id}/like`);
      return response.json();
    },
    onSuccess: (data) => {
      setIsLiked(data.liked);
      setLikeCount(data.likeCount);
      queryClient.invalidateQueries({ queryKey: ["/api/posts/feed"] });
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
        description: "Failed to update like",
        variant: "destructive",
      });
    },
  });

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

  return (
    <div className="masonry-item rounded-lg overflow-hidden shadow-sm border border-border" style={{backgroundColor: '#FFFEF8'}}>
      <div className="relative">
        <img 
          src={post.imageUrl} 
          alt={post.caption || "Outfit post"} 
          className="w-full h-auto object-cover"
          data-testid={`img-post-${post.id}`}
        />
        
        {/* Day/Night Badge */}
        <div className={cn(
          "absolute top-2 left-2 px-2 py-1 rounded-full text-xs font-semibold flex items-center gap-1",
          post.timeOfDay === "day" ? "day-badge" : "night-badge"
        )}>
          {post.timeOfDay === "day" ? (
            <>
              <Sun className="w-3 h-3" />
              Day
            </>
          ) : (
            <>
              <Moon className="w-3 h-3" />
              Night
            </>
          )}
        </div>
      </div>
      
      <div className="p-3">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-muted-foreground" data-testid={`text-date-${post.id}`}>
            {formatDate(post.createdAt)}
          </span>
          <div className="flex items-center space-x-3 text-muted-foreground">
            <Button
              variant="ghost"
              size="sm"
              className="h-auto p-0 hover:bg-transparent"
              onClick={() => likeMutation.mutate()}
              disabled={likeMutation.isPending}
              data-testid={`button-like-${post.id}`}
            >
              <div className="flex items-center space-x-1">
                <Heart 
                  className={cn(
                    "w-4 h-4 transition-colors",
                    isLiked ? "fill-primary text-primary" : "text-muted-foreground"
                  )} 
                />
                <span className="text-xs" data-testid={`text-likes-${post.id}`}>
                  {likeCount}
                </span>
              </div>
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="h-auto p-0 hover:bg-transparent"
              data-testid={`button-comment-${post.id}`}
            >
              <div className="flex items-center space-x-1">
                <MessageCircle className="w-4 h-4" />
                <span className="text-xs" data-testid={`text-comments-${post.id}`}>
                  {post.commentCount}
                </span>
              </div>
            </Button>
          </div>
        </div>
        {post.caption && (
          <p className="text-sm" data-testid={`text-caption-${post.id}`}>
            {post.caption}
          </p>
        )}
      </div>
    </div>
  );
}
