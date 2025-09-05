import { useState } from "react";
import { Heart, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface OutfitPostProps {
  post: {
    id: string;
    imageUrl: string;
    caption?: string;
    timeOfDay: "day" | "night";
    createdAt: string;
    user?: {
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

export default function OutfitPostSimple({ post }: OutfitPostProps) {
  const [isLiked, setIsLiked] = useState(post.isLiked);
  const [likeCount, setLikeCount] = useState(post.likeCount);
  const [showComments, setShowComments] = useState(false);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikeCount(isLiked ? likeCount - 1 : likeCount + 1);
  };

  return (
    <div className="relative w-full h-screen overflow-hidden group cursor-pointer">
      <div className="relative w-full h-full">
        <img 
          src={post.imageUrl} 
          alt={post.caption || "Outfit post"} 
          className="w-full h-full object-cover cursor-pointer select-none"
          data-testid={`img-post-${post.id}`}
        />
        
        <div className="absolute bottom-3 right-3 z-10 flex flex-col gap-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleLike}
            className={cn(
              "h-auto p-1 transition-colors",
              isLiked ? "text-red-400" : "text-white hover:text-red-400"
            )}
            data-testid={`button-like-${post.id}`}
          >
            <Heart 
              className={cn(
                "w-6 h-6 transition-all duration-200",
                isLiked ? "fill-red-400 scale-110" : "hover:scale-110"
              )} 
            />
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowComments(!showComments)}
            className="h-auto p-1 text-white hover:text-blue-400 transition-colors"
            data-testid={`button-comment-${post.id}`}
          >
            <MessageCircle className="w-5 h-5 hover:scale-110 transition-transform" />
          </Button>
        </div>
        
        {showComments && (
          <div className="absolute bottom-16 left-4 right-4 bg-black/50 rounded-lg p-3">
            <p className="text-white text-sm">Comments section</p>
          </div>
        )}
      </div>
    </div>
  );
}