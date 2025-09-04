import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Search, Users, UserPlus, MessageCircle } from "lucide-react";
import BottomNavigation from "@/components/bottom-navigation";
import { Skeleton } from "@/components/ui/skeleton";

export default function Friends() {
  const [searchQuery, setSearchQuery] = useState("");

  // Empty data for friends/followers since no actual data exists yet
  const friends: any[] = [];
  const suggestions: any[] = [];

  return (
    <div className="app-container">
      {/* Header */}
      <header className="bg-background px-4 py-3 sticky top-0 z-50 border-b">
        <div className="flex items-center space-x-2">
          <div className="w-6 h-6 bg-[hsl(var(--baby-pink))] rounded-md flex items-center justify-center">
            <span className="text-white text-xs font-bold">F</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-chunky">
            fit<span className="text-[hsl(var(--baby-pink))]">check</span>
          </h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="pb-20">
        {/* Search Section */}
        <section className="p-4 bg-white border-b border-border">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search friends..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
              data-testid="input-search-friends"
            />
          </div>
        </section>

        {/* My Friends */}
        <section className="p-4 border-b border-border">
          <div className="flex items-center space-x-2 mb-4">
            <Users className="w-5 h-5 text-primary" />
            <h2 className="font-bold text-lg text-chunky">Connections</h2>
            <span className="text-sm text-muted-foreground">(0)</span>
          </div>

          {friends.length === 0 ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="font-bold text-lg text-chunky mb-2">No friends yet!</h3>
              <p className="text-muted-foreground text-sm">
                Start connecting with other fashion enthusiasts
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {friends.map((friend) => (
                <div key={friend.id} className="flex items-center space-x-3 p-3 bg-card rounded-lg">
                  <Avatar className="w-12 h-12">
                    <AvatarImage src={friend.profileImage} alt={friend.username} />
                    <AvatarFallback>{friend.username[0].toUpperCase()}</AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1">
                    <h3 className="font-semibold text-chunky">{friend.username}</h3>
                    <p className="text-sm text-muted-foreground">{friend.followers} followers</p>
                  </div>

                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="rounded-full"
                      data-testid={`button-message-${friend.id}`}
                    >
                      <MessageCircle className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="rounded-full"
                      data-testid={`button-unfollow-${friend.id}`}
                    >
                      Following
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Suggested Friends */}
        <section className="p-4">
          <div className="flex items-center space-x-2 mb-4">
            <UserPlus className="w-5 h-5 text-secondary" />
            <h2 className="font-bold text-lg text-chunky">Suggested for You</h2>
          </div>

          {suggestions.length === 0 ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                <UserPlus className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="font-bold text-lg text-chunky mb-2">No suggestions yet!</h3>
              <p className="text-muted-foreground text-sm mb-4">
                Follow more users to get personalized suggestions
              </p>
              <Button
                variant="outline"
                className="rounded-full border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                data-testid="button-discover-more"
              >
                Discover Style Lovers
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              {suggestions.map((suggestion) => (
                <div key={suggestion.id} className="flex items-center space-x-3 p-3 bg-card rounded-lg">
                  <Avatar className="w-12 h-12">
                    <AvatarImage src={suggestion.profileImage} alt={suggestion.username} />
                    <AvatarFallback>{suggestion.username[0].toUpperCase()}</AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1">
                    <h3 className="font-semibold text-chunky">{suggestion.username}</h3>
                    <p className="text-sm text-muted-foreground">
                      {suggestion.followers} followers • {suggestion.mutualFriends} mutual friends
                    </p>
                  </div>

                  <Button
                    className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full font-semibold"
                    size="sm"
                    data-testid={`button-follow-${suggestion.id}`}
                  >
                    Follow
                  </Button>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      <BottomNavigation currentPage="friends" />
    </div>
  );
}
