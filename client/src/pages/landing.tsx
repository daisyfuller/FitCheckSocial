import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Users, Sparkles, Star, Camera } from "lucide-react";

export default function Landing() {
  return (
    <div className="app-container">
      <div className="min-h-screen flex flex-col relative overflow-hidden">

        {/* Header */}
        <header className="flex items-center justify-center py-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-foreground tracking-tight mb-2">
              fit<span className="text-[hsl(var(--baby-pink))]">check</span>
            </h1>
            <p className="text-sm text-muted-foreground tracking-wide font-medium">STYLE COLLECTIVE</p>
          </div>
        </header>

        {/* Hero Section */}
        <main className="flex-1 px-6 flex flex-col justify-center items-center text-center relative z-10">
          <div className="mb-12">
            <h2 className="text-6xl font-bold mb-6 text-foreground leading-tight tracking-tight">
              build confidence in yourself and your{" "}
              <span className="text-primary">outfit</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-lg leading-relaxed">
              share your daily fits, discover new styles, and connect with like-minded fashion enthusiasts
            </p>
            
            <div className="space-y-4 mb-10">
              <div className="bg-[hsl(var(--baby-pink))] rounded-xl px-6 py-3 inline-block">
                <p className="text-lg font-medium text-[hsl(var(--navy-blue))]">
                  "sharing is caring"
                </p>
              </div>
              <div className="bg-[hsl(var(--navy-blue))] rounded-xl px-6 py-3 inline-block">
                <p className="text-lg font-medium text-white">
                  "your style, your story"
                </p>
              </div>
            </div>
          </div>

          {/* Enhanced Features */}
          <div className="grid gap-6 mb-12 w-full max-w-md">
            <Card className="rounded-xl">
              <CardContent className="flex items-center space-x-4 p-6">
                <div className="w-12 h-12 bg-[hsl(var(--baby-pink))] rounded-xl flex items-center justify-center">
                  <Heart className="w-6 h-6 text-[hsl(var(--navy-blue))]" />
                </div>
                <div className="text-left">
                  <span className="text-lg font-semibold block">hype up your friends</span>
                  <span className="text-sm text-muted-foreground">show love with likes & comments</span>
                </div>
              </CardContent>
            </Card>
            
            <Card className="rounded-xl">
              <CardContent className="flex items-center space-x-4 p-6">
                <div className="w-12 h-12 bg-[hsl(var(--navy-blue))] rounded-xl flex items-center justify-center">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div className="text-left">
                  <span className="text-lg font-semibold block">connect with style icons</span>
                  <span className="text-sm text-muted-foreground">follow fashion trendsetters</span>
                </div>
              </CardContent>
            </Card>
            
            <Card className="rounded-xl">
              <CardContent className="flex items-center space-x-4 p-6">
                <div className="w-12 h-12 bg-[hsl(var(--baby-pink))] rounded-xl flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-[hsl(var(--navy-blue))]" />
                </div>
                <div className="text-left">
                  <span className="text-lg font-semibold block">discover your aesthetic</span>
                  <span className="text-sm text-muted-foreground">explore trending and modern styles</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Enhanced CTA Section */}
          <div className="w-full max-w-sm">
            <Button 
              size="lg"
              className="bg-primary text-primary-foreground w-full py-6 text-xl rounded-xl font-semibold"
              onClick={() => window.location.href = '/api/login'}
              data-testid="button-login"
            >
              <Camera className="w-6 h-6 mr-2" />
              start your style journey
            </Button>
            
            <div className="mt-6 space-y-2">
              <p className="text-sm text-muted-foreground">
                join thousands of fashion lovers worldwide
              </p>
              <div className="flex justify-center items-center space-x-1">
                {[1,2,3].map((star) => (
                  <Star key={star} className="w-4 h-4 text-[hsl(var(--baby-pink))] fill-current" />
                ))}
                {[4,5].map((star) => (
                  <Star key={star} className="w-4 h-4 text-[hsl(var(--navy-blue))] fill-current" />
                ))}
                <span className="text-sm font-bold text-foreground ml-2">4.9/5 from our community</span>
              </div>
            </div>
          </div>
        </main>

        {/* Enhanced Footer */}
        <footer className="py-8 text-center">
          <div className="bg-muted inline-block px-6 py-3 rounded-xl">
            <p className="text-sm text-muted-foreground font-medium">
              Made with <span className="text-[hsl(var(--baby-pink))]">love</span> for Gen Z fashion lovers
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              EST. 2025
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
