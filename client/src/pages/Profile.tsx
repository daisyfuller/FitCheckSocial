import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useQuery } from "@tanstack/react-query";
import { isUnauthorizedError } from "@/lib/authUtils";
import BottomNavigation from "@/components/BottomNavigation";
import MasonryGrid from "@/components/MasonryGrid";
import { Button } from "@/components/ui/button";
import { Bell, Send, Share, Edit } from "lucide-react";

export default function Profile() {
  const { toast } = useToast();
  const { user, isAuthenticated, isLoading } = useAuth();

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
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
  }, [isAuthenticated, isLoading, toast]);

  const { data: userOutfits, isLoading: outfitsLoading, error: outfitsError } = useQuery({
    queryKey: ["/api/outfits", { userId: user?.id }],
    enabled: !!user?.id,
    retry: false,
  });

  const { data: userStats, isLoading: statsLoading, error: statsError } = useQuery({
    queryKey: ["/api/users", user?.id, "stats"],
    enabled: !!user?.id,
    retry: false,
  });

  useEffect(() => {
    if (outfitsError && isUnauthorizedError(outfitsError as Error)) {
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
  }, [outfitsError, toast]);

  if (isLoading) {
    return (
      <div className="app-container">
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="w-16 h-16 bg-primary rounded-full animate-pulse mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading your profile...</p>
          </div>
        </div>
      </div>
    );
  }

  const stats = userStats || { outfits: 0, followers: 0, following: 0, totalLikes: 0 };

  return (
    <div className="app-container">
      {/* Header */}
      <header className="bg-primary px-4 py-3 sticky top-0 z-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
              <span className="text-primary font-bold text-lg font-display">✓</span>
            </div>
            <h1 className="text-white font-bold text-xl font-display">fit check</h1>
          </div>
          <div className="flex items-center space-x-3">
            <Button 
              variant="ghost" 
              size="icon" 
              className="text-white/80 hover:text-white hover:bg-white/10"
              data-testid="button-notifications"
            >
              <Bell className="h-5 w-5"# thoughts

Looking at the screenshots and HTML reference, I need to create a Y2K-inspired social media platform called "Fit Check" with a baby pink aesthetic. The app should have:

1. A Pinterest-style masonry grid layout for outfit photos
2. Y2K aesthetic with baby pink primary colors, blue and green accents
3. User authentication via Replit Auth
4. Photo upload functionality with day/night badges
5. Brand tagging on outfit pieces
6. Like/comment system
7. User profiles with style analytics
8. Mobile-first design with bottom navigation

From the design reference, I can see the app has a clean header with logo, user profile section with stats and color palette analysis, and a masonry grid of outfit posts. The color scheme uses baby pink (#E91E63) as primary, with blue and green accents.

I'll need to implement the database schema for users, posts, likes, comments, and brand tags, then create the React components with proper styling matching the Y2K aesthetic.

# useful_guidelines_from_blueprints

From the javascript_log_in_with_replit blueprint:
- Use Replit as OpenID-connect provider
- Use `isAuthenticated` middleware to protect routes
- Use `useAuth` React Hook in client
- Navigate to '/api/login' for login, '/api/logout' for logout
- Handle 401 errors at page and endpoint level
- Create landing page for logged out users and home page for logged in users
- Always use DatabaseStorage for session storage

From the javascript_database blueprint:
- Add Drizzle models and relations to `shared/schema.ts`
- Update `server/storage.ts` to use DatabaseStorage
- Execute `npm run db:push` for schema changes

# directory_structure

```json
[
    {"path": "shared/schema.ts", "status": "overwritten"},
    {"path": "server/db.ts", "status": "new", "blueprint_source": "javascript_database"},
    {"path": "server/storage.ts", "status": "overwritten"},
    {"path": "server/routes.ts", "status": "overwritten"},
    {"path": "server/replitAuth.ts", "status": "new", "blueprint_source": "javascript_log_in_with_replit"},
    {"path": "client/src/hooks/useAuth.ts", "status": "new", "blueprint_source": "javascript_log_in_with_replit"},
    {"path": "client/src/lib/authUtils.ts", "status": "new", "blueprint_source": "javascript_log_in_with_replit"},
    {"path": "client/src/pages/landing.tsx", "status": "new"},
    {"path": "client/src/pages/home.tsx", "status": "new"},
    {"path": "client/src/pages/profile.tsx", "status": "new"},
    {"path": "client/src/components/ui/masonry-grid.tsx", "status": "new"},
    {"path": "client/src/components/outfit-post.tsx", "status": "new"},
    {"path": "client/src/components/bottom-navigation.tsx", "status": "new"},
    {"path": "client/src/components/create-post-modal.tsx", "status": "new"},
    {"path": "client/src/components/user-profile-section.tsx", "status": "new"},
    {"path": "client/src/App.tsx", "status": "overwritten"},
    {"path": "client/src/index.css", "status": "overwritten"},
    {"path": "tailwind.config.ts", "status": "overwritten"}
]
