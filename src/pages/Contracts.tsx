import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { ClauseToggle } from "@/components/ClauseToggle";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FileText, Heart, Download, Stamp, Printer, Scale } from "lucide-react";
import apartmentFlag from "@/assets/apartment-flag.webp";

interface Clause {
  id: string;
  title: string;
  description: string;
  category: "disaster" | "future" | "daily";
  enabled: boolean;
}

const roommateClausesData: Clause[] = [
  {
    id: "skynet",
    title: "The Skynet Clause",
    description: "The Roommate agrees to help destroy any AI created by the other party that turns evil and attempts to take over the earth.",
    category: "disaster",
    enabled: true,
  },
  {
    id: "godzilla",
    title: "The Godzilla Clause",
    description: "In the event of a monster attack on Tokyo, the Roommate agrees to assist in destroying said monster using any means necessary.",
    category: "disaster",
    enabled: false,
  },
  {
    id: "bodysnatchers",
    title: "Body Snatchers Protocol",
    description: "The Roommate agrees to help destroy any person they know who has been replaced by an alien pod or similar extraterrestrial entity.",
    category: "disaster",
    enabled: true,
  },
  {
    id: "zombie",
    title: "Zombie Contingency (74C)",
    description: "If either party turns into a zombie, the other is prohibited from killing them, presumably so they can be cured when science advances sufficiently.",
    category: "disaster",
    enabled: false,
  },
  {
    id: "vampires",
    title: "Vampire Transformation Protocol",
    description: "Should either roommate be turned into a vampire, the other agrees to let them bite to acquire immortality, then mutually stake each other.",
    category: "disaster",
    enabled: false,
  },
  {
    id: "timetravel",
    title: "Time Travel Agreement (Sec 8C)",
    description: "If either party invents time travel, their first stop must be exactly 5 seconds after this agreement was signed to say 'Hello.'",
    category: "future",
    enabled: true,
  },
  {
    id: "billgates",
    title: "The Bill Gates Clause",
    description: "If the Roommate is invited to swim at Bill Gates' house, they are contractually obligated to take the other party along.",
    category: "future",
    enabled: true,
  },
  {
    id: "cern",
    title: "CERN Visitation Rights",
    description: "If one Roommate visits CERN (Switzerland), they must take the other Roommate along or face a penalty of three strikes.",
    category: "future",
    enabled: false,
  },
  {
    id: "robot",
    title: "Robot Assistance (74C)",
    description: "The Roommate must provide full assistance if the other party ever becomes, or is transformed into, a robot.",
    category: "future",
    enabled: false,
  },
  {
    id: "nobelprize",
    title: "Nobel Prize Protocol",
    description: "Should either party win a Nobel Prize, the other is entitled to stand behind them at the ceremony and whisper 'I knew you could do it.'",
    category: "future",
    enabled: false,
  },
  {
    id: "flag",
    title: "Section 9: The Apartment Flag",
    description: "The apartment flag (gold lion rampant on azure) must never fly upside down unless the apartment is in distress.",
    category: "daily",
    enabled: true,
  },
  {
    id: "dentist",
    title: "Section 37B: Transportation Duties",
    description: "Roommate must drive the other party to the dentist and provide a 'confirmation sniff' on questionable dairy products.",
    category: "daily",
    enabled: true,
  },
  {
    id: "nuclear",
    title: "Clause 209: The Nuclear Option",
    description: "Either party may reduce the friendship to 'Mere Acquaintances' (Rent & Utilities only) upon invocation. Use with extreme caution.",
    category: "daily",
    enabled: false,
  },
  {
    id: "bathroom",
    title: "Bathroom Schedule (Section 7)",
    description: "Bathroom use is allocated in 8-minute windows. Post-shower singing limited to approved show tunes only.",
    category: "daily",
    enabled: true,
  },
  {
    id: "thermostat",
    title: "Thermostat Control (Section 74A)",
    description: "The thermostat shall remain at 72°F. Unauthorized adjustments result in immediate strike issuance.",
    category: "daily",
    enabled: true,
  },
  {
    id: "guests",
    title: "Guest Protocol (Section 12)",
    description: "All guests require 72-hour advance notice and must complete Form GW-1 (Guest Waiver) prior to overnight stays.",
    category: "daily",
    enabled: false,
  },
  {
    id: "laundry",
    title: "Laundry Night (Saturday 8:15 PM)",
    description: "Saturday night is laundry night. The Roommate agrees never to schedule conflicts during this sacred time.",
    category: "daily",
    enabled: true,
  },
  {
    id: "petclause",
    title: "Pet Clause (Section 15)",
    description: "No pets of any kind are permitted. This includes but is not limited to: cats, dogs, fish, birds, and mythical creatures.",
    category: "daily",
    enabled: false,
  },
  {
    id: "musicclause",
    title: "Musical Instrument Clause",
    description: "Bongo drums may only be played between 3 PM and 3:30 PM on alternate Tuesdays, weather permitting.",
    category: "daily",
    enabled: false,
  },
];

