import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { apiRequest } from "@/lib/queryClient";
import { Camera, Sun, Moon, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface CreatePostModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CreatePostModal({ isOpen, onClose }: CreatePostModalProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [caption, setCaption] = useState("");
  const [timeOfDay, setTimeOfDay] = useState<"day" | "night">("day");
  const [imageUrl, setImageUrl] = useState("");

  const createPostMutation = useMutation({
    mutationFn: async (postData: { imageUrl: string; caption?: string; timeOfDay: "day" | "night" }) => {
      const response = await apiRequest("POST", "/api/posts", postData);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Your fit has been shared! ✨",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/posts/feed"] });
      queryClient.invalidateQueries({ queryKey: ["/api/posts/user"] });
      handleClose();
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
        description: "Failed to share your fit. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleClose = () => {
    setCaption("");
    setImageUrl("");
    setTimeOfDay("day");
    onClose();
  };

  const handleSubmit = () => {
    if (!imageUrl.trim()) {
      toast({
        title: "Error",
        description: "Please add a photo of your outfit",
        variant: "destructive",
      });
      return;
    }

    createPostMutation.mutate({
      imageUrl: imageUrl.trim(),
      caption: caption.trim() || undefined,
      timeOfDay,
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end justify-center">
      <div className={cn(
        "bg-white rounded-t-3xl w-full max-w-[430px] p-6 transform transition-transform duration-300",
        isOpen ? "translate-y-0" : "translate-y-full"
      )}>
        <div className="w-12 h-1 bg-muted rounded-full mx-auto mb-4"></div>
        
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-bold text-xl font-display">Share Your Fit</h3>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleClose}
            data-testid="button-close-modal"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>
        
        {/* Photo Upload Area */}
        <div className="border-2 border-dashed border-border rounded-lg p-8 text-center mb-4">
          {imageUrl ? (
            <div className="relative">
              <img 
                src={imageUrl} 
                alt="Outfit preview" 
                className="w-full h-48 object-cover rounded-lg"
                data-testid="img-preview"
              />
              <Button
                variant="destructive"
                size="sm"
                className="absolute top-2 right-2"
                onClick={() => setImageUrl("")}
                data-testid="button-remove-image"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          ) : (
            <>
              <Camera className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground font-medium mb-2">Add your outfit photo</p>
              <p className="text-xs text-muted-foreground mb-4">Show off your style!</p>
              <input
                type="url"
                placeholder="Paste image URL..."
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                className="w-full p-2 border border-border rounded-lg text-sm"
                data-testid="input-image-url"
              />
            </>
          )}
        </div>

        {/* Day/Night Selection */}
        <div className="mb-4">
          <p className="font-semibold mb-2 font-display">Outfit Timing</p>
          <div className="flex space-x-2">
            <Button
              variant={timeOfDay === "day" ? "default" : "outline"}
              className={cn(
                "flex-1 font-semibold",
                timeOfDay === "day" 
                  ? "day-badge border-none" 
                  : "border-border hover:bg-muted"
              )}
              onClick={() => setTimeOfDay("day")}
              data-testid="button-select-day"
            >
              <Sun className="w-4 h-4 mr-2" />
              Day Fit
            </Button>
            <Button
              variant={timeOfDay === "night" ? "default" : "outline"}
              className={cn(
                "flex-1 font-semibold",
                timeOfDay === "night" 
                  ? "night-badge border-none" 
                  : "border-border hover:bg-muted"
              )}
              onClick={() => setTimeOfDay("night")}
              data-testid="button-select-night"
            >
              <Moon className="w-4 h-4 mr-2" />
              Night Fit
            </Button>
          </div>
        </div>

        {/* Caption Input */}
        <Textarea 
          placeholder="Tell us about your fit..." 
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          className="mb-4 resize-none"
          rows={3}
          data-testid="textarea-caption"
        />

        {/* Action Buttons */}
        <div className="flex space-x-3">
          <Button 
            variant="outline"
            className="flex-1 font-semibold font-display" 
            onClick={handleClose}
            disabled={createPostMutation.isPending}
            data-testid="button-cancel"
          >
            Cancel
          </Button>
          <Button 
            className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold font-display" 
            onClick={handleSubmit}
            disabled={createPostMutation.isPending}
            data-testid="button-share"
          >
            {createPostMutation.isPending ? "Sharing..." : "Share Fit ✨"}
          </Button>
        </div>
      </div>
    </div>
  );
}
