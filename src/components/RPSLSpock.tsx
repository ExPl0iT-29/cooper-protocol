import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Hand, Scissors, FileText, Bug, Cpu } from "lucide-react";

type Choice = "rock" | "paper" | "scissors" | "lizard" | "spock";

interface GameResult {
  playerChoice: Choice;
  computerChoice: Choice;
  winner: "player" | "computer" | "tie";
  explanation: string;
}

const choices: { id: Choice; label: string; icon: React.ElementType }[] = [
  { id: "rock", label: "Rock", icon: Hand },
  { id: "paper", label: "Paper", icon: FileText },
  { id: "scissors", label: "Scissors", icon: Scissors },
  { id: "lizard", label: "Lizard", icon: Bug },
  { id: "spock", label: "Spock", icon: Cpu },
];

const rules: Record<Choice, { beats: Choice[]; explanations: Record<string, string> }> = {
  rock: {
    beats: ["scissors", "lizard"],
    explanations: {
      scissors: "Rock crushes Scissors",
      lizard: "Rock crushes Lizard",
    },
  },
  paper: {
    beats: ["rock", "spock"],
    explanations: {
      rock: "Paper covers Rock",
      spock: "Paper disproves Spock",
    },
  },
  scissors: {
    beats: ["paper", "lizard"],
    explanations: {
      paper: "Scissors cuts Paper",
      lizard: "Scissors decapitates Lizard",
    },
  },
  lizard: {
    beats: ["paper", "spock"],
    explanations: {
      paper: "Lizard eats Paper",
      spock: "Lizard poisons Spock",
    },
  },
  spock: {
    beats: ["rock", "scissors"],
    explanations: {
      rock: "Spock vaporizes Rock",
      scissors: "Spock smashes Scissors",
    },
  },
};

export const RPSLSpock = () => {
  const [result, setResult] = useState<GameResult | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [scores, setScores] = useState({ player: 0, computer: 0 });

  const play = (playerChoice: Choice) => {
    setIsPlaying(true);

    // Simulate thinking with truly random choice using crypto for better randomness
    setTimeout(() => {
      // Use crypto.getRandomValues for truly random selection
      const randomArray = new Uint32Array(1);
      crypto.getRandomValues(randomArray);
      const randomIndex = randomArray[0] % choices.length;
      const computerChoice = choices[randomIndex].id;
      
      let winner: "player" | "computer" | "tie";
      let explanation: string;

      if (playerChoice === computerChoice) {
        winner = "tie";
        explanation = "It's a tie! Both chose " + playerChoice;
      } else if (rules[playerChoice].beats.includes(computerChoice)) {
        winner = "player";
        explanation = rules[playerChoice].explanations[computerChoice];
        setScores((prev) => ({ ...prev, player: prev.player + 1 }));
      } else {
        winner = "computer";
        explanation = rules[computerChoice].explanations[playerChoice];
        setScores((prev) => ({ ...prev, computer: prev.computer + 1 }));
      }

      setResult({ playerChoice, computerChoice, winner, explanation });
      setIsPlaying(false);
    }, 800);
  };

  const resetGame = () => {
    setResult(null);
    setScores({ player: 0, computer: 0 });
  };

  return (
    <div className="document-card max-w-2xl mx-auto">
      <div className="text-center mb-6">
        <h3 className="font-serif text-2xl font-bold text-foreground mb-2">
          Rock-Paper-Scissors-Lizard-Spock
        </h3>
        <p className="text-muted-foreground">
          The only acceptable method for resolving disputes.
        </p>
      </div>

      {/* Scoreboard */}
      <div className="flex justify-center gap-8 mb-8 p-4 bg-muted/50 rounded-lg">
        <div className="text-center">
          <p className="text-xs uppercase tracking-wider text-muted-foreground">You</p>
          <p className="text-3xl font-serif font-bold text-foreground">{scores.player}</p>
        </div>
        <div className="text-center">
          <p className="text-xs uppercase tracking-wider text-muted-foreground">vs</p>
          <p className="text-lg font-serif text-muted-foreground mt-2">−</p>
        </div>
        <div className="text-center">
          <p className="text-xs uppercase tracking-wider text-muted-foreground">Protocol</p>
          <p className="text-3xl font-serif font-bold text-foreground">{scores.computer}</p>
        </div>
      </div>

      {/* Choice buttons */}
      <div className="flex flex-wrap justify-center gap-3 mb-8">
        {choices.map(({ id, label, icon: Icon }) => (
          <Button
            key={id}
            variant="document"
            size="lg"
            onClick={() => play(id)}
            disabled={isPlaying}
            className={cn(
              "flex flex-col items-center gap-2 h-auto py-4 px-6 min-w-[100px]",
              result?.playerChoice === id && "border-secondary shadow-gold-glow"
            )}
          >
            <Icon className="w-6 h-6" />
            <span className="text-sm">{label}</span>
          </Button>
        ))}
      </div>

      {/* Result display */}
      {isPlaying && (
        <div className="text-center py-8 animate-pulse">
          <p className="font-serif text-xl text-muted-foreground">
            Consulting the Protocol...
          </p>
        </div>
      )}

      {result && !isPlaying && (
        <div className="animate-scale-in">
          <div
            className={cn(
              "text-center p-6 rounded-lg",
              result.winner === "player" && "bg-success/10 border border-success/30",
              result.winner === "computer" && "bg-destructive/10 border border-destructive/30",
              result.winner === "tie" && "bg-secondary/10 border border-secondary/30"
            )}
          >
            <div className="flex justify-center items-center gap-4 mb-4">
              {choices.find((c) => c.id === result.playerChoice)?.icon && (
                <div className="text-center">
                  <p className="text-xs text-muted-foreground mb-1">You</p>
                  {(() => {
                    const Icon = choices.find((c) => c.id === result.playerChoice)!.icon;
                    return <Icon className="w-10 h-10 mx-auto" />;
                  })()}
                </div>
              )}
              <span className="font-serif text-2xl text-muted-foreground">vs</span>
              {choices.find((c) => c.id === result.computerChoice)?.icon && (
                <div className="text-center">
                  <p className="text-xs text-muted-foreground mb-1">Protocol</p>
                  {(() => {
                    const Icon = choices.find((c) => c.id === result.computerChoice)!.icon;
                    return <Icon className="w-10 h-10 mx-auto" />;
                  })()}
                </div>
              )}
            </div>

            <p className="font-serif text-lg text-foreground mb-2">{result.explanation}</p>
            <p
              className={cn(
                "font-mono text-sm uppercase tracking-wider",
                result.winner === "player" && "text-success",
                result.winner === "computer" && "text-destructive",
                result.winner === "tie" && "text-secondary"
              )}
            >
              {result.winner === "player" && "Victory is yours!"}
              {result.winner === "computer" && "The Protocol prevails."}
              {result.winner === "tie" && "A stalemate. Play again."}
            </p>
          </div>

          <div className="flex justify-center gap-4 mt-6">
            <Button variant="protocol" onClick={() => setResult(null)}>
              Play Again
            </Button>
            <Button variant="ghost" onClick={resetGame}>
              Reset Scores
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};
