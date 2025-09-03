import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check, Heart, Users, Sparkles, Star, Camera } from "lucide-react";

export default function Landing() {
  return (
    <div className="app-container">
      <div className="min-h-screen flex flex-col relative overflow-hidden">
        {/* Floating Decorative Elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-8 w-16 h-16 bg-gradient-primary rounded-full opacity-20 animate-float"></div>
          <div className="absolute top-40 right-12 w-12 h-12 bg-gradient-secondary rounded-full opacity-25 animate-float" style={{animationDelay: '1s'}}></div>
          <div className="absolute bottom-32 left-16 w-20 h-20 bg-gradient-accent rounded-full opacity-15 animate-float" style={{animationDelay: '2s'}}></div>
          <div className="absolute top-60 left-1/2 w-8 h-8 bg-gradient-rainbow rounded-full opacity-30 animate-float" style={{animationDelay: '0.5s'}}></div>
        </div>

        {/* Header */}
        <header className="flex items-center justify-center py-8 relative z-10">
          <div className="flex items-center space-x-3 animate-bounce-in">
            <div className="logo-container w-16 h-16 rounded-3xl flex items-center justify-center shadow-glow">
              <Check className="text-white w-8 h-8 font-bold" />
            </div>
            <div>
              <h1 className="text-4xl font-bold font-display text-foreground gradient-text">fit check</h1>
              <p className="text-xs font-cyber text-muted-foreground tracking-wider">Y2K STYLE HUB</p>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <main className="flex-1 px-6 flex flex-col justify-center items-center text-center relative z-10">
          <div className="mb-12 animate-bounce-in" style={{animationDelay: '0.2s'}}>
            <h2 className="text-5xl font-bold font-display mb-6 text-foreground leading-tight">
              Build confidence in yourself and your{" "}
              <span className="gradient-text text-glow-pink">outfit</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-lg leading-relaxed">
              Share your daily fits, discover new styles, and spread positivity with friends in the ultimate Y2K fashion community
            </p>
            
            {/* Enhanced Taglines */}
            <div className="space-y-4 mb-10">
              <div className="glass-card rounded-2xl px-6 py-3 inline-block">
                <p className="text-lg font-bold text-primary font-display">
                  ✨ "Gatekeeping is so last year"
                </p>
              </div>
              <div className="glass-card rounded-2xl px-6 py-3 inline-block">
                <p className="text-lg font-bold text-secondary font-display">
                  📸 "Snap your style, share your vibe"
                </p>
              </div>
            </div>
          </div>

          {/* Enhanced Features */}
          <div className="grid gap-6 mb-12 w-full max-w-md animate-bounce-in" style={{animationDelay: '0.4s'}}>
            <Card className="glass-card rounded-2xl border-2 border-card-border hover:shadow-pink transition-all duration-300">
              <CardContent className="flex items-center space-x-4 p-6">
                <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center shadow-pink">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <div className="text-left">
                  <span className="text-lg font-bold font-display block">Hype up your friends</span>
                  <span className="text-sm text-muted-foreground">Show love with likes & comments</span>
                </div>
              </CardContent>
            </Card>
            
            <Card className="glass-card rounded-2xl border-2 border-card-border hover:shadow-cyan transition-all duration-300">
              <CardContent className="flex items-center space-x-4 p-6">
                <div className="w-12 h-12 bg-gradient-secondary rounded-xl flex items-center justify-center shadow-cyan">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div className="text-left">
                  <span className="text-lg font-bold font-display block">Connect with style icons</span>
                  <span className="text-sm text-muted-foreground">Follow fashion trendsetters</span>
                </div>
              </CardContent>
            </Card>
            
            <Card className="glass-card rounded-2xl border-2 border-card-border hover:shadow-purple transition-all duration-300">
              <CardContent className="flex items-center space-x-4 p-6">
                <div className="w-12 h-12 bg-gradient-accent rounded-xl flex items-center justify-center shadow-purple">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <div className="text-left">
                  <span className="text-lg font-bold font-display block">Discover your aesthetic</span>
                  <span className="text-sm text-muted-foreground">Explore Y2K and modern styles</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Enhanced CTA Section */}
          <div className="w-full max-w-sm animate-bounce-in" style={{animationDelay: '0.6s'}}>
            <Button 
              size="lg"
              className="btn-primary w-full text-primary-foreground font-bold font-display py-6 text-xl rounded-2xl shadow-glow hover:shadow-glow transform transition-all duration-300 hover:scale-105"
              onClick={() => window.location.href = '/api/login'}
              data-testid="button-login"
            >
              <Camera className="w-6 h-6 mr-2" />
              Start Your Style Journey ✨
            </Button>
            
            <div className="mt-6 space-y-2">
              <p className="text-sm text-muted-foreground font-medium">
                Join thousands of fashion lovers worldwide
              </p>
              <div className="flex justify-center items-center space-x-1">
                {[1,2,3,4,5].map((star) => (
                  <Star key={star} className="w-4 h-4 text-warning fill-current" />
                ))}
                <span className="text-sm font-bold text-foreground ml-2">4.9/5 ★ from our community</span>
              </div>
            </div>
          </div>
        </main>

        {/* Enhanced Footer */}
        <footer className="py-8 text-center relative z-10">
          <div className="glass-card inline-block px-6 py-3 rounded-2xl">
            <p className="text-sm text-muted-foreground font-medium">
              Made with <span className="text-primary">💖</span> for Gen Z fashion lovers
            </p>
            <p className="text-xs text-muted-foreground font-cyber mt-1">
              EST. 2025 • Y2K REVIVAL
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
