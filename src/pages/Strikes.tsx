import { StrikeCounter } from "@/components/StrikeCounter";
import { useToast } from "@/hooks/use-toast";

const Strikes = () => {
  const { toast } = useToast();

  const handleBanishment = () => {
    toast({
      title: "BANISHMENT EXECUTED",
      description: "Pack your bags. You have 24 hours to vacate.",
      variant: "destructive",
    });
  };

  return (
    <div className="min-h-screen bg-background pt-24 pb-16 px-4">
      <div className="container mx-auto max-w-2xl">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="font-mono text-xs uppercase tracking-widest text-secondary mb-2">
            Behavioral Enforcement System
          </p>
          <h1 className="font-serif text-4xl font-bold text-foreground mb-4">
            Strike Counter
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Per The Cooper Protocol, violations of the Roommate Agreement result in strikes. 
            Accumulation of three (3) strikes results in immediate banishment from the premises.
          </p>
        </div>

        {/* Strike Counter */}
        <StrikeCounter onBanishment={handleBanishment} />

        {/* Legal Notice */}
        <div className="mt-8 p-4 bg-muted/50 rounded border border-border text-center">
          <p className="text-xs text-muted-foreground font-mono">
            Strikes may be issued by Party A at their sole discretion. Appeals may be submitted 
            via Form SR-3 ("Strike Review Request") but are generally denied. The decision of 
            Party A is final and binding in all dimensions.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Strikes;
