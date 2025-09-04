import { useState, useRef } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { apiRequest } from "@/lib/queryClient";
import { Camera, Sun, Moon, X, Image } from "lucide-react";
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
  const [showCamera, setShowCamera] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const createPostMutation = useMutation({
    mutationFn: async (postData: { imageUrl: string; caption?: string; timeOfDay: "day" | "night" }) => {
      const response = await apiRequest("POST", "/api/posts", postData);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Your fit has been shared!",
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
    stopCamera();
    onClose();
  };

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user' } // Front camera for selfies
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setShowCamera(true);
    } catch (error) {
      toast({
        title: "Camera Error",
        description: "Unable to access camera. Please check permissions.",
        variant: "destructive",
      });
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setShowCamera(false);
  };

  const takePicture = () => {
    if (videoRef.current && canvasRef.current) {
      const canvas = canvasRef.current;
      const video = videoRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0);
        const imageDataUrl = canvas.toDataURL('image/jpeg', 0.8);
        setImageUrl(imageDataUrl);
        stopCamera();
      }
    }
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
        <div className="border-2 border-dashed border-border rounded-lg p-6 text-center mb-4">
          {showCamera ? (
            <div className="relative">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                className="w-full h-64 object-cover rounded-lg bg-black"
                data-testid="video-camera"
              />
              <canvas ref={canvasRef} className="hidden" />
              <div className="flex justify-center space-x-3 mt-4">
                <Button
                  onClick={takePicture}
                  className="bg-[#FCACD7] hover:bg-[#FCACD7]/90 text-white px-6 py-2 rounded-full font-semibold"
                  data-testid="button-capture"
                >
                  Capture
                </Button>
                <Button
                  variant="outline"
                  onClick={stopCamera}
                  className="px-6 py-2 rounded-full"
                  data-testid="button-cancel-camera"
                >
                  Cancel
                </Button>
              </div>
            </div>
          ) : imageUrl ? (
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
              <div className="flex flex-col space-y-3">
                <Button
                  onClick={startCamera}
                  className="bg-[#FCACD7] hover:bg-[#FCACD7]/90 text-white font-semibold rounded-lg py-3"
                  data-testid="button-take-photo"
                >
                  <Camera className="w-4 h-4 mr-2" />
                  Take Photo
                </Button>
                <Button
                  variant="outline"
                  onClick={() => document.getElementById('file-input')?.click()}
                  className="font-semibold rounded-lg py-3"
                  data-testid="button-choose-from-gallery"
                >
                  <Image className="w-4 h-4 mr-2" />
                  Choose from Gallery
                </Button>
                <input
                  id="file-input"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      const reader = new FileReader();
                      reader.onload = (event) => {
                        setImageUrl(event.target?.result as string);
                      };
                      reader.readAsDataURL(file);
                    }
                  }}
                  data-testid="input-file"
                />
              </div>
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
            className="flex-1 bg-[#FCACD7] hover:bg-[#FCACD7]/90 text-white font-semibold font-display" 
            onClick={handleSubmit}
            disabled={createPostMutation.isPending}
            data-testid="button-share"
          >
            {createPostMutation.isPending ? "Sharing..." : "Share Fit"}
          </Button>
        </div>
      </div>
    </div>
  );
}
