import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { AlertTriangle, Skull, RotateCcw, Plus, Minus, Info } from "lucide-react";
import { cn } from "@/lib/utils";

interface StrikeCounterProps {
  initialStrikes?: number;
  onBanishment?: () => void;
}

const STRIKE_LIMIT = 3;

const strikeMessages = [
  { strikes: 0, message: "No violations on record. Continue exemplary behavior.", status: "compliant" },
  { strikes: 1, message: "First strike issued. This is your formal warning.", status: "warning" },
  { strikes: 2, message: "Second strike. One more violation results in banishment.", status: "danger" },
  { strikes: 3, message: "BANISHED. You are hereby expelled from the premises.", status: "banished" },
];

const violations = [
  "Touching the thermostat",
  "Sitting in The Spot™",
  "Improper knock protocol",
  "Unapproved bathroom schedule change",
  "Failure to provide confirmation sniff",
  "Playing bongos past 10 PM",
  "Inviting guests without 72hr notice",
  "Questioning the Roommate Agreement",
  "Using the last of the milk",
  "Leaving dishes in the sink",
];

export const StrikeCounter = ({ initialStrikes = 0, onBanishment }: StrikeCounterProps) => {
  const [strikes, setStrikes] = useState(initialStrikes);
  const [lastViolation, setLastViolation] = useState<string | null>(null);
  const [isShaking, setIsShaking] = useState(false);
  const [showGuide, setShowGuide] = useState(true);

  const isBanished = strikes >= STRIKE_LIMIT;
  const currentStatus = strikeMessages[Math.min(strikes, STRIKE_LIMIT)];

  useEffect(() => {
    if (isBanished && onBanishment) {
      onBanishment();
    }
  }, [isBanished, onBanishment]);

  const addStrike = () => {
    if (strikes < STRIKE_LIMIT) {
      setStrikes(s => s + 1);
      setLastViolation(violations[Math.floor(Math.random() * violations.length)]);
      setIsShaking(true);
      setShowGuide(false);
      setTimeout(() => setIsShaking(false), 500);
    }
  };

  const removeStrike = () => {
    if (strikes > 0) {
      setStrikes(s => s - 1);
      setLastViolation(null);
    }
  };

  const resetStrikes = () => {
    setStrikes(0);
    setLastViolation(null);
    setShowGuide(true);
  };

  return (
    <div className={cn(
      "relative overflow-hidden rounded-lg border-2 transition-all duration-500",
      isBanished 
        ? "border-destructive bg-destructive/10" 
        : strikes === 2 
          ? "border-orange-500 bg-orange-500/5"
          : strikes === 1
            ? "border-secondary bg-secondary/5"
            : "border-border bg-card"
    )}>
      {/* Header */}
      <div className={cn(
        "px-6 py-4 border-b transition-colors",
        isBanished ? "bg-destructive text-destructive-foreground border-destructive" : "bg-muted/50 border-border"
      )}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {isBanished ? (
              <Skull className="w-6 h-6" />
            ) : (
              <AlertTriangle className={cn(
                "w-6 h-6",
                strikes >= 2 ? "text-orange-500" : strikes >= 1 ? "text-secondary" : "text-muted-foreground"
              )} />
            )}
            <div>
              <h3 className="font-serif text-lg font-bold">
                Strike Counter
              </h3>
              <p className="font-mono text-xs opacity-70">
                Pursuant to Clause 209
              </p>
            </div>
          </div>
          <div className="font-mono text-sm">
            LIMIT: {STRIKE_LIMIT}
          </div>
        </div>
      </div>

      {/* How It Works Guide */}
      {showGuide && strikes === 0 && (
        <div className="mx-6 mt-6 p-4 bg-secondary/10 border border-secondary/30 rounded-lg">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
            <div>
              <h4 className="font-serif font-bold text-foreground mb-2">How the Strike System Works</h4>
              <ol className="text-sm text-muted-foreground space-y-2 list-decimal list-inside">
                <li><strong>Issue a Strike:</strong> When a roommate violates the agreement, click "Issue Strike" to record it.</li>
                <li><strong>Track Progress:</strong> Each strike fills one of the three X boxes above. A random violation is assigned.</li>
                <li><strong>Three Strikes = Banishment:</strong> Upon receiving 3 strikes, the offending party is officially banished from the premises.</li>
                <li><strong>Redemption:</strong> Strikes may be removed at the discretion of Party A (rarely granted).</li>
              </ol>
              <p className="text-xs text-muted-foreground mt-3 italic">
                "The strike system provides a clear, objective measure of roommate misconduct." — Dr. Sheldon Cooper
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Strike Display */}
      <div className="p-6">
        {/* Strike Indicators */}
        <div className={cn(
          "flex justify-center gap-4 mb-6",
          isShaking && "animate-pulse"
        )}>
          {Array.from({ length: STRIKE_LIMIT }).map((_, index) => (
            <div
              key={index}
              className={cn(
                "relative w-16 h-20 rounded border-2 flex flex-col items-center justify-center transition-all duration-300",
                index < strikes
                  ? isBanished
                    ? "border-destructive bg-destructive text-destructive-foreground"
                    : index === 2
                      ? "border-orange-500 bg-orange-500 text-white"
                      : index === 1
                        ? "border-orange-400 bg-orange-400 text-white"
                        : "border-secondary bg-secondary text-secondary-foreground"
                  : "border-border bg-muted/30 text-muted-foreground/30"
              )}
            >
              <span className="font-serif text-3xl font-bold">X</span>
              <span className="absolute -bottom-2 font-mono text-xs bg-background px-1 text-muted-foreground">
                {index + 1}
              </span>
            </div>
          ))}
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between text-xs font-mono text-muted-foreground mb-1">
            <span>Progress to Banishment</span>
            <span>{strikes}/{STRIKE_LIMIT}</span>
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div 
              className={cn(
                "h-full transition-all duration-500",
                isBanished ? "bg-destructive" : strikes === 2 ? "bg-orange-500" : strikes === 1 ? "bg-secondary" : "bg-muted-foreground/20"
              )}
              style={{ width: `${(strikes / STRIKE_LIMIT) * 100}%` }}
            />
          </div>
        </div>

        {/* Status Message */}
        <div className={cn(
          "text-center p-4 rounded-lg mb-6 transition-all",
          isBanished 
            ? "bg-destructive/20 border-2 border-destructive" 
            : strikes === 2
              ? "bg-orange-500/10 border border-orange-500/30"
              : strikes === 1
                ? "bg-secondary/10 border border-secondary/30"
                : "bg-muted border border-border"
        )}>
          <p className={cn(
            "font-serif font-bold text-lg mb-1",
            isBanished ? "text-destructive" : "text-foreground"
          )}>
            Status: {currentStatus.status.toUpperCase()}
          </p>
          <p className={cn(
            "text-sm",
            isBanished ? "text-destructive/80" : "text-muted-foreground"
          )}>
            {currentStatus.message}
          </p>
        </div>

        {/* Last Violation */}
        {lastViolation && !isBanished && (
          <div className="text-center mb-6 p-3 bg-muted/50 rounded border border-border">
            <p className="font-mono text-xs text-muted-foreground uppercase mb-1">
              Most Recent Violation
            </p>
            <p className="text-sm text-foreground font-medium">
              "{lastViolation}"
            </p>
          </div>
        )}

        {/* Banishment Notice */}
        {isBanished && (
          <div className="text-center mb-6 p-6 bg-destructive/5 rounded-lg border-2 border-dashed border-destructive">
            <Skull className="w-12 h-12 mx-auto mb-3 text-destructive" />
            <p className="font-serif text-xl font-bold text-destructive mb-2">
              BANISHMENT ORDER
            </p>
            <p className="text-sm text-muted-foreground max-w-sm mx-auto">
              You have accumulated {STRIKE_LIMIT} strikes and are hereby banished from Apartment 4A. 
              Your belongings will be placed in the hallway. Good day.
            </p>
            <p className="font-mono text-xs text-destructive/60 mt-4">
              I SAID GOOD DAY!
            </p>
          </div>
        )}

        {/* Controls */}
        <div className="flex flex-wrap justify-center gap-3">
          <Button
            variant="destructive"
            size="sm"
            onClick={addStrike}
            disabled={isBanished}
            className="min-w-[120px]"
          >
            <Plus className="w-4 h-4 mr-2" />
            Issue Strike
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={removeStrike}
            disabled={strikes === 0}
            className="min-w-[120px]"
          >
            <Minus className="w-4 h-4 mr-2" />
            Remove Strike
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={resetStrikes}
            disabled={strikes === 0}
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Reset
          </Button>
        </div>

        {/* Violation Reference */}
        <div className="mt-8 pt-6 border-t border-border">
          <p className="font-mono text-xs text-muted-foreground uppercase mb-3 text-center">
            Common Violations (Reference)
          </p>
          <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
            {violations.map((v, i) => (
              <div key={i} className="flex items-start gap-2">
                <span className="text-secondary">•</span>
                <span>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};