import { cn } from "@/lib/utils";

interface FitLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
}

export default function FitLogo({ className, size = "md" }: FitLogoProps) {
  const sizes = {
    sm: "w-8 h-8",
    md: "w-12 h-12", 
    lg: "w-16 h-16",
    xl: "w-20 h-20"
  };

  return (
    <div className={cn(
      "relative flex items-center justify-center",
      sizes[size],
      className
    )}>
      <img 
        src="/public-objects/untitled design-3.png"
        alt="fit check logo"
        className="w-full h-full object-contain"
      />
    </div>
  );
}