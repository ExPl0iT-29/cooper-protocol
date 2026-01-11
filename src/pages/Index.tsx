import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { FileText, Users, Gamepad2, ChevronRight, Scale, Stamp, BookOpen } from "lucide-react";
import apartmentFlag from "@/assets/apartment-flag.webp";

const Index = () => {
  return (
    <div className="min-h-screen bg-primary overflow-hidden">
      {/* Dramatic Hero */}
      <section className="relative min-h-screen flex items-center justify-center px-4">
        {/* Layered Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary via-primary to-[hsl(222,60%,12%)]" />
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: `repeating-linear-gradient(
            0deg,
            transparent,
            transparent 50px,
            hsl(43, 96%, 56%) 50px,
            hsl(43, 96%, 56%) 51px
          )`
        }} />
        
        {/* Floating Seal/Flag */}
        <div className="absolute top-8 right-8 md:top-16 md:right-16 opacity-20">
          <Scale className="w-32 h-32 md:w-48 md:h-48 text-secondary rotate-12" />
        </div>
        
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          {/* The Official Flag */}
          <div className="mb-8 inline-block">
            <div className="relative">
              <img 
                src={apartmentFlag} 
                alt="Official Apartment Flag - Gold Lion Rampant on Azure" 
                className="w-48 h-auto md:w-64 mx-auto rounded shadow-2xl border-4 border-secondary/30"
              />
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-secondary text-secondary-foreground text-xs font-mono px-3 py-1 rounded-full whitespace-nowrap">
                SECTION 9 • OFFICIAL FLAG
              </div>
            </div>
          </div>

          {/* Main Title - Dramatic Typography */}
          <h1 className="font-serif text-primary-foreground mb-6">
            <span className="block text-lg md:text-xl font-mono uppercase tracking-[0.3em] text-secondary mb-4 opacity-90">
              Pursuant to Article I, Section 1
            </span>
            <span className="block text-5xl md:text-8xl font-black leading-none tracking-tight">
              THE COOPER
            </span>
            <span className="block text-5xl md:text-8xl font-black leading-none tracking-tight text-secondary mt-2">
              PROTOCOL
            </span>
          </h1>

          {/* Legal Subtitle */}
          <div className="max-w-2xl mx-auto mb-12">
            <p className="text-primary-foreground/60 font-mono text-xs md:text-sm uppercase tracking-widest mb-4">
              Est. 2003 • Apartment 4A • Pasadena, California
            </p>
            <p className="text-primary-foreground/80 text-lg md:text-xl leading-relaxed font-serif italic">
              "A comprehensive legal framework governing the complex dynamics of cohabitation, 
              interpersonal relationships, and apocalyptic contingencies."
            </p>
          </div>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild variant="gold" size="xl" className="min-w-[240px] text-lg">
              <Link to="/contracts">
                <Stamp className="w-5 h-5 mr-2" />
                Draft Agreement
              </Link>
            </Button>
            <Button asChild variant="protocol" size="xl" className="min-w-[240px] text-lg">
              <Link to="/friendship">
                <BookOpen className="w-5 h-5 mr-2" />
                View Protocols
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Quick Stats Bar */}
      <section className="bg-secondary py-4">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 text-secondary-foreground font-mono text-sm">
            <div className="flex items-center gap-2">
              <span className="font-bold text-2xl">72°F</span>
              <span className="opacity-70">Thermostat Setting</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-2xl">3</span>
              <span className="opacity-70">Strike Limit</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-2xl">∞</span>
              <span className="opacity-70">Dimensions Covered</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-2xl">0,0,0,0</span>
              <span className="opacity-70">The Spot™</span>
            </div>
          </div>
        </div>
      </section>

      {/* Core Modules - Document Style */}
      <section className="py-24 px-4 bg-background">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
              Available Legal Instruments
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
              Core Modules
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Contract Generator */}
            <Link to="/contracts" className="group">
              <div className="h-full bg-card border-2 border-border hover:border-secondary transition-colors rounded-none p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-20 h-20 bg-secondary/10 transform rotate-45 translate-x-10 -translate-y-10" />
                <FileText className="w-12 h-12 text-secondary mb-6" />
                <h3 className="font-serif text-2xl font-bold text-foreground mb-3">
                  Contract Generator
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Draft legally binding agreements with customizable clauses covering roommate obligations, 
                  relationship protocols, and disaster contingencies.
                </p>
                <div className="font-mono text-xs text-secondary flex items-center gap-2 group-hover:gap-4 transition-all">
                  ARTICLE II <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            </Link>

            {/* Friendship Algorithm */}
            <Link to="/friendship" className="group">
              <div className="h-full bg-card border-2 border-border hover:border-secondary transition-colors rounded-none p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-20 h-20 bg-secondary/10 transform rotate-45 translate-x-10 -translate-y-10" />
                <Users className="w-12 h-12 text-secondary mb-6" />
                <h3 className="font-serif text-2xl font-bold text-foreground mb-3">
                  Friendship Algorithm
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  A recursive, scientifically-designed flowchart system for the systematic acquisition 
                  and maintenance of human friendships.
                </p>
                <div className="font-mono text-xs text-secondary flex items-center gap-2 group-hover:gap-4 transition-all">
                  APPENDIX C <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            </Link>

            {/* Dispute Resolution */}
            <Link to="/disputes" className="group">
              <div className="h-full bg-card border-2 border-border hover:border-secondary transition-colors rounded-none p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-20 h-20 bg-secondary/10 transform rotate-45 translate-x-10 -translate-y-10" />
                <Gamepad2 className="w-12 h-12 text-secondary mb-6" />
                <h3 className="font-serif text-2xl font-bold text-foreground mb-3">
                  Dispute Resolution
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Settle disagreements through the only scientifically valid method: 
                  Rock-Paper-Scissors-Lizard-Spock arbitration.
                </p>
                <div className="font-mono text-xs text-secondary flex items-center gap-2 group-hover:gap-4 transition-all">
                  EXHIBIT D <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Legal Notice Footer */}
      <footer className="bg-primary text-primary-foreground py-12 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <img 
            src={apartmentFlag} 
            alt="Official Flag" 
            className="w-16 h-auto mx-auto mb-6 opacity-80"
          />
          <p className="font-mono text-xs uppercase tracking-widest text-primary-foreground/60 mb-4">
            The Cooper Protocol • Version 1.0 (Alpha) • © {new Date().getFullYear()}
          </p>
          <p className="text-primary-foreground/40 text-sm max-w-xl mx-auto font-serif italic">
            "I'm not crazy. My mother had me tested."
          </p>
          <div className="mt-8 pt-8 border-t border-primary-foreground/10">
            <p className="font-mono text-xs text-primary-foreground/30">
              This protocol is binding in all dimensions, timelines, and parallel universes.
              <br />
              WiFi Password: pennyisafreeloader (No spaces)
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
