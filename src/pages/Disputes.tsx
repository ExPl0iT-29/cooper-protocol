import { RPSLSpock } from "@/components/RPSLSpock";
import { Hand, Scissors, FileText, Bug, Cpu } from "lucide-react";

const Disputes = () => {
  return (
    <div className="min-h-screen bg-background pt-24 pb-16 px-4">
      <div className="container mx-auto max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="font-mono text-xs uppercase tracking-widest text-secondary mb-2">
            Conflict Resolution Module
          </p>
          <h1 className="font-serif text-4xl font-bold text-foreground mb-4">
            Dispute Resolution
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto">
            The only scientifically valid method for resolving disagreements. 
            As invented by Sam Kass and Karen Bryla, and popularized by one Dr. Sheldon Cooper.
          </p>
        </div>

        {/* Rules Reference */}
        <div className="document-card mb-8">
          <h3 className="font-serif text-lg font-bold text-foreground mb-4 text-center">
            Official Rules
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 mb-6">
            {[
              { icon: Hand, label: "Rock" },
              { icon: FileText, label: "Paper" },
              { icon: Scissors, label: "Scissors" },
              { icon: Bug, label: "Lizard" },
              { icon: Cpu, label: "Spock" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="text-center">
                <div className="w-12 h-12 mx-auto bg-secondary/10 rounded-full flex items-center justify-center mb-2">
                  <Icon className="w-6 h-6 text-secondary" />
                </div>
                <p className="text-sm font-medium text-foreground">{label}</p>
              </div>
            ))}
          </div>

          <div className="text-center text-sm text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            <p>
              Scissors cuts Paper • Paper covers Rock • Rock crushes Lizard • 
              Lizard poisons Spock • Spock smashes Scissors • Scissors decapitates Lizard • 
              Lizard eats Paper • Paper disproves Spock • Spock vaporizes Rock • Rock crushes Scissors
            </p>
          </div>
        </div>

        {/* The Game */}
        <RPSLSpock />

        {/* Usage Guidelines */}
        <div className="mt-12">
          <h3 className="font-serif text-xl font-bold text-foreground mb-6 text-center">
            Appropriate Use Cases
          </h3>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              {
                title: "Movie Selection",
                desc: "When parties cannot agree on entertainment",
              },
              {
                title: "Chore Assignment",
                desc: "Fair distribution of household duties",
              },
              {
                title: "Restaurant Choice",
                desc: "Breaking the 'I don't care, you pick' deadlock",
              },
              {
                title: "Seat Assignment",
                desc: "Excluding The Spot, which is non-negotiable",
              },
              {
                title: "Thermostat Control",
                desc: "Temperature disputes (72°F remains default)",
              },
              {
                title: "Remote Custody",
                desc: "Determining primary channel selector rights",
              },
            ].map(({ title, desc }) => (
              <div key={title} className="document-card text-center">
                <h4 className="font-serif font-bold text-foreground mb-1">{title}</h4>
                <p className="text-xs text-muted-foreground">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Disputes;
