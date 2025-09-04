import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <div className="app-container">
        {/* Hero Section */}
        <div className="relative min-h-screen flex flex-col items-center justify-center p-6 text-center">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-20 left-10 w-20 h-20 bg-primary rounded-full"></div>
            <div className="absolute top-40 right-16 w-16 h-16 bg-secondary rounded-full"></div>
            <div className="absolute bottom-40 left-20 w-12 h-12 bg-accent rounded-full"></div>
            <div className="absolute bottom-60 right-10 w-24 h-24 bg-primary/50 rounded-full"></div>
          </div>

          {/* Logo */}
          <div className="mb-8 relative z-10">
            <div className="flex items-center justify-center mb-4">
              <img src="/fit.png" alt="Fit Logo" className="w-36 h-36 -mr-3" />
              <h1 className="text-5xl font-bold font-display text-foreground">
                fit<span className="text-[#FCACD7]">check</span>
              </h1>
            </div>
            <p className="text-lg text-muted-foreground font-medium">Build confidence in yourself and your outfit</p>
          </div>

          {/* Taglines */}
          <div className="mb-12 space-y-4 relative z-10">
            <Card className="bg-card/80 backdrop-blur-sm border-border/50">
              <CardContent className="p-4">
                <p className="text-foreground font-medium">"Gatekeeping is so last year."</p>
              </CardContent>
            </Card>
            <Card className="bg-card/80 backdrop-blur-sm border-border/50">
              <CardContent className="p-4">
                <p className="text-foreground font-medium">"Snap your style"</p>
              </CardContent>
            </Card>
          </div>

          {/* Features */}
          <div className="mb-12 space-y-4 w-full max-w-sm relative z-10">
            <div className="flex items-center space-x-3 bg-white/80 backdrop-blur-sm rounded-lg p-3">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <i className="fas fa-camera text-white text-sm"></i>
              </div>
              <span className="text-foreground font-medium">Share daily fit pics</span>
            </div>
            <div className="flex items-center space-x-3 bg-white/80 backdrop-blur-sm rounded-lg p-3">
              <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
                <i className="fas fa-palette text-white text-sm"></i>
              </div>
              <span className="text-foreground font-medium">Discover your style DNA</span>
            </div>
            <div className="flex items-center space-x-3 bg-white/80 backdrop-blur-sm rounded-lg p-3">
              <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                <i className="fas fa-heart text-white text-sm"></i>
              </div>
              <span className="text-foreground font-medium">Hype up your friends</span>
            </div>
          </div>

          {/* CTA Button */}
          <div className="relative z-10">
            <Button 
              onClick={() => window.location.href = '/api/login'}
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg font-bold font-display rounded-2xl shadow-lg transition-all duration-200 hover:scale-105"
              data-testid="button-login"
            >
              Start Your Fit Journey
            </Button>
            <p className="text-xs text-muted-foreground mt-4">Join the Y2K fashion revival</p>
          </div>
        </div>
      </div>
    </div>
  );
}
