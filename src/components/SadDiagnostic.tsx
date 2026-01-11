import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Frown, Coffee, MessageCircle, ArrowRight, RotateCcw, CheckCircle2, XCircle, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";

type DiagnosticStep = 
  | "start"
  | "crying_check"
  | "offer_beverage"
  | "crisis_check"
  | "there_there"
  | "move_on"
  | "complete";

interface StepData {
  title: string;
  description: string;
  icon: React.ReactNode;
  options?: { label: string; next: DiagnosticStep; variant?: "default" | "destructive" | "outline" }[];
  result?: { type: "success" | "neutral" | "dismiss"; action: string; note: string };
}

const diagnosticSteps: Record<DiagnosticStep, StepData> = {
  start: {
    title: "Emotional State Detection Initiated",
    description: "A roommate or acquaintance appears to be experiencing negative emotions. This diagnostic will guide you through the appropriate response protocol.",
    icon: <HelpCircle className="w-12 h-12" />,
    options: [
      { label: "Begin Diagnostic", next: "crying_check" },
    ],
  },
  crying_check: {
    title: "Step 1: Lacrimation Assessment",
    description: "Observe the subject carefully. Is the person currently producing tears (crying)?",
    icon: <Frown className="w-12 h-12" />,
    options: [
      { label: "Yes, they are crying", next: "offer_beverage" },
      { label: "No visible tears", next: "crisis_check", variant: "outline" },
    ],
  },
  offer_beverage: {
    title: "Protocol: Hot Beverage Deployment",
    description: "The subject is in emotional distress. Standard protocol requires offering a hot beverage. This provides comfort and gives you time to formulate an escape plan if needed.",
    icon: <Coffee className="w-12 h-12" />,
    result: {
      type: "success",
      action: "Offer a hot beverage",
      note: "Tea is preferred. Coffee is acceptable. Hot cocoa for severe cases. Do NOT attempt to discuss the source of distress.",
    },
  },
  crisis_check: {
    title: "Step 2: Crisis Documentation Review",
    description: "Consult your mental database of documented crises. Is this sadness related to a known, pre-approved emotional event?",
    icon: <MessageCircle className="w-12 h-12" />,
    options: [
      { label: "Yes, documented crisis", next: "there_there" },
      { label: "No documentation found", next: "move_on", variant: "outline" },
    ],
  },
  there_there: {
    title: "Protocol: Verbal Comfort Emission",
    description: "The crisis is documented and therefore valid. Proceed with standardized comfort phrase delivery.",
    icon: <MessageCircle className="w-12 h-12" />,
    result: {
      type: "success",
      action: 'Say "There, there"',
      note: "Repeat 2-3 times with approximately 1.5 seconds between utterances. An awkward shoulder pat is optional but not recommended.",
    },
  },
  move_on: {
    title: "Protocol: Strategic Disengagement",
    description: "No tears detected. No documented crisis found. The emotional state does not meet intervention thresholds. You may proceed with your day.",
    icon: <ArrowRight className="w-12 h-12" />,
    result: {
      type: "dismiss",
      action: "Move on",
      note: "This is not your problem. Return to your regularly scheduled activities. If pressed, suggest they consult a qualified professional or perhaps a different roommate.",
    },
  },
  complete: {
    title: "Diagnostic Complete",
    description: "You have successfully navigated an emotional situation using science and protocol.",
    icon: <CheckCircle2 className="w-12 h-12" />,
  },
};

const documentedCrises = [
  "Death of a pet (including fish)",
  "Relationship termination",
  "Loss of employment",
  "Failed academic examination",
  "Cancellation of favorite TV show",
  "Server downtime exceeding 4 hours",
  "Discovery of lactose intolerance",
  "Comic book store closure",
];

