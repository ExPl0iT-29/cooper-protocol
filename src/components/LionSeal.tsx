import { Scale } from "lucide-react";
import { cn } from "@/lib/utils";

interface LionSealProps {
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  animated?: boolean;
}

export const LionSeal = ({ size = "md", className, animated = true }: LionSealProps) => {
  const sizeClasses = {
    sm: "w-10 h-10",
    md: "w-16 h-16",
    lg: "w-24 h-24",
    xl: "w-32 h-32",
  };

  const iconSizes = {
    sm: "w-6 h-6",
    md: "w-10 h-10",
    lg: "w-16 h-16",
    xl: "w-24 h-24",
  };

  return (
    <div className={cn("protocol-seal", sizeClasses[size], className)}>
      <div className={cn(
        "relative w-full h-full rounded-lg bg-gradient-to-br from-primary via-primary to-primary/90 border-2 border-secondary/40 flex items-center justify-center shadow-lg",
        animated && "float-gentle"
      )}>
        {/* Justice Scales Icon */}
        <Scale className={cn(iconSizes[size], "text-secondary")} strokeWidth={2.5} />
        {/* Decorative corner accent */}
        <div className="absolute top-0 right-0 w-2 h-2 bg-secondary/60 rounded-bl-full" />
        <div className="absolute bottom-0 left-0 w-2 h-2 bg-secondary/60 rounded-tr-full" />
      </div>
    </div>
  );
};
