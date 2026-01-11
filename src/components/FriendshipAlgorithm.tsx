import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { Phone, Coffee, Utensils, Gamepad2, ArrowRight, ArrowDown, RotateCcw, CheckCircle, XCircle, HelpCircle } from "lucide-react";

type Step = 
  | "start" 
  | "call" 
  | "meal" 
  | "beverage" 
  | "activity" 
  | "interests" 
  | "least_objectionable" 
  | "success" 
  | "failure";

interface Interest {
  name: string;
  rejected: boolean;
}

const defaultInterests: Interest[] = [
  { name: "Model Trains", rejected: false },
  { name: "Klingon Boggle", rejected: false },
  { name: "Physics Documentaries", rejected: false },
  { name: "Comic Book Reading", rejected: false },
  { name: "Vintage Video Games", rejected: false },
  { name: "Star Trek Marathons", rejected: false },
  { name: "Rock-Paper-Scissors-Lizard-Spock", rejected: false },
  { name: "Paintball", rejected: false },
];

export const FriendshipAlgorithm = () => {
  const [step, setStep] = useState<Step>("start");
  const [friendName, setFriendName] = useState("");
  const [interests, setInterests] = useState<Interest[]>(defaultInterests);
  const [currentInterestIndex, setCurrentInterestIndex] = useState(0);
  const [rejectionCount, setRejectionCount] = useState(0);
  const [selectedActivity, setSelectedActivity] = useState("");

  const reset = () => {
    setStep("start");
    setFriendName("");
    setInterests(defaultInterests.map(i => ({ ...i, rejected: false })));
    setCurrentInterestIndex(0);
    setRejectionCount(0);
    setSelectedActivity("");
  };

  const handleInterestResponse = (accepted: boolean) => {
    if (accepted) {
      setSelectedActivity(interests[currentInterestIndex].name);
      setStep("success");
    } else {
      const newInterests = [...interests];
      newInterests[currentInterestIndex].rejected = true;
      setInterests(newInterests);
      
      const newRejectionCount = rejectionCount + 1;
      setRejectionCount(newRejectionCount);
      
      if (newRejectionCount >= 5) {
        setStep("least_objectionable");
      } else if (currentInterestIndex < interests.length - 1) {
        setCurrentInterestIndex(currentInterestIndex + 1);
      } else {
        setStep("least_objectionable");
      }
    }
  };

  // Get current step index for highlighting
  const getStepIndex = (): number => {
    switch (step) {
      case "start": return 0;
      case "call": return 1;
      case "meal": return 2;
      case "beverage": return 3;
      case "activity": return 4;
      case "interests": return 5;
      case "least_objectionable": return 6;
      case "success": return 7;
      case "failure": return -1;
      default: return 0;
    }
  };

  const renderStep = () => {
    switch (step) {
      case "start":
        return (
          <div className="text-center space-y-6 animate-fade-in">
            <div className="w-20 h-20 mx-auto bg-secondary/20 rounded-full flex items-center justify-center">
              <Phone className="w-10 h-10 text-secondary" />
            </div>
            <div>
              <h3 className="font-serif text-xl font-bold text-foreground mb-2">
                Initialize Friendship Protocol
              </h3>
              <p className="text-muted-foreground mb-4">
                Enter the name of your potential friend to begin the algorithm.
              </p>
            </div>
            <div className="max-w-xs mx-auto space-y-4">
              <Input
                placeholder="Potential Friend's Name"
                value={friendName}
                onChange={(e) => setFriendName(e.target.value)}
                className="text-center"
              />
              <Button
                variant="protocol"
                onClick={() => setStep("call")}
                disabled={!friendName.trim()}
                className="w-full"
              >
                Begin Algorithm
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        );

      case "call":
        return (
          <div className="text-center space-y-6 animate-fade-in">
            <div className="font-mono text-xs text-muted-foreground mb-4">
              STEP 1: INITIATE CONTACT
            </div>
            <p className="font-serif text-lg text-foreground">
              Place a phone call to <span className="text-secondary font-bold">{friendName}</span>
            </p>
            <p className="text-muted-foreground">
              Did they answer?
            </p>
            <div className="flex justify-center gap-4">
              <Button variant="gold" onClick={() => setStep("meal")}>
                <CheckCircle className="w-4 h-4 mr-2" />
                Yes
              </Button>
              <Button variant="outline" onClick={() => setStep("failure")}>
                <XCircle className="w-4 h-4 mr-2" />
                No
              </Button>
            </div>
          </div>
        );

      case "meal":
        return (
          <div className="text-center space-y-6 animate-fade-in">
            <div className="w-16 h-16 mx-auto bg-secondary/20 rounded-full flex items-center justify-center">
              <Utensils className="w-8 h-8 text-secondary" />
            </div>
            <div className="font-mono text-xs text-muted-foreground">
              STEP 2: PROPOSE SHARED MEAL
            </div>
            <p className="font-serif text-lg text-foreground">
              Would {friendName} like to share a meal with you?
            </p>
            <div className="flex justify-center gap-4">
              <Button variant="gold" onClick={() => {
                setSelectedActivity("Shared Meal");
                setStep("success");
              }}>
                Yes!
              </Button>
              <Button variant="outline" onClick={() => setStep("beverage")}>
                No
              </Button>
            </div>
          </div>
        );

      case "beverage":
        return (
          <div className="text-center space-y-6 animate-fade-in">
            <div className="w-16 h-16 mx-auto bg-secondary/20 rounded-full flex items-center justify-center">
              <Coffee className="w-8 h-8 text-secondary" />
            </div>
            <div className="font-mono text-xs text-muted-foreground">
              STEP 3: PROPOSE HOT BEVERAGE
            </div>
            <p className="font-serif text-lg text-foreground">
              How about a hot beverage?
            </p>
            <p className="text-sm text-muted-foreground">
              (Tea is the social lubricant of the intellectual)
            </p>
            <div className="flex justify-center gap-4">
              <Button variant="gold" onClick={() => {
                setSelectedActivity("Hot Beverage");
                setStep("success");
              }}>
                Yes!
              </Button>
              <Button variant="outline" onClick={() => setStep("activity")}>
                No
              </Button>
            </div>
          </div>
        );

      case "activity":
        return (
          <div className="text-center space-y-6 animate-fade-in">
            <div className="w-16 h-16 mx-auto bg-secondary/20 rounded-full flex items-center justify-center">
              <Gamepad2 className="w-8 h-8 text-secondary" />
            </div>
            <div className="font-mono text-xs text-muted-foreground">
              STEP 4: RECREATIONAL ACTIVITY LOOP
            </div>
            <p className="font-serif text-lg text-foreground">
              Perhaps a recreational activity would be agreeable?
            </p>
            <div className="flex justify-center gap-4">
              <Button variant="gold" onClick={() => setStep("interests")}>
                Proceed to Activity Selection
              </Button>
              <Button variant="outline" onClick={() => setStep("least_objectionable")}>
                Skip to Fallback
              </Button>
            </div>
          </div>
        );

      case "interests":
        const currentInterest = interests[currentInterestIndex];
        return (
          <div className="text-center space-y-6 animate-fade-in">
            <div className="font-mono text-xs text-muted-foreground">
              INTEREST LOOP • Attempt {currentInterestIndex + 1} of {interests.length}
            </div>
            <div className="flex justify-center gap-2 mb-4">
              {interests.map((interest, i) => (
                <div
                  key={i}
                  className={cn(
                    "w-3 h-3 rounded-full transition-colors",
                    i === currentInterestIndex && "bg-secondary",
                    i < currentInterestIndex && interest.rejected && "bg-destructive/50",
                    i < currentInterestIndex && !interest.rejected && "bg-success",
                    i > currentInterestIndex && "bg-muted"
                  )}
                />
              ))}
            </div>
            <p className="font-serif text-lg text-foreground">
              Does {friendName} enjoy...
            </p>
            <p className="text-2xl font-serif font-bold text-secondary">
              {currentInterest.name}?
            </p>
            <div className="flex justify-center gap-4">
              <Button variant="gold" onClick={() => handleInterestResponse(true)}>
                <CheckCircle className="w-4 h-4 mr-2" />
                Yes!
              </Button>
              <Button variant="outline" onClick={() => handleInterestResponse(false)}>
                <XCircle className="w-4 h-4 mr-2" />
                No
              </Button>
            </div>
            {rejectionCount >= 3 && (
              <p className="text-xs text-destructive animate-pulse">
                Warning: {5 - rejectionCount} rejection(s) until "Least Objectionable Activity" fallback
              </p>
            )}
          </div>
        );

      case "least_objectionable":
        return (
          <div className="text-center space-y-6 animate-fade-in">
            <div className="w-16 h-16 mx-auto bg-destructive/20 rounded-full flex items-center justify-center">
              <RotateCcw className="w-8 h-8 text-destructive" />
            </div>
            <div className="font-mono text-xs text-destructive">
              LOOP TERMINATED • FALLBACK PROTOCOL
            </div>
            <p className="font-serif text-lg text-foreground">
              Too many rejections detected.
            </p>
            <p className="text-muted-foreground">
              Defaulting to: <span className="font-bold">Least Objectionable Activity</span>
            </p>
            <div className="p-4 bg-muted/50 rounded-lg">
              <p className="text-sm text-muted-foreground">
                Suggested Activity: <span className="font-bold text-foreground">Sitting in Companionable Silence</span>
              </p>
            </div>
            <Button variant="protocol" onClick={() => {
              setSelectedActivity("Sitting in Companionable Silence");
              setStep("success");
            }}>
              Accept Fallback
            </Button>
          </div>
        );

      case "success":
        return (
          <div className="text-center space-y-6 animate-fade-in">
            <div className="w-20 h-20 mx-auto bg-success/20 rounded-full flex items-center justify-center">
              <CheckCircle className="w-10 h-10 text-success" />
            </div>
            <div className="font-mono text-xs text-success">
              ALGORITHM COMPLETE • FRIENDSHIP INITIATED
            </div>
            <p className="font-serif text-xl font-bold text-foreground">
              Friendship with {friendName} established!
            </p>
            <div className="p-4 bg-success/10 border border-success/30 rounded-lg">
              <p className="text-sm text-muted-foreground">Bonding Activity:</p>
              <p className="font-serif text-lg font-bold text-foreground">{selectedActivity}</p>
            </div>
            <Button variant="gold" onClick={reset}>
              <RotateCcw className="w-4 h-4 mr-2" />
              Run Algorithm Again
            </Button>
          </div>
        );

      case "failure":
        return (
          <div className="text-center space-y-6 animate-fade-in">
            <div className="w-20 h-20 mx-auto bg-destructive/20 rounded-full flex items-center justify-center">
              <XCircle className="w-10 h-10 text-destructive" />
            </div>
            <div className="font-mono text-xs text-destructive">
              ALGORITHM FAILED • NO CONNECTION ESTABLISHED
            </div>
            <p className="font-serif text-xl font-bold text-foreground">
              {friendName} did not answer.
            </p>
            <p className="text-muted-foreground">
              Perhaps they are busy. Or perhaps they have caller ID.
            </p>
            <Button variant="protocol" onClick={reset}>
              <RotateCcw className="w-4 h-4 mr-2" />
              Try Again
            </Button>
          </div>
        );
    }
  };

  const currentStepIndex = getStepIndex();

  return (
    <div className="space-y-8">
      {/* The Whiteboard Flowchart - BBT Style */}
      <div className="bg-card border-2 border-border rounded-lg p-6 shadow-lg overflow-x-auto">
        <div className="text-center mb-4">
          <h3 className="font-serif text-lg font-bold text-foreground">
            Friendship Algorithm Flowchart
          </h3>
          <p className="text-xs text-muted-foreground font-mono">
            As documented on the apartment whiteboard
          </p>
        </div>
        
        {/* Flowchart */}
        <div className="min-w-[600px] flex flex-col items-center gap-2 py-4">
          {/* Row 1: Start */}
          <div className={cn(
            "px-6 py-3 rounded-full border-2 font-mono text-sm transition-all",
            currentStepIndex === 0 
              ? "bg-secondary text-secondary-foreground border-secondary shadow-lg scale-105" 
              : currentStepIndex > 0 
                ? "bg-success/20 border-success text-success" 
                : "bg-muted border-border text-muted-foreground"
          )}>
            START
          </div>
          <ArrowDown className="w-4 h-4 text-muted-foreground" />
          
          {/* Row 2: Place Call */}
          <div className={cn(
            "px-6 py-3 border-2 font-mono text-sm transition-all",
            currentStepIndex === 1 
              ? "bg-secondary text-secondary-foreground border-secondary shadow-lg scale-105" 
              : currentStepIndex > 1 
                ? "bg-success/20 border-success text-success" 
                : "bg-muted border-border text-muted-foreground"
          )}>
            Place Phone Call
          </div>
          <ArrowDown className="w-4 h-4 text-muted-foreground" />
          
          {/* Row 3: Call Answer Decision */}
          <div className="flex items-center gap-4">
            <div className="text-xs text-destructive font-mono">NO</div>
            <div className={cn(
              "w-24 h-24 rotate-45 border-2 flex items-center justify-center transition-all",
              currentStepIndex === 1 
                ? "bg-secondary/20 border-secondary" 
                : "bg-muted border-border"
            )}>
              <HelpCircle className="w-6 h-6 -rotate-45 text-foreground" />
            </div>
            <div className="text-xs text-success font-mono">YES</div>
          </div>
          <div className="flex gap-24 items-start">
            <div className="flex flex-col items-center">
              <ArrowDown className="w-4 h-4 text-destructive" />
              <div className={cn(
                "px-4 py-2 rounded border-2 font-mono text-xs mt-2",
                step === "failure" 
                  ? "bg-destructive text-destructive-foreground border-destructive" 
                  : "bg-muted border-border text-muted-foreground"
              )}>
                END (No Answer)
              </div>
            </div>
            <div className="flex flex-col items-center">
              <ArrowDown className="w-4 h-4 text-success" />
            </div>
          </div>
          
          {/* Row 4: Propose Meal */}
          <div className={cn(
            "px-6 py-3 border-2 font-mono text-sm transition-all",
            currentStepIndex === 2 
              ? "bg-secondary text-secondary-foreground border-secondary shadow-lg scale-105" 
              : currentStepIndex > 2 
                ? "bg-success/20 border-success text-success" 
                : "bg-muted border-border text-muted-foreground"
          )}>
            Propose Shared Meal
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-muted-foreground">NO →</span>
            <ArrowDown className="w-4 h-4 text-muted-foreground" />
          </div>
          
          {/* Row 5: Hot Beverage */}
          <div className={cn(
            "px-6 py-3 border-2 font-mono text-sm transition-all",
            currentStepIndex === 3 
              ? "bg-secondary text-secondary-foreground border-secondary shadow-lg scale-105" 
              : currentStepIndex > 3 
                ? "bg-success/20 border-success text-success" 
                : "bg-muted border-border text-muted-foreground"
          )}>
            Hot Beverage?
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-muted-foreground">NO →</span>
            <ArrowDown className="w-4 h-4 text-muted-foreground" />
          </div>
          
          {/* Row 6: Recreational Activity */}
          <div className={cn(
            "px-6 py-3 border-2 font-mono text-sm transition-all",
            currentStepIndex === 4 
              ? "bg-secondary text-secondary-foreground border-secondary shadow-lg scale-105" 
              : currentStepIndex > 4 
                ? "bg-success/20 border-success text-success" 
                : "bg-muted border-border text-muted-foreground"
          )}>
            Recreational Activity
          </div>
          <ArrowDown className="w-4 h-4 text-muted-foreground" />
          
          {/* Row 7: Interest Loop */}
          <div className="relative">
            <div className={cn(
              "px-6 py-4 border-2 rounded-lg font-mono text-sm transition-all",
              currentStepIndex === 5 
                ? "bg-secondary text-secondary-foreground border-secondary shadow-lg" 
                : currentStepIndex > 5 
                  ? "bg-success/20 border-success text-success" 
                  : "bg-muted border-border text-muted-foreground"
            )}>
              <div className="text-center">
                <p className="font-bold mb-1">LOOP: "Do you like [Interest]?"</p>
                <p className="text-xs opacity-80">If NO → Try next interest</p>
                <p className="text-xs opacity-80">If NO_COUNT &gt; 5 → Exit loop</p>
              </div>
            </div>
            {/* Loop Arrow */}
            <div className="absolute -right-12 top-1/2 -translate-y-1/2 flex flex-col items-center">
              <div className="w-8 h-px bg-muted-foreground"></div>
              <div className="w-px h-16 bg-muted-foreground"></div>
              <ArrowDown className="w-4 h-4 text-muted-foreground rotate-180 -mt-2" />
            </div>
          </div>
          <ArrowDown className="w-4 h-4 text-muted-foreground" />
          
          {/* Row 8: Fallback */}
          <div className={cn(
            "px-6 py-3 border-2 border-dashed font-mono text-sm transition-all",
            currentStepIndex === 6 
              ? "bg-destructive/20 text-destructive border-destructive shadow-lg" 
              : "bg-muted border-border text-muted-foreground"
          )}>
            Least Objectionable Activity
          </div>
          <ArrowDown className="w-4 h-4 text-muted-foreground" />
          
          {/* Row 9: End Success */}
          <div className={cn(
            "px-6 py-3 rounded-full border-2 font-mono text-sm transition-all",
            currentStepIndex === 7 || step === "success"
              ? "bg-success text-success-foreground border-success shadow-lg scale-105" 
              : "bg-muted border-border text-muted-foreground"
          )}>
            FRIENDSHIP ACQUIRED ✓
          </div>
        </div>
      </div>

      {/* Interactive Algorithm */}
      <div className="document-card max-w-xl mx-auto">
        <div className="text-center mb-8">
          <h3 className="font-serif text-2xl font-bold text-foreground mb-2">
            Execute Algorithm
          </h3>
          <p className="text-muted-foreground">
            Follow the flowchart above interactively
          </p>
        </div>

        {renderStep()}
      </div>
    </div>
  );
};