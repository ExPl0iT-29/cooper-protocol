import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { AlertTriangle, Flame, HeartPulse, Frown, CheckCircle2, FileWarning, Printer, Moon, Car, Users, Beaker } from "lucide-react";
import { cn } from "@/lib/utils";
import apartmentFlag from "@/assets/apartment-flag.webp";

type WaiverType = "overnight" | "bathroom" | "paintball" | "experiment";

interface WaiverConfig {
  id: WaiverType;
  title: string;
  subtitle: string;
  icon: React.ElementType;
  sections: {
    id: string;
    title: string;
    description: string;
    icon: React.ElementType;
    checkboxLabel: string;
    hasButton?: boolean;
    buttonLabel?: string;
  }[];
  additionalTerms: string[];
}

const waiverConfigs: WaiverConfig[] = [
  {
    id: "overnight",
    title: "Overnight Guest Waiver",
    subtitle: "Form GW-1 • Rev. 2023",
    icon: Moon,
    sections: [
      {
        id: "sternFace",
        title: "Section A: Stern Face Affidavit",
        description: "I, the undersigned Guest, hereby acknowledge and affirm that Dr. Sheldon Cooper attempted to dissuade me from staying overnight by deploying a stern facial expression of disapproval. Despite this clear warning, I have chosen to proceed with my request.",
        icon: Frown,
        checkboxLabel: "I acknowledge the stern face was deployed and I accept full responsibility for ignoring it.",
      },
      {
        id: "fireDrill",
        title: "Section B: Emergency Evacuation Drill",
        description: "All overnight guests must participate in and successfully complete an emergency fire drill before the waiver can be processed. This is non-negotiable.",
        icon: Flame,
        checkboxLabel: "",
        hasButton: true,
        buttonLabel: "Run Fire Drill",
      },
      {
        id: "cprCheck",
        title: "Section C: CPR Competency Verification",
        description: "The Guest must confirm they have demonstrated competency in cardiopulmonary resuscitation (CPR) on the apartment's training mannequin, affectionately known as 'Mouth-to-Mouth Mona.'",
        icon: HeartPulse,
        checkboxLabel: "I confirm I have demonstrated CPR proficiency on Mouth-to-Mouth Mona.",
      },
    ],
    additionalTerms: [
      "Guest agrees to vacate the couch by 8:00 AM sharp",
      "Guest shall not adjust the thermostat under any circumstances",
      "Guest waives any claim to breakfast unless explicitly offered",
      "Guest acknowledges that WiFi password is a privilege, not a right",
      "Guest agrees not to engage in 'morning person' behavior before 10:00 AM",
    ],
  },
  {
    id: "bathroom",
    title: "Bathroom Schedule Exception Waiver",
    subtitle: "Form BS-7 • Rev. 2023",
    icon: Car,
    sections: [
      {
        id: "necessity",
        title: "Section A: Proof of Necessity",
        description: "The requesting party must demonstrate that the need for bathroom schedule deviation constitutes a genuine emergency as defined in Appendix C of the Roommate Agreement.",
        icon: AlertTriangle,
        checkboxLabel: "I confirm this request represents a genuine emergency and not mere inconvenience.",
      },
      {
        id: "compensation",
        title: "Section B: Time Compensation Agreement",
        description: "Any time taken outside the designated bathroom window must be compensated by surrendering an equivalent amount of time from the next scheduled slot.",
        icon: Car,
        checkboxLabel: "I agree to forfeit equivalent bathroom time from my next scheduled slot.",
      },
      {
        id: "witness",
        title: "Section C: Witness Verification",
        description: "A neutral third party must verify the emergency nature of this request. Leonard, Howard, or Raj may serve as witnesses.",
        icon: Users,
        checkboxLabel: "I confirm a neutral witness has verified the emergency nature of this request.",
      },
    ],
    additionalTerms: [
      "Maximum exception duration: 8 minutes",
      "No reading materials permitted during exception time",
      "Singing in the shower forfeits all future exception requests",
      "Water temperature must remain at pre-approved settings",
    ],
  },
  {
    id: "paintball",
    title: "Paintball Liability Waiver",
    subtitle: "Form PB-3 • Rev. 2023",
    icon: Users,
    sections: [
      {
        id: "physical",
        title: "Section A: Physical Fitness Declaration",
        description: "The participant acknowledges they may not be in peak physical condition and accepts all risks associated with running, ducking, and hiding behind barriers.",
        icon: HeartPulse,
        checkboxLabel: "I accept that my lack of athleticism may result in becoming an easy target.",
      },
      {
        id: "equipment",
        title: "Section B: Equipment Responsibility",
        description: "All participants must agree to proper handling of paintball equipment. Violations include but are not limited to: shooting teammates, excessive celebration, and quoting war movies.",
        icon: AlertTriangle,
        checkboxLabel: "I agree not to quote 'Apocalypse Now' during gameplay.",
      },
      {
        id: "betrayal",
        title: "Section C: Alliance Dissolution Clause",
        description: "The participant acknowledges that in-game betrayals, while hurtful, do not constitute grounds for real-world relationship termination.",
        icon: Users,
        checkboxLabel: "I understand that being shot by a friend is part of the game and will not affect our friendship algorithm status.",
      },
    ],
    additionalTerms: [
      "No headshots (The face is off-limits)",
      "The phrase 'It's just a game' may not be used sarcastically",
      "Celebratory dances limited to 10 seconds",
      "Sniper camping permitted but socially frowned upon",
    ],
  },
  {
    id: "experiment",
    title: "Scientific Experiment Participation Waiver",
    subtitle: "Form SE-42 • Rev. 2023",
    icon: Beaker,
    sections: [
      {
        id: "consent",
        title: "Section A: Informed Consent",
        description: "The participant acknowledges they are volunteering for scientific experimentation and waives all rights to complain about unexpected side effects, strange odors, or mild explosions.",
        icon: Beaker,
        checkboxLabel: "I consent to participate in experiments that 'probably' won't cause lasting harm.",
      },
      {
        id: "data",
        title: "Section B: Data Usage Rights",
        description: "All data collected during the experiment may be published in peer-reviewed journals. Participant agrees not to sue if results are described as 'disappointing' or 'statistically insignificant.'",
        icon: FileWarning,
        checkboxLabel: "I grant permission for my data to be used, even if it proves nothing interesting.",
      },
      {
        id: "cleanup",
        title: "Section C: Laboratory Cleanup Participation",
        description: "In the event of experimental failure (explosion, implosion, or mysterious goo), participant agrees to assist in cleanup efforts.",
        icon: AlertTriangle,
        checkboxLabel: "I will help clean up any mess, regardless of how disgusting.",
      },
    ],
    additionalTerms: [
      "No live animals may be harmed (robots are fair game)",
      "Participant may not become emotionally attached to test subjects",
      "Results that contradict the hypothesis will be re-tested",
      "Protective eyewear is mandatory but looking cool is optional",
    ],
  },
];

