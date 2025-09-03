import { cn } from "@/lib/utils";

interface FitLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
}

export default function FitLogo({ className, size = "md" }: FitLogoProps) {
  const sizes = {
    sm: "w-8 h-8 text-lg",
    md: "w-12 h-12 text-2xl", 
    lg: "w-16 h-16 text-4xl",
    xl: "w-20 h-20 text-5xl"
  };

  return (
    <div className={cn(
      "relative flex items-center justify-center rounded-2xl",
      "bg-gradient-primary shadow-glow",
      sizes[size],
      className
    )}>
      {/* Fit text */}
      <div className="relative flex items-center">
        <span className="font-display text-primary-foreground font-bold tracking-tight">
          fi
        </span>
        {/* Custom checkmark integrated with 't' */}
        <div className="relative">
          <span className="font-display text-primary-foreground font-bold tracking-tight opacity-0">
            t
          </span>
          {/* Checkmark positioned over the 't' */}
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