export const SadDiagnostic = () => {
  const [currentStep, setCurrentStep] = useState<DiagnosticStep>("start");
  const [history, setHistory] = useState<DiagnosticStep[]>([]);

  const step = diagnosticSteps[currentStep];

  const goToStep = (next: DiagnosticStep) => {
    setHistory(prev => [...prev, currentStep]);
    setCurrentStep(next);
  };

  const goBack = () => {
    if (history.length > 0) {
      const prev = history[history.length - 1];
      setHistory(h => h.slice(0, -1));
      setCurrentStep(prev);
    }
  };

  const reset = () => {
    setCurrentStep("start");
    setHistory([]);
  };

  const isResult = !!step.result;
  const progress = currentStep === "start" ? 0 
    : currentStep === "crying_check" ? 25 
    : currentStep === "crisis_check" ? 50 
    : isResult ? 100 : 75;

  return (
    <div className="max-w-2xl mx-auto">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between text-xs font-mono text-muted-foreground mb-2">
          <span>Start</span>
          <span>Assessment</span>
          <span>Protocol</span>
        </div>
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <div 
            className="h-full bg-secondary transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Diagnostic Card */}
      <div className={cn(
        "border-2 rounded-lg overflow-hidden transition-all duration-300",
        isResult && step.result?.type === "success" ? "border-success" 
          : isResult && step.result?.type === "dismiss" ? "border-muted-foreground" 
          : "border-border"
      )}>
        {/* Header */}
        <div className={cn(
          "px-6 py-4 border-b",
          isResult && step.result?.type === "success" ? "bg-success/10 border-success/30" 
            : isResult && step.result?.type === "dismiss" ? "bg-muted border-border" 
            : "bg-card border-border"
        )}>
          <div className="flex items-center gap-4">
            <div className={cn(
              "w-16 h-16 rounded-full flex items-center justify-center",
              isResult && step.result?.type === "success" ? "bg-success/20 text-success" 
                : isResult && step.result?.type === "dismiss" ? "bg-muted-foreground/20 text-muted-foreground" 
                : "bg-secondary/20 text-secondary"
            )}>
              {step.icon}
            </div>
            <div>
              <h2 className="font-serif text-xl font-bold text-foreground">
                {step.title}
              </h2>
              <p className="font-mono text-xs text-muted-foreground">
                Step {history.length + 1} of Diagnostic
              </p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 bg-card">
          <p className="text-muted-foreground leading-relaxed mb-6">
            {step.description}
          </p>

          {/* Result Display */}
          {isResult && step.result && (
            <div className={cn(
              "p-6 rounded-lg border-2 mb-6",
              step.result.type === "success" ? "bg-success/5 border-success/30" : "bg-muted/50 border-border"
            )}>
              <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-2">
                Recommended Action
              </p>
              <p className={cn(
                "font-serif text-2xl font-bold mb-4",
                step.result.type === "success" ? "text-success" : "text-foreground"
              )}>
                {step.result.action}
              </p>
              <p className="text-sm text-muted-foreground">
                {step.result.note}
              </p>
            </div>
          )}

          {/* Options */}
          {step.options && (
            <div className="space-y-3">
              {step.options.map((option, index) => (
                <Button
                  key={index}
                  variant={option.variant === "outline" ? "outline" : "gold"}
                  size="lg"
                  className="w-full justify-between"
                  onClick={() => goToStep(option.next)}
                >
                  {option.label}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              ))}
            </div>
          )}

          {/* Result Actions */}
          {isResult && (
            <div className="flex gap-3">
              <Button
                variant="protocol"
                size="lg"
                className="flex-1"
                onClick={reset}
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                New Diagnostic
              </Button>
            </div>
          )}
        </div>

        {/* Navigation */}
        {history.length > 0 && !isResult && (
          <div className="px-6 py-3 bg-muted/30 border-t border-border">
            <Button variant="ghost" size="sm" onClick={goBack}>
              ← Go Back
            </Button>
          </div>
        )}
      </div>

      {/* Reference: Documented Crises */}
      {currentStep === "crisis_check" && (
        <div className="mt-6 p-4 bg-muted/50 rounded-lg border border-border">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-3">
            Pre-Approved Documented Crises (Reference)
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-muted-foreground">
            {documentedCrises.map((crisis, i) => (
              <div key={i} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" />
                <span>{crisis}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Flowchart Legend */}
      <div className="mt-8 p-4 bg-card rounded-lg border border-border">
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-3 text-center">
          Algorithm Flowchart
        </p>
        <div className="flex flex-col items-center gap-2 text-sm">
          <div className="px-4 py-2 bg-secondary/20 rounded border border-secondary text-foreground font-medium">
            Is person crying?
          </div>
          <div className="flex items-center gap-8">
            <div className="flex flex-col items-center gap-2">
              <span className="text-xs text-success font-mono">YES</span>
              <div className="w-px h-4 bg-success" />
              <div className="px-3 py-1 bg-success/20 rounded text-success text-xs">
                Hot Beverage
              </div>
            </div>
            <div className="flex flex-col items-center gap-2">
              <span className="text-xs text-muted-foreground font-mono">NO</span>
              <div className="w-px h-4 bg-muted-foreground" />
              <div className="px-3 py-1 bg-muted rounded text-muted-foreground text-xs">
                Documented Crisis?
              </div>
              <div className="flex items-center gap-4">
                <div className="flex flex-col items-center gap-1">
                  <span className="text-xs text-success font-mono">YES</span>
                  <div className="px-2 py-0.5 bg-success/20 rounded text-success text-xs">
                    "There, there"
                  </div>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <span className="text-xs text-muted-foreground font-mono">NO</span>
                  <div className="px-2 py-0.5 bg-muted rounded text-muted-foreground text-xs">
                    Move on
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