const relationshipClausesData: Clause[] = [
  {
    id: "booboos",
    title: "Section 4: Booboos & Ouchies",
    description: "Mandatory care for the ill or injured partner, including but not limited to: ointment application, soup preparation, and sympathy provision.",
    category: "daily",
    enabled: true,
  },
  {
    id: "handholding",
    title: "Section 5: Hand-Holding Policy",
    description: "Hand-holding is prohibited unless: A) Falling off a cliff, B) Winning a Nobel Prize, or C) Getting a flu shot.",
    category: "daily",
    enabled: true,
  },
  {
    id: "anniversary",
    title: "Anniversary Protocol",
    description: "On the annual anniversary date, casual physical contact that a disinterested onlooker might mistake for intimacy is permitted.",
    category: "daily",
    enabled: true,
  },
  {
    id: "travel",
    title: "Travel Notice Requirement",
    description: "72 hours written notice required before any vacation, including day trips. Form RA-27B must be submitted and approved.",
    category: "daily",
    enabled: false,
  },
  {
    id: "dogs",
    title: "Intelligent Dog Uprising Clause",
    description: "If intelligent dogs take over Earth, both parties agree to betray humanity in order to become the dogs' pets.",
    category: "disaster",
    enabled: false,
  },
  {
    id: "coitus",
    title: "Schedule of Physical Intimacy",
    description: "All romantic encounters must be scheduled at least 24 hours in advance using Form RA-7 ('Request for Coitus').",
    category: "daily",
    enabled: false,
  },
  {
    id: "arguments",
    title: "Argument Resolution Protocol",
    description: "All disputes shall be resolved through a formal debate structure. Opening statements: 5 minutes. Rebuttals: 3 minutes. Closing: 2 minutes.",
    category: "daily",
    enabled: true,
  },
  {
    id: "safeword",
    title: "Emotional Safeword (Cranberry)",
    description: "Either party may invoke the safeword 'Cranberry' to pause any emotionally charged conversation for a 30-minute cooling period.",
    category: "daily",
    enabled: true,
  },
  {
    id: "movienight",
    title: "Movie Night Veto Rights",
    description: "Each party has one veto per month for movie night selections. Animated films based on comic books cannot be vetoed.",
    category: "daily",
    enabled: true,
  },
  {
    id: "familyvisit",
    title: "Family Visitation Clause",
    description: "Visits from either partner's family require 2 weeks notice and a signed non-disclosure agreement regarding embarrassing childhood stories.",
    category: "daily",
    enabled: false,
  },
  {
    id: "sickcare",
    title: "Sick Day Protocol (Soft Kitty)",
    description: "When ill, the afflicted party is entitled to have 'Soft Kitty' sung to them, regardless of the singing abilities of the caretaker.",
    category: "daily",
    enabled: true,
  },
  {
    id: "petnames",
    title: "Terms of Endearment Clause",
    description: "Approved pet names include: 'Little Kolinahr,' 'My Fair Neutrino,' and 'Cuddles.' All others require written approval.",
    category: "daily",
    enabled: false,
  },
];

