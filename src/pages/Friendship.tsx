import { FriendshipAlgorithm } from "@/components/FriendshipAlgorithm";

const Friendship = () => {
  return (
    <div className="min-h-screen bg-background pt-24 pb-16 px-4">
      <div className="container mx-auto max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="font-mono text-xs uppercase tracking-widest text-secondary mb-2">
            Social Interaction Module
          </p>
          <h1 className="font-serif text-4xl font-bold text-foreground mb-4">
            The Friendship Algorithm
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto">
            A systematic, scientifically-rigorous approach to acquiring companions. 
            Includes failsafe protocols and recursive interest-matching loops.
          </p>
        </div>

        {/* Algorithm Flowchart Description */}
        <div className="document-card mb-8">
          <h3 className="font-serif text-lg font-bold text-foreground mb-4 text-center">
            Algorithm Overview
          </h3>
          <div className="flex flex-wrap justify-center gap-2 text-sm">
            {[
              "1. Place Call",
              "→",
              "2. Propose Meal",
              "→",
              "3. Hot Beverage",
              "→",
              "4. Activity Loop",
              "→",
              "5. Fallback",
            ].map((step, i) => (
              <span
                key={i}
                className={
                  step === "→"
                    ? "text-secondary font-bold"
                    : "bg-muted px-2 py-1 rounded font-mono"
                }
              >
                {step}
              </span>
            ))}
          </div>
        </div>

        {/* The Algorithm Component */}
        <FriendshipAlgorithm />

        {/* Tips Section */}
        <div className="mt-12 grid md:grid-cols-2 gap-6">
          <div className="document-card">
            <h4 className="font-serif font-bold text-foreground mb-2">
              Pro Tips
            </h4>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li>• The hot beverage step has a 73% success rate</li>
              <li>• Avoid mentioning your IQ in the first interaction</li>
              <li>• Model trains are statistically underappreciated</li>
            </ul>
          </div>
          <div className="document-card">
            <h4 className="font-serif font-bold text-foreground mb-2">
              Warning Signs
            </h4>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li>• More than 5 rejections indicates incompatibility</li>
              <li>• "Let me check my calendar" usually means no</li>
              <li>• If they sit in your spot, terminate protocol</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Friendship;
