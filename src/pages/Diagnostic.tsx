import { SadDiagnostic } from "@/components/SadDiagnostic";

const Diagnostic = () => {
  return (
    <div className="min-h-screen bg-background pt-24 pb-16 px-4">
      <div className="container mx-auto max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="font-mono text-xs uppercase tracking-widest text-secondary mb-2">
            Emotional Response Protocol
          </p>
          <h1 className="font-serif text-4xl font-bold text-foreground mb-4">
            "Why Are You Sad?" Diagnostic
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto">
            A systematic approach to handling emotional roommates and acquaintances. 
            Follow the algorithm to determine the appropriate level of engagement.
          </p>
        </div>

        {/* Diagnostic Tool */}
        <SadDiagnostic />

        {/* Disclaimer */}
        <div className="mt-12 p-4 bg-muted/50 rounded border border-border text-center">
          <p className="text-xs text-muted-foreground font-mono">
            Note: This diagnostic is not a substitute for genuine human empathy, which the 
            designer acknowledges exists but finds inefficient. If subject remains distressed 
            after protocol completion, consider delegating to a more emotionally available party.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Diagnostic;
