import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import { AlertTriangle, Shield, Zap } from "lucide-react";

interface ClauseToggleProps {
  id: string;
  title: string;
  description: string;
  category: "disaster" | "future" | "daily";
  enabled: boolean;
  onToggle: (id: string, enabled: boolean) => void;
}

const categoryConfig = {
  disaster: {
    icon: AlertTriangle,
    color: "text-destructive",
    bgColor: "bg-destructive/10",
    label: "Disaster Protocol",
  },
  future: {
    icon: Zap,
    color: "text-secondary",
    bgColor: "bg-secondary/10",
    label: "Future Science",
  },
  daily: {
    icon: Shield,
    color: "text-primary",
    bgColor: "bg-primary/10",
    label: "Daily Operations",
  },
};

export const ClauseToggle = ({
  id,
  title,
  description,
  category,
  enabled,
  onToggle,
}: ClauseToggleProps) => {
  const config = categoryConfig[category];
  const Icon = config.icon;

  return (
    <div
      className={cn(
        "group p-4 rounded-lg border transition-all duration-300",
        enabled
          ? "border-secondary bg-card shadow-document"
          : "border-border bg-muted/30 hover:bg-muted/50"
      )}
    >
      <div className="flex items-start gap-4">
        <div className={cn("p-2 rounded-md", config.bgColor)}>
          <Icon className={cn("w-5 h-5", config.color)} />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className={cn("text-xs font-mono uppercase tracking-wider", config.color)}>
              {config.label}
            </span>
          </div>
          <h4 className="font-serif font-semibold text-foreground mb-1">{title}</h4>
          <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
        </div>

        <Switch
          checked={enabled}
          onCheckedChange={(checked) => onToggle(id, checked)}
          className="clause-toggle data-[state=checked]:bg-secondary"
        />
      </div>

      {enabled && (
        <div className="mt-3 pt-3 border-t border-border/50 animate-fade-in">
          <p className="text-xs font-mono text-muted-foreground">
            ✓ Clause activated • Binding upon signature
          </p>
        </div>
      )}
    </div>
  );
};
