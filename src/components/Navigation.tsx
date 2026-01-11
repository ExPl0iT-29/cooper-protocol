import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { LionSeal } from "./LionSeal";
import { FileText, Users, Gamepad2, BookOpen, AlertTriangle, ClipboardCheck, Frown } from "lucide-react";

const navItems = [
  { path: "/", label: "Home", icon: BookOpen },
  { path: "/contracts", label: "Contracts", icon: FileText },
  { path: "/friendship", label: "Friendship", icon: Users },
  { path: "/disputes", label: "Disputes", icon: Gamepad2 },
  { path: "/strikes", label: "Strikes", icon: AlertTriangle },
  { path: "/waivers", label: "Waivers", icon: ClipboardCheck },
  { path: "/diagnostic", label: "Sad?", icon: Frown },
];

export const Navigation = () => {
  const location = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-primary/95 backdrop-blur-sm border-b border-secondary/20">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <LionSeal size="sm" animated={false} />
            <div>
              <h1 className="font-serif text-lg font-bold text-primary-foreground group-hover:text-secondary transition-colors">
                The Cooper Protocol
              </h1>
              <p className="text-xs text-primary-foreground/60 font-mono">
                v1.0 (Alpha)
              </p>
            </div>
          </Link>

          {/* Nav Links */}
          <div className="flex items-center gap-1">
            {navItems.map(({ path, label, icon: Icon }) => (
              <Link
                key={path}
                to={path}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200",
                  location.pathname === path
                    ? "bg-secondary text-secondary-foreground"
                    : "text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10"
                )}
              >
                <Icon className="w-4 h-4" />
                <span className="hidden sm:inline">{label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};