const Contracts = () => {
  const [contractType, setContractType] = useState<"roommate" | "relationship">("roommate");
  const [roommateClauses, setRoommateClauses] = useState(roommateClausesData);
  const [relationshipClauses, setRelationshipClauses] = useState(relationshipClausesData);
  const [partyA, setPartyA] = useState("");
  const [partyB, setPartyB] = useState("");
  const [signed, setSigned] = useState(false);
  const contractRef = useRef<HTMLDivElement>(null);

  const currentClauses = contractType === "roommate" ? roommateClauses : relationshipClauses;
  const setClauses = contractType === "roommate" ? setRoommateClauses : setRelationshipClauses;
  const enabledClauses = currentClauses.filter(c => c.enabled);

  const handleToggle = (id: string, enabled: boolean) => {
    setClauses(clauses =>
      clauses.map(c => (c.id === id ? { ...c, enabled } : c))
    );
  };

  const handleSign = () => {
    if (partyA && partyB) {
      setSigned(true);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const currentDate = new Date().toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric'
  });

  return (
    <div className="min-h-screen bg-background pt-24 pb-16 px-4">
      <div className="container mx-auto max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="font-mono text-xs uppercase tracking-widest text-secondary mb-2">
            Legal Document Generator
          </p>
          <h1 className="font-serif text-4xl font-bold text-foreground mb-4">
            Draft Your Agreement
          </h1>
        </div>

        {/* Contract Type Selector */}
        <Tabs value={contractType} onValueChange={(v) => {
          setContractType(v as "roommate" | "relationship");
          setSigned(false);
        }} className="mb-8">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2">
            <TabsTrigger value="roommate" className="flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Roommate Agreement
            </TabsTrigger>
            <TabsTrigger value="relationship" className="flex items-center gap-2">
              <Heart className="w-4 h-4" />
              Relationship Agreement
            </TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Clause Selection (Only show when not signed) */}
        {!signed && (
          <>
            {/* Party Names */}
            <div className="bg-card border border-border p-6 mb-8">
              <h2 className="font-serif text-xl font-bold text-foreground mb-4">Parties to Agreement</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="partyA" className="text-sm font-mono">Party A (Primary)</Label>
                  <Input
                    id="partyA"
                    placeholder="Enter full legal name..."
                    value={partyA}
                    onChange={(e) => setPartyA(e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="partyB" className="text-sm font-mono">Party B (Secondary)</Label>
                  <Input
                    id="partyB"
                    placeholder="Enter full legal name..."
                    value={partyB}
                    onChange={(e) => setPartyB(e.target.value)}
                    className="mt-1"
                  />
                </div>
              </div>
            </div>

            {/* Clauses */}
            <div className="space-y-4 mb-8">
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-xl font-bold text-foreground">
                  Select Applicable Clauses
                </h2>
                <span className="text-sm text-muted-foreground font-mono">
                  {enabledClauses.length} of {currentClauses.length} active
                </span>
              </div>

              <div className="space-y-3">
                {currentClauses.map(clause => (
                  <ClauseToggle
                    key={clause.id}
                    {...clause}
                    onToggle={handleToggle}
                  />
                ))}
              </div>
            </div>

            {/* Generate Button */}
            <div className="text-center">
              <Button
                variant="gold"
                size="xl"
                onClick={handleSign}
                disabled={!partyA || !partyB || enabledClauses.length === 0}
                className="min-w-[280px]"
              >
                <Stamp className="w-5 h-5 mr-2" />
                Generate Legal Document
              </Button>
              {(!partyA || !partyB) && (
                <p className="text-xs text-destructive mt-2">
                  Both party names are required
                </p>
              )}
            </div>
          </>
        )}

        {/* THE ACTUAL LEGAL DOCUMENT */}
        {signed && (
          <div className="animate-scale-in">
            {/* Action Buttons */}
            <div className="flex justify-center gap-4 mb-8 print:hidden">
              <Button variant="gold" onClick={handlePrint}>
                <Printer className="w-4 h-4 mr-2" />
                Print Document
              </Button>
              <Button variant="protocol" onClick={() => setSigned(false)}>
                Modify Agreement
              </Button>
            </div>

            {/* Legal Document */}
            <div 
              ref={contractRef}
              className="bg-[hsl(45,50%,97%)] border-2 border-[hsl(35,30%,75%)] shadow-2xl p-8 md:p-12 print:border-0 print:shadow-none"
              style={{ 
                backgroundImage: `
                  linear-gradient(to bottom, transparent 0%, transparent 95%, hsl(35,30%,85%) 95%, hsl(35,30%,85%) 100%)
                `,
                backgroundSize: '100% 28px'
              }}
            >
              {/* Document Header */}
              <div className="text-center border-b-2 border-foreground pb-8 mb-8">
                <img 
                  src={apartmentFlag} 
                  alt="Official Seal" 
                  className="w-20 h-auto mx-auto mb-4"
                />
                <h1 className="font-serif text-3xl md:text-4xl font-bold text-foreground uppercase tracking-wide mb-2">
                  {contractType === "roommate" ? "Roommate Agreement" : "Relationship Agreement"}
                </h1>
                <p className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
                  Pursuant to The Cooper Protocol • Est. 2003
                </p>
              </div>

              {/* Preamble */}
              <div className="mb-8 text-foreground leading-relaxed">
                <p className="font-serif text-lg mb-4">
                  <strong>THIS {contractType === "roommate" ? "ROOMMATE" : "RELATIONSHIP"} AGREEMENT</strong> (hereinafter referred to as "the Agreement") 
                  is entered into as of <span className="underline font-semibold">{currentDate}</span>, by and between:
                </p>
                
                <div className="grid md:grid-cols-2 gap-6 my-6 p-6 bg-muted/50 border border-border">
                  <div>
                    <p className="font-mono text-xs text-muted-foreground uppercase mb-1">Party of the First Part</p>
                    <p className="font-serif text-xl font-bold border-b-2 border-foreground pb-1">{partyA}</p>
                  </div>
                  <div>
                    <p className="font-mono text-xs text-muted-foreground uppercase mb-1">Party of the Second Part</p>
                    <p className="font-serif text-xl font-bold border-b-2 border-foreground pb-1">{partyB}</p>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground">
                  WHEREAS, the Parties wish to establish clear guidelines for {contractType === "roommate" 
                    ? "cohabitation, shared responsibilities, and mutual obligations" 
                    : "romantic interaction, emotional support, and relationship parameters"};
                </p>
                <p className="text-sm text-muted-foreground mt-2">
                  WHEREAS, both Parties acknowledge the necessity of explicit contractual terms to minimize 
                  disputes and maximize domestic {contractType === "roommate" ? "harmony" : "satisfaction"};
                </p>
                <p className="text-sm text-muted-foreground mt-2">
                  NOW, THEREFORE, in consideration of the mutual covenants and agreements herein contained, 
                  the Parties agree as follows:
                </p>
              </div>

              {/* Standard Terms */}
              <div className="mb-8">
                <h2 className="font-serif text-xl font-bold text-foreground border-b border-border pb-2 mb-4 flex items-center gap-2">
                  <Scale className="w-5 h-5 text-secondary" />
                  ARTICLE I: GENERAL TERMS AND CONDITIONS
                </h2>
                
                <div className="space-y-3 text-sm text-foreground pl-4">
                  <p><strong>1.1 Term.</strong> This Agreement shall commence upon execution and continue in perpetuity, 
                    or until terminated by mutual written consent, whichever occurs first.</p>
                  
                  <p><strong>1.2 Governing Law.</strong> This Agreement shall be governed by the laws of physics, 
                    common decency, and the State of California. In the event of conflict, physics prevails.</p>
                  
                  <p><strong>1.3 Amendments.</strong> Any amendment to this Agreement must be in writing, signed by both Parties, 
                    notarized by a licensed notary public, and filed with the appropriate Roommate Review Board.</p>
                  
                  <p><strong>1.4 Severability.</strong> If any provision of this Agreement is found to be invalid or unenforceable, 
                    the remaining provisions shall continue in full force and effect.</p>
                  
                  {contractType === "roommate" && (
                    <>
                      <p><strong>1.5 Thermostat.</strong> The thermostat shall be maintained at exactly 72°F (22.2°C) at all times. 
                        Deviation from this temperature constitutes a material breach of this Agreement.</p>
                      
                      <p><strong>1.6 The Spot.</strong> The optimal seating position, designated as "The Spot" (coordinates 0,0,0,0 
                        relative to the television), is hereby reserved exclusively for Party A.</p>
                    </>
                  )}
                  
                  {contractType === "relationship" && (
                    <>
                      <p><strong>1.5 Date Night.</strong> Unless otherwise agreed, relationship maintenance activities 
                        ("Date Night") shall occur no less than once per calendar month.</p>
                      
                      <p><strong>1.6 Communication.</strong> All grievances must be submitted in writing using Form RA-1 
                        ("Relationship Annoyance Report") within 48 hours of the incident.</p>
                    </>
                  )}
                </div>
              </div>

              {/* Custom Clauses */}
              <div className="mb-8">
                <h2 className="font-serif text-xl font-bold text-foreground border-b border-border pb-2 mb-4">
                  ARTICLE II: SPECIAL PROVISIONS
                </h2>
                
                <div className="space-y-4">
                  {enabledClauses.map((clause, index) => (
                    <div key={clause.id} className="pl-4">
                      <p className="text-sm text-foreground">
                        <strong>2.{index + 1} {clause.title}.</strong> {clause.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Dispute Resolution */}
              <div className="mb-8">
                <h2 className="font-serif text-xl font-bold text-foreground border-b border-border pb-2 mb-4">
                  ARTICLE III: DISPUTE RESOLUTION
                </h2>
                
                <div className="space-y-3 text-sm text-foreground pl-4">
                  <p><strong>3.1 Primary Method.</strong> All disputes arising under this Agreement shall be resolved 
                    through the game of Rock-Paper-Scissors-Lizard-Spock, as codified in Exhibit D of The Cooper Protocol.</p>
                  
                  <p><strong>3.2 Strike System.</strong> Violations of this Agreement shall result in the issuance of strikes. 
                    Accumulation of three (3) strikes shall result in banishment from the premises for a period determined by 
                    the non-offending Party.</p>
                  
                  <p><strong>3.3 Nuclear Option.</strong> In cases of irreconcilable differences, either Party may invoke 
                    Clause 209, reducing the relationship to "Mere Acquaintances" status.</p>
                </div>
              </div>

              {/* Signature Block */}
              <div className="mt-12 pt-8 border-t-2 border-foreground">
                <p className="text-sm text-muted-foreground text-center mb-8">
                  IN WITNESS WHEREOF, the Parties have executed this Agreement as of the date first written above.
                </p>
                
                <div className="grid md:grid-cols-2 gap-12">
                  <div>
                    <div className="border-b-2 border-foreground h-16 mb-2 flex items-end justify-center">
                      <span className="font-serif text-2xl italic text-foreground pb-1">{partyA}</span>
                    </div>
                    <p className="font-mono text-xs text-center text-muted-foreground">
                      {partyA.toUpperCase()}<br />
                      Party of the First Part
                    </p>
                  </div>
                  <div>
                    <div className="border-b-2 border-foreground h-16 mb-2 flex items-end justify-center">
                      <span className="font-serif text-2xl italic text-foreground pb-1">{partyB}</span>
                    </div>
                    <p className="font-mono text-xs text-center text-muted-foreground">
                      {partyB.toUpperCase()}<br />
                      Party of the Second Part
                    </p>
                  </div>
                </div>

                {/* Official Seal */}
                <div className="mt-12 text-center">
                  <div className="inline-block p-6 border-4 border-double border-secondary rounded-full">
                    <div className="text-center">
                      <p className="font-serif font-bold text-secondary text-xl uppercase tracking-wider transform -rotate-3">
                        EXECUTED
                      </p>
                      <p className="font-mono text-xs text-muted-foreground mt-1">{currentDate}</p>
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className="mt-8 pt-4 border-t border-border text-center">
                  <p className="font-mono text-xs text-muted-foreground">
                    This Agreement is binding in all dimensions, timelines, parallel universes, and the Phantom Zone.
                  </p>
                  <p className="font-mono text-xs text-muted-foreground mt-1">
                    Document ID: CP-{contractType === "roommate" ? "RA" : "REL"}-{Date.now().toString(36).toUpperCase()}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Contracts;
