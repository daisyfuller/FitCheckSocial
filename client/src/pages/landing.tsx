import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check, Heart, Users, Sparkles } from "lucide-react";

export default function Landing() {
  return (
    <div className="app-container">
      <div className="min-h-screen bg-gradient-to-br from-primary/20 via-background to-secondary/20 flex flex-col">
        {/* Header */}
        <header className="flex items-center justify-center py-8">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center shadow-lg">
              <Check className="text-white w-7 h-7 font-bold" />
            </div>
            <h1 className="text-3xl font-bold font-display text-foreground">fit check</h1>
          </div>
        </header>

        {/* Hero Section */}
        <main className="flex-1 px-6 flex flex-col justify-center items-center text-center">
          <div className="mb-8">
            <h2 className="text-4xl font-bold font-display mb-4 text-foreground">
              Build confidence in yourself and your outfit
            </h2>
            <p className="text-lg text-muted-foreground mb-6 max-w-md">
              Share your daily fits, discover new styles, and spread positivity with friends
            </p>
            
            {/* Taglines */}
            <div className="space-y-2 mb-8">
              <p className="text-sm font-medium text-primary">
                ✨ "Gatekeeping is so last year"
              </p>
              <p className="text-sm font-medium text-secondary">
                📸 "Snap your style"
              </p>
            </div>
          </div>

          {/* Features */}
          <div className="grid gap-4 mb-8 w-full max-w-sm">
            <Card className="bg-card/50 backdrop-blur-sm border-border/50">
              <CardContent className="flex items-center space-x-3 p-4">
                <Heart className="w-6 h-6 text-primary" />
                <span className="text-sm font-medium">Hype up your friends</span>
              </CardContent>
            </Card>
            
            <Card className="bg-card/50 backdrop-blur-sm border-border/50">
              <CardContent className="flex items-center space-x-3 p-4">
                <Users className="w-6 h-6 text-secondary" />
                <span className="text-sm font-medium">Connect with style lovers</span>
              </CardContent>
            </Card>
            
            <Card className="bg-card/50 backdrop-blur-sm border-border/50">
              <CardContent className="flex items-center space-x-3 p-4">
                <Sparkles className="w-6 h-6 text-accent" />
                <span className="text-sm font-medium">Discover your aesthetic</span>
              </CardContent>
            </Card>
          </div>

          {/* CTA Button */}
          <div className="w-full max-w-sm">
            <Button 
              size="lg"
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold font-display py-4 text-lg shadow-lg"
              onClick={() => window.location.href = '/api/login'}
              data-testid="button-login"
            >
              Start Your Style Journey ✨
            </Button>
            
            <p className="text-xs text-muted-foreground mt-3">
              Join the community of fashion enthusiasts
            </p>
          </div>
        </main>

        {/* Footer */}
        <footer className="py-6 text-center">
          <p className="text-xs text-muted-foreground">
            Made with 💖 for Gen Z fashion lovers
          </p>
        </footer>
      </div>
    </div>
  );
}