const Waivers = () => {
  const { toast } = useToast();
  const [waiverType, setWaiverType] = useState<WaiverType>("overnight");
  const [guestName, setGuestName] = useState("");
  const [hostName, setHostName] = useState("");
  const [completedSections, setCompletedSections] = useState<Record<string, boolean>>({});
  const [fireDrillRunning, setFireDrillRunning] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const currentWaiver = waiverConfigs.find(w => w.id === waiverType)!;
  const allChecked = currentWaiver.sections.every(s => completedSections[s.id]);
  const canSubmit = guestName && hostName && allChecked;

  const runFireDrill = () => {
    setFireDrillRunning(true);
    toast({
      title: "🔥 FIRE DRILL IN PROGRESS",
      description: "Proceed to the nearest exit in an orderly fashion!",
    });
    
    setTimeout(() => {
      setFireDrillRunning(false);
      setCompletedSections(prev => ({ ...prev, fireDrill: true }));
      toast({
        title: "Fire Drill Complete",
        description: "Evacuation time: 47 seconds. Acceptable.",
      });
    }, 3000);
  };

  const handleSubmit = () => {
    if (canSubmit) {
      setSubmitted(true);
      toast({
        title: "Waiver Executed",
        description: `${currentWaiver.title} has been authorized.`,
      });
    }
  };

  const resetForm = () => {
    setGuestName("");
    setHostName("");
    setCompletedSections({});
    setSubmitted(false);
  };

  const handleWaiverChange = (type: WaiverType) => {
    setWaiverType(type);
    resetForm();
  };

  const WaiverIcon = currentWaiver.icon;

  return (
    <div className="min-h-screen bg-background pt-24 pb-16 px-4">
      <div className="container mx-auto max-w-2xl">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="font-mono text-xs uppercase tracking-widest text-secondary mb-2">
            Authorization Forms
          </p>
          <h1 className="font-serif text-4xl font-bold text-foreground mb-4">
            Waivers & Indemnifications
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Per The Cooper Protocol, various activities require formal waivers 
            and liability releases before participation is permitted.
          </p>
        </div>

        {/* Waiver Type Selector */}
        <Tabs value={waiverType} onValueChange={(v) => handleWaiverChange(v as WaiverType)} className="mb-8">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-4">
            {waiverConfigs.map(config => {
              const Icon = config.icon;
              return (
                <TabsTrigger key={config.id} value={config.id} className="flex items-center gap-1 text-xs">
                  <Icon className="w-3 h-3" />
                  <span className="hidden sm:inline">{config.id === "overnight" ? "Overnight" : config.id === "bathroom" ? "Bathroom" : config.id === "paintball" ? "Paintball" : "Experiment"}</span>
                </TabsTrigger>
              );
            })}
          </TabsList>
        </Tabs>

        {!submitted ? (
          <div className="bg-[hsl(45,50%,97%)] border-2 border-[hsl(35,30%,75%)] shadow-xl p-8">
            {/* Document Header */}
            <div className="text-center border-b-2 border-foreground pb-6 mb-8">
              <img 
                src={apartmentFlag} 
                alt="Official Seal" 
                className="w-16 h-auto mx-auto mb-3"
              />
              <h2 className="font-serif text-2xl font-bold text-foreground uppercase tracking-wide">
                {currentWaiver.title}
              </h2>
              <p className="font-mono text-xs text-muted-foreground mt-2">
                {currentWaiver.subtitle}
              </p>
            </div>

            {/* Party Information */}
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              <div>
                <Label htmlFor="guestName" className="text-sm font-mono">
                  {waiverType === "overnight" ? "Guest Name" : "Participant Name"}
                </Label>
                <Input
                  id="guestName"
                  placeholder="Enter full legal name..."
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="hostName" className="text-sm font-mono">
                  {waiverType === "overnight" ? "Host Roommate" : "Supervising Party"}
                </Label>
                <Input
                  id="hostName"
                  placeholder="Enter full legal name..."
                  value={hostName}
                  onChange={(e) => setHostName(e.target.value)}
                  className="mt-1"
                />
              </div>
            </div>

            {/* Preamble */}
            <div className="bg-muted/50 border border-border p-4 rounded mb-8 text-sm text-muted-foreground">
              <p>
                <strong>WHEREAS</strong>, the undersigned party wishes to engage in activities 
                governed by The Cooper Protocol at Apartment 4A, 2311 North Los Robles Avenue;
              </p>
              <p className="mt-2">
                <strong>NOW, THEREFORE</strong>, the party agrees to the following conditions:
              </p>
            </div>

            {/* Sections */}
            <div className="space-y-6 mb-8">
              {currentWaiver.sections.map((section) => {
                const SectionIcon = section.icon;
                const isComplete = completedSections[section.id];
                
                return (
                  <div 
                    key={section.id}
                    className={cn(
                      "border-2 rounded-lg p-5 transition-all",
                      isComplete ? "border-success bg-success/5" : "border-border"
                    )}
                  >
                    <div className="flex items-start gap-4">
                      <div className={cn(
                        "w-12 h-12 rounded-full flex items-center justify-center shrink-0",
                        isComplete ? "bg-success text-success-foreground" : 
                        section.id === "fireDrill" && fireDrillRunning ? "bg-destructive text-destructive-foreground animate-pulse" : "bg-muted"
                      )}>
                        <SectionIcon className="w-6 h-6" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-serif font-bold text-foreground mb-2">
                          {section.title}
                        </h3>
                        <p className="text-sm text-muted-foreground mb-4">
                          {section.description}
                        </p>
                        {section.hasButton ? (
                          !isComplete ? (
                            <Button
                              variant="destructive"
                              onClick={runFireDrill}
                              disabled={fireDrillRunning}
                              className="min-w-[140px]"
                            >
                              {fireDrillRunning ? (
                                <>
                                  <Flame className="w-4 h-4 mr-2 animate-pulse" />
                                  Evacuating...
                                </>
                              ) : (
                                <>
                                  <AlertTriangle className="w-4 h-4 mr-2" />
                                  {section.buttonLabel}
                                </>
                              )}
                            </Button>
                          ) : (
                            <div className="flex items-center gap-2 text-success font-medium">
                              <CheckCircle2 className="w-5 h-5" />
                              Fire Drill Completed Successfully
                            </div>
                          )
                        ) : (
                          <div className="flex items-center gap-3">
                            <Checkbox
                              id={section.id}
                              checked={isComplete}
                              onCheckedChange={(checked) => 
                                setCompletedSections(prev => ({ ...prev, [section.id]: checked as boolean }))
                              }
                            />
                            <Label htmlFor={section.id} className="text-sm font-medium cursor-pointer">
                              {section.checkboxLabel}
                            </Label>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Additional Terms */}
            <div className="bg-muted/30 border border-border p-4 rounded mb-8 text-xs text-muted-foreground">
              <p className="font-bold text-foreground mb-2">Additional Terms & Conditions:</p>
              <ul className="list-disc list-inside space-y-1">
                {currentWaiver.additionalTerms.map((term, i) => (
                  <li key={i}>{term}</li>
                ))}
              </ul>
            </div>

            {/* Submit Button */}
            <div className="text-center">
              <Button
                variant="gold"
                size="xl"
                onClick={handleSubmit}
                disabled={!canSubmit}
                className="min-w-[240px]"
              >
                <FileWarning className="w-5 h-5 mr-2" />
                Execute Waiver
              </Button>
              {!allChecked && guestName && hostName && (
                <p className="text-xs text-destructive mt-2">
                  All sections must be completed before submission
                </p>
              )}
            </div>
          </div>
        ) : (
          /* Executed Waiver */
          <div className="bg-[hsl(45,50%,97%)] border-2 border-[hsl(35,30%,75%)] shadow-xl p-8 animate-scale-in">
            <div className="text-center border-b-2 border-foreground pb-6 mb-8">
              <img 
                src={apartmentFlag} 
                alt="Official Seal" 
                className="w-16 h-auto mx-auto mb-3"
              />
              <h2 className="font-serif text-2xl font-bold text-foreground uppercase tracking-wide">
                {currentWaiver.title}
              </h2>
              <p className="font-mono text-xs text-muted-foreground mt-2">
                WAIVER EXECUTED
              </p>
            </div>

            <div className="text-center mb-8">
              <div className="inline-block p-6 border-4 border-double border-success rounded-full mb-4">
                <CheckCircle2 className="w-12 h-12 text-success" />
              </div>
              <h3 className="font-serif text-xl font-bold text-foreground mb-2">
                Authorization Granted
              </h3>
              <p className="text-muted-foreground">
                <span className="font-semibold text-foreground">{guestName}</span> is hereby authorized 
                under the supervision of{" "}
                <span className="font-semibold text-foreground">{hostName}</span>.
              </p>
            </div>

            <div className="bg-muted/50 border border-border p-4 rounded mb-8">
              <p className="font-mono text-xs text-center text-muted-foreground">
                All Sections Completed ✓
              </p>
              <p className="font-mono text-xs text-center text-muted-foreground mt-1">
                Executed: {new Date().toLocaleString()}
              </p>
              <p className="font-mono text-xs text-center text-muted-foreground mt-1">
                Document ID: {waiverType.toUpperCase()}-{Date.now().toString(36).toUpperCase()}
              </p>
            </div>

            <div className="flex justify-center gap-4">
              <Button variant="protocol" onClick={() => window.print()}>
                <Printer className="w-4 h-4 mr-2" />
                Print Waiver
              </Button>
              <Button variant="ghost" onClick={resetForm}>
                New Waiver
              </Button>
            </div>
          </div>
        )}

        {/* Legal Notice */}
        <div className="mt-8 p-4 bg-muted/50 rounded border border-border text-center">
          <p className="text-xs text-muted-foreground font-mono">
            These waivers are modeled after the various legal documents referenced in The Big Bang Theory. 
            No actual roommates were harmed in the creation of these forms.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Waivers;