import { cn } from "@/lib/utils";
import { useState } from "react";

interface FitLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
}

export default function FitLogo({ className, size = "md" }: FitLogoProps) {
  const [imageError, setImageError] = useState(false);
  
  const sizes = {
    sm: "w-10 h-10 text-lg",
    md: "w-14 h-14 text-2xl", 
    lg: "w-20 h-20 text-4xl",
    xl: "w-24 h-24 text-5xl"
  };

  if (imageError) {
    // Fallback to CSS logo
    return (
      <div className={cn(
        "relative flex items-center justify-center rounded-2xl",
        "bg-gradient-primary shadow-glow",
        sizes[size],
        className
      )}>
        <div className="relative flex items-center">
          <span className="font-display text-primary-foreground font-bold tracking-tight">
            fi
          </span>
          <div className="relative">
            <span className="font-display text-primary-foreground font-bold tracking-tight opacity-0">
              t
            </span>
            <div className="absolute inset-0 flex items-center justify-center">
              <svg 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="3" 
                strokeLinecap="round" 
                strokeLinejoin="round"
                className="w-4 h-4 text-white transform rotate-12"
              >
                <polyline points="20,6 9,17 4,12"></polyline>
              </svg>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={cn(
      "relative flex items-center justify-center",
      sizes[size],
      className
    )}>
      <img 
        src="/public-objects/fit-logo.png"
        alt="fit check logo"
        className="w-full h-full object-contain"
        onError={() => {
          console.error('Logo failed to load, falling back to CSS version');
          setImageError(true);
        }}
      />
    </div>
  );
}