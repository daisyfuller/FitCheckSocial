import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, TrendingUp, Sparkles, Heart } from "lucide-react";
import MasonryGrid from "@/components/ui/masonry-grid";
import OutfitPostSimple from "@/components/outfit-post-simple";
import BottomNavigation from "@/components/bottom-navigation";
import { Skeleton } from "@/components/ui/skeleton";

export default function Discover() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPalette, setSelectedPalette] = useState<string | null>(null);

  const { data: posts, isLoading: postsLoading } = useQuery({
    queryKey: ["/api/posts/feed", selectedPalette],
    retry: false,
  });

  // Filter posts by selected color palette
  const filteredPosts = Array.isArray(posts) ? posts.filter((post: any) => {
    if (!selectedPalette) return true;
    // Simulate color palette matching - in a real app this would be based on image analysis
    const postPalette = post.id % 4; // Mock palette assignment
    const paletteIndex = colorPalettes.findIndex(p => p.name === selectedPalette);
    return postPalette === paletteIndex;
  }) : [];

  // Trending hashtags for Y2K aesthetic
  const trendingTags = [
    "#Y2KFashion",
    "#UrbO",
    "#ThriftFinds", 
    "#SoftGrunge",
    "#StreetStyle",
    "#VintageVibes"
  ];

  const colorPalettes = [
    { name: "Baby Pink", colors: ["#FFB6C1", "#FFC0CB", "#FF69B4"] },
    { name: "Cyber Blue", colors: ["#00BFFF", "#87CEEB", "#4169E1"] },
    { name: "Neon Green", colors: ["#00FF7F", "#32CD32", "#7FFF00"] },
    { name: "Sunset", colors: ["#FF6347", "#FF4500", "#FFD700"] }
  ];

  return (
    <div className="app-container">
      {/* Enhanced Header */}
      <header className="header-primary px-4 py-2 sticky top-0 z-50 border-b border-white/20">
        <div className="flex items-center">
          <img src="/fit.png" alt="Fit Logo" className="w-[85px] h-[85px] -mr-2" />
          <h1 className="text-3xl font-bold tracking-tight text-chunky">
            fit<span className="text-[#FCACD7]">check</span>
          </h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="pb-20">
        {/* Enhanced Search Section */}
        <section className="p-6 glass-card mx-4 mt-4 rounded-2xl border border-card-border">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <Input
              placeholder="Search styles, brands, users..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-enhanced pl-12 h-12 text-lg rounded-xl border-2"
              data-testid="input-search"
            />
          </div>
        </section>

        {/* Enhanced Trending Tags */}
        <section className="p-6 glass-card mx-4 mt-4 rounded-2xl border border-card-border">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-8 h-8 bg-gradient-primary rounded-xl flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl text-chunky">trending now</h2>
              <p className="text-xs text-muted-foreground font-cyber">POPULAR HASHTAGS</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {trendingTags.map((tag, index) => (
              <Button
                key={index}
                variant="outline"
                size="sm"
                className="rounded-full text-xs font-medium hover:bg-primary hover:text-primary-foreground"
                data-testid={`button-tag-${index}`}
              >
                {tag}
              </Button>
            ))}
          </div>
        </section>

        {/* Color Palettes */}
        <section className="p-4 border-b border-border" style={{backgroundColor: '#FFFEF8'}}>
          <div className="flex items-center space-x-2 mb-3">
            <Sparkles className="w-5 h-5 text-[hsl(var(--navy-blue))]" />
            <h2 className="font-bold text-lg text-chunky">Color Inspiration</h2>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {colorPalettes.map((palette, index) => (
              <div
                key={index}
                className={`bg-muted/30 rounded-lg p-3 cursor-pointer hover:bg-muted/50 transition-colors ${
                  selectedPalette === palette.name ? 'ring-2 ring-primary bg-primary/10' : ''
                }`}
                onClick={() => setSelectedPalette(selectedPalette === palette.name ? null : palette.name)}
                data-testid={`palette-${index}`}
              >
                <h3 className="font-semibold text-sm mb-2 text-chunky">{palette.name}</h3>
                <div className="flex space-x-1">
                  {palette.colors.map((color, colorIndex) => (
                    <div
                      key={colorIndex}
                      className="w-6 h-6 rounded-full border border-border"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Discover Feed */}
        <section className="p-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <Heart className="w-5 h-5 text-[hsl(var(--navy-blue))]" />
              <h2 className="font-bold text-lg text-chunky">
                {selectedPalette ? `${selectedPalette} Fits` : 'For You'}
              </h2>
            </div>
            {selectedPalette && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedPalette(null)}
                className="text-muted-foreground hover:text-foreground"
              >
                Clear Filter
              </Button>
            )}
          </div>
          
          {postsLoading ? (
            <div className="masonry-grid">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="masonry-item">
                  <Skeleton className="w-full h-64 rounded-lg mb-3" />
                  <Skeleton className="w-3/4 h-4 mb-2" />
                  <Skeleton className="w-1/2 h-3" />
                </div>
              ))}
            </div>
          ) : filteredPosts?.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-[#FCACD7] rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="font-bold text-lg text-chunky mb-2">No posts found</h3>
              <p className="text-muted-foreground text-sm">
                Be the first to share your style!
              </p>
            </div>
          ) : (
            <MasonryGrid>
              {filteredPosts?.map((post: any) => (
                <OutfitPostSimple key={post.id} post={post} />
              ))}
            </MasonryGrid>
          )}
        </section>
      </main>

      <BottomNavigation currentPage="discover" />
    </div>
  );
}
