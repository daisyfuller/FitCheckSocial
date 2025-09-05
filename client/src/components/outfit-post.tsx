import { useState, useRef, useEffect } from "react";
import { useMutation, useQueryClient, useQuery } from "@tanstack/react-query";
import { Heart, MessageCircle, Sun, Moon, Bookmark, MoreHorizontal, ShoppingCart, Shirt } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { apiRequest } from "@/lib/queryClient";
import { cn } from "@/lib/utils";
import BrandTagModal from "@/components/brand-tag-modal";
import BrandTagger from "@/components/brand-tagger";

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

export default function OutfitPost({ post }: OutfitPostProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch brand tags for this post
  const { data: brandTags, isLoading: brandTagsLoading } = useQuery({
    queryKey: [`/api/posts/${post.id}/brand-tags`],
    retry: false,
  });
  const [isLiked, setIsLiked] = useState(post.isLiked);
  const [likeCount, setLikeCount] = useState(post.likeCount);
  const [isSaved, setIsSaved] = useState(post.isSaved || false);
  const [showComments, setShowComments] = useState(false);
  const [showHeartAnimation, setShowHeartAnimation] = useState(false);
  const [showBrandModal, setShowBrandModal] = useState(false);
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [showBrandTags, setShowBrandTags] = useState(false);
  const [showBrandTagger, setShowBrandTagger] = useState(false);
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

  // Full-screen style post
  return (
    <>
    <div className="relative w-full h-screen overflow-hidden group cursor-pointer">
      <div className="relative w-full h-full">
        {/* User profile overlay at top */}
        <div className="absolute top-3 left-3 z-10 flex items-center gap-2 bg-black/20 backdrop-blur-sm rounded-full px-3 py-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <img 
            src={post.user?.profileImageUrl || `https://images.unsplash.com/photo-1494790108755-2616b612b586?w=32`}
            alt={post.user?.username || 'User'}
            className="w-6 h-6 rounded-full object-cover border border-white/50"
          />
          <span className="text-white text-sm font-medium">{post.user?.username || 'Unknown'}</span>
        </div>

        <img 
          src={post.imageUrl} 
          alt={post.caption || "Outfit post"} 
          className="w-full h-full object-cover cursor-pointer select-none"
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
          "absolute top-3 right-12 px-2 py-1 rounded-full text-xs font-semibold flex items-center gap-1 bg-white/90 backdrop-blur-sm shadow-sm",
          post.timeOfDay === "day" ? "text-orange-600" : "text-indigo-600"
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

        {/* Brand Tags Indicator */}
        {Array.isArray(brandTags) && brandTags.length > 0 && (
          <Button
            variant="ghost"
            size="sm"
            className="absolute bottom-3 left-3 h-auto p-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 rounded-full backdrop-blur-sm shadow-lg text-white opacity-90 hover:opacity-100 transition-all duration-300"
            onClick={() => setShowBrandTags(!showBrandTags)}
            data-testid={`button-brand-tags-${post.id}`}
          >
            <ShoppingCart className="w-4 h-4" />
            <span className="ml-1 text-xs font-semibold">{brandTags.length}</span>
          </Button>
        )}

        {/* Brand Tags Display */}
        {showBrandTags && Array.isArray(brandTags) && brandTags.map((tag: any) => (
          <div
            key={tag.id}
            className="absolute bg-white/95 backdrop-blur-sm rounded-lg px-2 py-1 shadow-lg cursor-pointer hover:bg-white transition-all duration-200 border border-gray-200"
            style={{
              left: `${tag.xPosition}%`,
              top: `${tag.yPosition}%`,
              transform: 'translate(-50%, -50%)'
            }}
            onClick={() => {
              setSelectedBrand(tag.brand.name);
              setShowBrandModal(true);
            }}
            data-testid={`brand-tag-${tag.id}`}
          >
            <div className="flex items-center gap-1">
              <Shirt className="w-3 h-3 text-purple-600" />
              <span className="text-xs font-medium text-gray-800">{tag.brand.name}</span>
            </div>
          </div>
        ))}

        {/* Save Button */}
        <Button
          variant="ghost"
          size="sm"
          className="absolute top-3 right-3 h-auto p-2 bg-white/90 hover:bg-white rounded-full backdrop-blur-sm shadow-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          onClick={() => saveMutation.mutate()}
          disabled={saveMutation.isPending}
          data-testid={`button-save-${post.id}`}
        >
          <Bookmark 
            className={cn(
              "w-4 h-4 transition-colors",
              isSaved ? "fill-red-500 text-red-500" : "text-gray-600"
            )} 
          />
        </Button>
      </div>
      
      {/* Full-screen bottom overlay with caption and controls */
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6 pb-8 text-white">

        {/* Caption */}
        {post.caption && (
          <p className="text-sm mb-4 leading-relaxed text-white font-medium" data-testid={`text-caption-${post.id}`}>
            {post.caption}
          </p>
        )}

        {/* User info and actions row */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img 
              src={post.user?.profileImageUrl || `https://images.unsplash.com/photo-1494790108755-2616b612b586?w=32`}
              alt={post.user?.username || 'User'}
              className="w-8 h-8 rounded-full object-cover ring-2 ring-white shadow-sm"
            />
            <div>
              <p className="text-sm font-bold text-white">{post.user?.username || 'Unknown'}</p>
              <p className="text-xs text-gray-300">{formatDate(post.createdAt)}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              className="h-auto p-1.5 hover:bg-white/20 rounded-full transition-colors"
              onClick={() => likeMutation.mutate()}
              disabled={likeMutation.isPending}
              data-testid={`button-like-${post.id}`}
            >
              <Heart 
                className={cn(
                  "w-5 h-5 transition-all duration-200",
                  isLiked ? "fill-red-500 text-red-500" : "text-white hover:text-red-400"
                )} 
              />
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              className="h-auto p-1.5 hover:bg-white/20 rounded-full transition-colors"
              onClick={() => setShowComments(!showComments)}
              data-testid={`button-comment-${post.id}`}
            >
              <MessageCircle className="w-5 h-5 text-white hover:text-blue-400 transition-colors" />
            </Button>
            
            {/* Brand Shopping Button */}
            {Array.isArray(brandTags) && brandTags.length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                className="h-auto p-1.5 hover:bg-white/20 rounded-full transition-colors"
                onClick={() => setShowBrandTags(!showBrandTags)}
                data-testid={`button-shop-brands-${post.id}`}
              >
                <ShoppingCart className="w-5 h-5 text-purple-600 hover:text-purple-700 transition-colors" />
              </Button>
            )}
            
            {/* Tag Brands Button */}
            <Button
              variant="ghost"
              size="sm"
              className="h-auto p-1.5 hover:bg-white/20 rounded-full transition-colors"
              onClick={() => setShowBrandTagger(true)}
              data-testid={`button-add-brands-${post.id}`}
              title="Tag brands"
            >
              <Shirt className="w-5 h-5 text-white hover:text-orange-400 transition-colors" />
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              className="h-auto p-1"
              data-testid={`button-options-${post.id}`}
            >
              <MoreHorizontal className="w-4 h-4 text-white" />
            </Button>
          </div>
        </div>
        
        {/* Like, comment counts, and brand info */}
        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center gap-4 text-sm text-gray-300">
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
          
          {Array.isArray(brandTags) && brandTags.length > 0 && (
            <div className="flex items-center gap-1 text-xs text-white">
              <Shirt className="w-3 h-3" />
              <span className="font-medium">{brandTags.length} {brandTags.length === 1 ? 'brand' : 'brands'}</span>
            </div>
          )}
        </div>

        {/* Comments Section */}
        {showComments && (
          <div className="mt-4 pt-3 border-t border-white/20">
            <div className="space-y-2 max-h-32 overflow-y-auto">
              {/* Mock comments for demonstration */}
              <div className="flex space-x-2 text-sm">
                <span className="font-semibold text-white">sarah_styles:</span>
                <span className="text-gray-300">Love this look! 😍</span>
              </div>
              <div className="flex space-x-2 text-sm">
                <span className="font-semibold text-white">fashion_queen:</span>
                <span className="text-gray-300">Where did you get that top?</span>
              </div>
            </div>
            <div className="mt-3 flex space-x-2">
              <input 
                type="text" 
                placeholder="Add a comment..."
                className="flex-1 text-sm bg-white/10 border border-white/20 rounded-full px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 placeholder:text-gray-300 text-white"
              />
              <Button variant="ghost" size="sm" className="text-blue-400 text-sm font-medium px-4 py-2 hover:bg-white/20 rounded-full">
                Post
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
      
      {/* Brand Tag Modal */}
      <BrandTagModal 
        isOpen={showBrandModal}
        onClose={() => setShowBrandModal(false)}
        brandName={selectedBrand || undefined}
      />
      
      {/* Brand Tagger */}
      <BrandTagger 
        isOpen={showBrandTagger}
        onClose={() => setShowBrandTagger(false)}
        postId={post.id}
        imageUrl={post.imageUrl}
      />
    </>
  );
}
