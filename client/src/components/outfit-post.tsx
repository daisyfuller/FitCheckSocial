import { useState, useRef } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Heart, MessageCircle, Sun, Moon, Bookmark, MoreHorizontal } from "lucide-react";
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
    isSaved?: boolean;
  };
}

export default function OutfitPost({ post }: OutfitPostProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isLiked, setIsLiked] = useState(post.isLiked);
  const [likeCount, setLikeCount] = useState(post.likeCount);
  const [isSaved, setIsSaved] = useState(post.isSaved || false);
  const [showComments, setShowComments] = useState(false);
  const [showHeartAnimation, setShowHeartAnimation] = useState(false);
  const lastTapRef = useRef<number>(0);
  const tapTimeoutRef = useRef<NodeJS.Timeout>();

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

  const saveMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest("POST", `/api/posts/${post.id}/save`);
      return response.json();
    },
    onSuccess: (data) => {
      setIsSaved(data.saved);
      toast({
        title: data.saved ? "Saved!" : "Removed from saves",
        description: data.saved ? "Added to your saved posts" : "Removed from saved posts",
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
        description: "Failed to save post",
        variant: "destructive",
      });
    },
  });

  const handleImageTap = () => {
    const now = Date.now();
    const timeSinceLastTap = now - lastTapRef.current;
    
    if (timeSinceLastTap < 300) {
      // Double tap detected
      if (tapTimeoutRef.current) {
        clearTimeout(tapTimeoutRef.current);
      }
      
      // Trigger like and animation
      if (!isLiked) {
        likeMutation.mutate();
      }
      setShowHeartAnimation(true);
      setTimeout(() => setShowHeartAnimation(false), 1000);
    } else {
      // Single tap - wait to see if there's a second tap
      tapTimeoutRef.current = setTimeout(() => {
        // Single tap action (could expand image, show details, etc.)
      }, 300);
    }
    
    lastTapRef.current = now;
  };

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
          className="w-full h-auto object-cover cursor-pointer select-none"
          onClick={handleImageTap}
          data-testid={`img-post-${post.id}`}
        />
        
        {/* Double-tap Heart Animation */}
        {showHeartAnimation && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <Heart className="w-16 h-16 fill-white text-white animate-ping opacity-80" />
          </div>
        )}
        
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

        {/* Save Button */}
        <Button
          variant="ghost"
          size="sm"
          className="absolute top-2 right-2 h-auto p-1.5 bg-black/20 hover:bg-black/40 rounded-full backdrop-blur-sm"
          onClick={() => saveMutation.mutate()}
          disabled={saveMutation.isPending}
          data-testid={`button-save-${post.id}`}
        >
          <Bookmark 
            className={cn(
              "w-4 h-4 transition-colors",
              isSaved ? "fill-white text-white" : "text-white"
            )} 
          />
        </Button>
      </div>
      
      <div className="p-3">
        {/* User Info */}
        <div className="flex items-center space-x-2 mb-3">
          <img 
            src={post.user.profileImageUrl || `https://images.unsplash.com/photo-1494790108755-2616b612b586?w=40`}
            alt={post.user.username}
            className="w-8 h-8 rounded-full object-cover"
          />
          <div className="flex-1">
            <p className="text-sm font-semibold text-chunky">{post.user.username}</p>
            <p className="text-xs text-muted-foreground">{formatDate(post.createdAt)}</p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="h-auto p-1"
            data-testid={`button-options-${post.id}`}
          >
            <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
          </Button>
        </div>

        {/* Caption */}
        {post.caption && (
          <p className="text-sm mb-3 leading-relaxed" data-testid={`text-caption-${post.id}`}>
            {post.caption}
          </p>
        )}

        {/* Action Buttons */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="sm"
              className="h-auto p-0 hover:bg-transparent group"
              onClick={() => likeMutation.mutate()}
              disabled={likeMutation.isPending}
              data-testid={`button-like-${post.id}`}
            >
              <div className="flex items-center space-x-1">
                <Heart 
                  className={cn(
                    "w-5 h-5 transition-all duration-200 group-hover:scale-110",
                    isLiked ? "fill-[#FCACD7] text-[#FCACD7]" : "text-muted-foreground group-hover:text-[#FCACD7]"
                  )} 
                />
                <span className="text-sm font-medium" data-testid={`text-likes-${post.id}`}>
                  {likeCount}
                </span>
              </div>
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              className="h-auto p-0 hover:bg-transparent group"
              onClick={() => setShowComments(!showComments)}
              data-testid={`button-comment-${post.id}`}
            >
              <div className="flex items-center space-x-1">
                <MessageCircle className="w-5 h-5 transition-all duration-200 group-hover:scale-110 text-muted-foreground group-hover:text-blue-500" />
                <span className="text-sm font-medium" data-testid={`text-comments-${post.id}`}>
                  {post.commentCount}
                </span>
              </div>
            </Button>
          </div>
          
          <div className="text-xs text-muted-foreground">
            Double tap ❤️ to like
          </div>
        </div>

        {/* Comments Section */}
        {showComments && (
          <div className="mt-3 pt-3 border-t border-border/50">
            <div className="space-y-2 max-h-32 overflow-y-auto">
              {/* Mock comments for demonstration */}
              <div className="flex space-x-2 text-sm">
                <span className="font-semibold text-chunky">sarah_styles:</span>
                <span>Love this look! 😍</span>
              </div>
              <div className="flex space-x-2 text-sm">
                <span className="font-semibold text-chunky">fashion_queen:</span>
                <span>Where did you get that top?</span>
              </div>
            </div>
            <div className="mt-2 flex space-x-2">
              <input 
                type="text" 
                placeholder="Add a comment..."
                className="flex-1 text-sm bg-transparent border-none outline-none placeholder:text-muted-foreground"
              />
              <Button variant="ghost" size="sm" className="text-[#FCACD7] text-sm font-medium">
                Post
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
