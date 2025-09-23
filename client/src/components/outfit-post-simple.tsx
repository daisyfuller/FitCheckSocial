import { useState } from "react";
import { Heart, MessageCircle, Shirt, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useLocation } from "wouter";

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
  const [showBrandTagger, setShowBrandTagger] = useState(false);
  const [, setLocation] = useLocation();

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikeCount(isLiked ? likeCount - 1 : likeCount + 1);
  };

  const handleProfileClick = () => {
    if (post.user?.id) {
      setLocation(`/profile/${post.user.id}`);
    }
  };

  return (
    <div className="flex justify-center p-4">
      <div className="relative w-full max-w-md aspect-[4/5] overflow-hidden rounded-3xl shadow-lg group cursor-pointer">
        <img 
          src={post.imageUrl} 
          alt={post.caption || "Outfit post"} 
          className="w-full h-full object-cover cursor-pointer select-none"
          data-testid={`img-post-${post.id}`}
        />
        
        {/* Profile indicator overlay at top */}
        <div className="absolute top-3 left-3 z-10 flex items-center gap-2 bg-black/20 backdrop-blur-sm rounded-full px-3 py-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleProfileClick}
            className="h-auto p-0 hover:bg-transparent"
            data-testid={`button-profile-${post.id}`}
          >
            <img 
              src={post.user?.profileImageUrl || `https://images.unsplash.com/photo-1494790108755-2616b612b586?w=32`}
              alt={post.user?.username || 'User'}
              className="w-6 h-6 rounded-full object-cover border border-white/50"
            />
            <span className="text-white text-sm font-medium ml-2">{post.user?.username || 'Unknown'}</span>
          </Button>
        </div>
        
        {/* Action buttons on the right */}
        <div className="absolute bottom-16 right-3 z-10 flex flex-col gap-3">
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
          
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowBrandTagger(!showBrandTagger)}
            className="h-auto p-1 text-white hover:text-orange-400 transition-colors"
            data-testid={`button-brand-tag-${post.id}`}
          >
            <Shirt className="w-5 h-5 hover:scale-110 transition-transform" />
          </Button>
        </div>
        
        {/* Caption and engagement info at bottom */}
        <div className="absolute bottom-3 left-3 right-16 z-10">
          {/* Engagement stats */}
          <div className="flex items-center gap-4 text-sm text-white mb-2">
            {likeCount > 0 && (
              <span data-testid={`text-likes-${post.id}`}>
                <strong>{likeCount}</strong> {likeCount === 1 ? 'like' : 'likes'}
              </span>
            )}
            {post.commentCount > 0 && (
              <span data-testid={`text-comments-${post.id}`}>
                <strong>{post.commentCount}</strong> {post.commentCount === 1 ? 'comment' : 'comments'}
              </span>
            )}
          </div>
          
          {/* Caption */}
          {post.caption && (
            <div className="bg-black/20 backdrop-blur-sm rounded-lg px-3 py-2 max-w-sm">
              <p className="text-white text-sm leading-relaxed" data-testid={`text-caption-${post.id}`}>
                <span className="font-semibold">{post.user?.username || 'Unknown'}</span>{' '}
                {post.caption}
              </p>
            </div>
          )}
        </div>
        
        {/* Brand tagger overlay */}
        {showBrandTagger && (
          <div className="absolute bottom-12 left-3 right-3 bg-black/50 backdrop-blur-sm rounded-lg p-3">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-white font-medium text-sm">Tag brands in this outfit</h4>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowBrandTagger(false)}
                className="text-white hover:text-gray-300 p-1"
              >
                ×
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {['Urban Outfitters', 'Zara', 'H&M', 'Thrift'].map((brand) => (
                <Button
                  key={brand}
                  variant="outline"
                  size="sm"
                  className="text-xs bg-white/20 border-white/30 text-white hover:bg-white/30"
                  data-testid={`button-brand-${brand.toLowerCase().replace(' ', '-')}`}
                >
                  {brand}
                </Button>
              ))}
            </div>
          </div>
        )}
        
        {showComments && (
          <div className="absolute bottom-12 left-3 right-3 bg-black/50 backdrop-blur-sm rounded-lg p-3">
            <p className="text-white text-sm">Comments section</p>
          </div>
        )}
      </div>
    </div>
  );
}