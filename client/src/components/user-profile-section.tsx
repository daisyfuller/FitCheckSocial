import { Button } from "@/components/ui/button";
import { Edit, Share2 } from "lucide-react";

interface UserProfileSectionProps {
  user: {
    id: string;
    username?: string;
    firstName?: string;
    lastName?: string;
    profileImageUrl?: string;
    bio?: string;
  };
  stats?: {
    postsCount: number;
    followersCount: number;
    followingCount: number;
    likesCount: number;
  };
  isOwnProfile: boolean;
}

export default function UserProfileSection({ user, stats, isOwnProfile }: UserProfileSectionProps) {
  const formatCount = (count: number) => {
    if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}k`;
    }
    return count.toString();
  };

  const displayName = user.username || 
    (user.firstName && user.lastName ? `${user.firstName} ${user.lastName}` : user.firstName) ||
    "User";

  // Style aesthetic colors for visual consistency
  const mockColors = ["#E91E63", "#2196F3", "#4CAF50"];
  const mockAesthetics = ["Y2K Princess", "Soft Grunge", "Streetwear"];

  return (
    <section className="p-4 border-b border-border" style={{backgroundColor: '#FFFEF8'}}>
      <div className="flex items-center space-x-4 mb-4">
        {/* Profile Picture with animated border */}
        <div className="relative">
          <div className="w-20 h-20 rounded-full bg-gradient-to-r from-primary via-secondary to-accent p-1">
            <img 
              src={user.profileImageUrl || `https://images.unsplash.com/photo-1494790108755-2616b612b586?w=150`} 
              alt={`${displayName}'s profile`} 
              className="w-full h-full rounded-full object-cover bg-white p-0.5"
              data-testid="img-profile-avatar"
            />
          </div>
          {/* Color Palette Indicator */}
          <div className="absolute -bottom-1 -right-1 flex space-x-0.5">
            {mockColors.map((color, index) => (
              <div 
                key={index}
                className="w-3 h-3 rounded-full border-2 border-white" 
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        </div>

        <div className="flex-1">
          <h2 className="font-bold text-xl font-display" data-testid="text-username">
            {displayName}
          </h2>
          <p className="text-muted-foreground text-sm" data-testid="text-bio">
            {user.bio || "OOTD enthusiast • Y2K lover • Fashion queen"}
          </p>
          
          {/* Style Aesthetic Tags */}
          <div className="flex flex-wrap gap-1 mt-2">
            {mockAesthetics.map((aesthetic, index) => (
              <span 
                key={index}
                className={`px-2 py-1 rounded-full text-xs font-medium ${
                  index === 0 ? "bg-primary/20 text-primary" :
                  index === 1 ? "bg-secondary/20 text-secondary" :
                  "bg-accent/20 text-accent"
                }`}
                data-testid={`tag-aesthetic-${index}`}
              >
                {aesthetic}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="flex justify-around bg-muted/30 rounded-lg py-3 mb-4">
        <div className="text-center">
          <div className="font-bold text-lg font-display" data-testid="text-posts-count">
            {formatCount(stats?.postsCount || 0)}
          </div>
          <div className="text-xs text-muted-foreground">fits</div>
        </div>
        <div className="text-center">
          <div className="font-bold text-lg font-display" data-testid="text-followers-count">
            {formatCount(stats?.followersCount || 0)}
          </div>
          <div className="text-xs text-muted-foreground">friends</div>
        </div>
        <div className="text-center">
          <div className="font-bold text-lg font-display" data-testid="text-following-count">
            {formatCount(stats?.followingCount || 0)}
          </div>
          <div className="text-xs text-muted-foreground">following</div>
        </div>
        <div className="text-center">
          <div className="font-bold text-lg font-display" data-testid="text-likes-count">
            {formatCount(stats?.likesCount || 0)}
          </div>
          <div className="text-xs text-muted-foreground">hype</div>
        </div>
      </div>

      {/* Color Palette Analysis Section */}
      <div className="mb-4">
        <h3 className="font-bold text-lg font-display mb-3">Style DNA</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gradient-to-br from-primary/20 to-primary/5 p-3 rounded-lg">
            <h4 className="font-semibold font-display text-sm mb-2">Top Colors</h4>
            <div className="flex space-x-1">
              {mockColors.map((color, index) => (
                <div 
                  key={index}
                  className="w-6 h-6 rounded-full" 
                  style={{ backgroundColor: color }}
                />
              ))}
              <div className="w-6 h-6 rounded-full bg-purple-500" />
            </div>
          </div>
          <div className="bg-gradient-to-br from-secondary/20 to-secondary/5 p-3 rounded-lg">
            <h4 className="font-semibold font-display text-sm mb-2">Vibe Score</h4>
            <div className="text-xl font-bold font-display text-secondary">9.2</div>
            <div className="text-xs text-muted-foreground">Style Confidence</div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex space-x-2">
        {isOwnProfile ? (
          <>
            <Button 
              className="flex-1 bg-[#FCACD7] hover:bg-[#FCACD7]/90 text-white font-semibold font-display"
              data-testid="button-edit-profile"
            >
              <Edit className="w-4 h-4 mr-2" />
              Edit Profile
            </Button>
            <Button 
              className="flex-1 bg-secondary hover:bg-secondary/90 text-secondary-foreground font-semibold font-display"
              data-testid="button-share-profile"
            >
              <Share2 className="w-4 h-4 mr-2" />
              Share Profile
            </Button>
          </>
        ) : (
          <>
            <Button 
              className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold font-display"
              data-testid="button-follow"
            >
              Follow
            </Button>
            <Button 
              variant="outline"
              className="flex-1 font-semibold font-display"
              data-testid="button-message"
            >
              Message
            </Button>
          </>
        )}
      </div>
    </section>
  );
}
