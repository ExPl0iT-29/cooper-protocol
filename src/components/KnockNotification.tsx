import { useState, useCallback } from "react";
import { cn } from "@/lib/utils";

interface KnockNotificationProps {
  name: string;
  message: string;
  onComplete?: () => void;
}

export const KnockNotification = ({ name, message, onComplete }: KnockNotificationProps) => {
  const [knockCount, setKnockCount] = useState(0);
  const [isKnocking, setIsKnocking] = useState(false);

  const triggerKnock = useCallback(() => {
    if (isKnocking) return;
    setIsKnocking(true);
    
    let count = 0;
    const knockInterval = setInterval(() => {
      count++;
      setKnockCount(count);
      
      if (count >= 3) {
        clearInterval(knockInterval);
        setTimeout(() => {
          setIsKnocking(false);
          onComplete?.();
        }, 1000);
      }
    }, 400);
  }, [isKnocking, onComplete]);

  return (
    <div 
      className="fixed bottom-4 right-4 z-50 cursor-pointer"
      onClick={triggerKnock}
    >
      <div className={cn(
        "bg-card border-2 border-secondary rounded-lg shadow-document p-4 min-w-[280px] transition-all duration-200",
        isKnocking && "knock-pulse"
      )}>
        <div className="flex items-start gap-3">
          {/* Knock indicator */}
          <div className="flex gap-1 mt-1">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className={cn(
                  "w-2 h-2 rounded-full transition-all duration-200",
                  knockCount >= i ? "bg-secondary scale-125" : "bg-muted"
                )}
              />
            ))}
          </div>
          
          <div className="flex-1">
            <p className="font-serif font-semibold text-foreground">
              {knockCount >= 1 && <span className="inline-block animate-fade-in">{name}! </span>}
              {knockCount >= 2 && <span className="inline-block animate-fade-in">{name}! </span>}
              {knockCount >= 3 && <span className="inline-block animate-fade-in">{name}!</span>}
            </p>
            {knockCount >= 3 && (
              <p className="text-sm text-muted-foreground mt-1 animate-fade-in">
                {message}
              </p>
            )}
          </div>
        </div>
        
        {!isKnocking && knockCount === 0 && (
          <p className="text-xs text-muted-foreground mt-2 text-center">
            Click to knock
          </p>
        )}
      </div>
    </div>
  );
};

// Hook to trigger knock notifications
export const useKnock = () => {
  const [notification, setNotification] = useState<{ name: string; message: string } | null>(null);

  const knock = (name: string, message: string) => {
    setNotification({ name, message });
  };

  const dismiss = () => {
    setNotification(null);
  };

  return { notification, knock, dismiss };
};
