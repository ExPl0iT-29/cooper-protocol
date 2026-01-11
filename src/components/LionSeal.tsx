import { cn } from "@/lib/utils";

interface LionSealProps {
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  animated?: boolean;
}

export const LionSeal = ({ size = "md", className, animated = true }: LionSealProps) => {
  const sizeClasses = {
    sm: "w-16 h-16",
    md: "w-24 h-24",
    lg: "w-32 h-32",
    xl: "w-48 h-48",
  };

  return (
    <div className={cn("protocol-seal", sizeClasses[size], className)}>
      <div className={cn(
        "relative w-full h-full rounded-full bg-primary border-4 border-secondary flex items-center justify-center",
        animated && "float-gentle"
      )}>
        {/* Azure Shield Background */}
        <div className="absolute inset-2 rounded-full bg-gradient-to-b from-primary to-primary/80 flex items-center justify-center overflow-hidden">
          {/* Lion Rampant SVG */}
          <svg
            viewBox="0 0 100 100"
            className="w-3/4 h-3/4 text-secondary"
            fill="currentColor"
          >
            {/* Simplified heraldic lion rampant */}
            <path d="M50 15 C55 15 60 20 62 28 C65 25 70 25 72 30 C75 35 73 40 70 43 L75 50 C78 55 76 62 72 65 L68 70 L72 85 L65 82 L60 75 L55 85 L50 80 L45 85 L40 75 L35 82 L28 85 L32 70 L28 65 C24 62 22 55 25 50 L30 43 C27 40 25 35 28 30 C30 25 35 25 38 28 C40 20 45 15 50 15 Z" />
            {/* Crown */}
            <path d="M40 12 L43 18 L50 14 L57 18 L60 12 L58 20 L50 17 L42 20 Z" />
            {/* Eye */}
            <circle cx="55" cy="32" r="2" className="fill-primary" />
          </svg>
        </div>
        {/* Decorative ring */}
        <div className="absolute inset-0 rounded-full border-2 border-secondary/30 animate-spin-slow" style={{ animationDuration: '30s' }} />
      </div>
    </div>
  );
};
