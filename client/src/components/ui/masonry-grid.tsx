import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface MasonryGridProps {
  children: ReactNode;
  className?: string;
}

export default function MasonryGrid({ children, className }: MasonryGridProps) {
  return (
    <div className={cn("masonry-grid", className)}>
      {children}
    </div>
  );
}
