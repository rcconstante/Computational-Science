import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Brain, LineChart, Database, Users, BarChart3, Droplets, Fish } from "lucide-react";

const navLinks = [
  { href: "/", label: "ANN Predictions", icon: Brain },
  { href: "/simulation", label: "Population Dynamics", icon: LineChart },
  { href: "/metrics", label: "Model Analytics", icon: BarChart3 },
  { href: "/dataset", label: "Dataset", icon: Database },
  { href: "/team", label: "Team", icon: Users },
];

export function Header() {
  const location = useLocation();

  return (
    <header className="mb-8 animate-fade-in-up">
      <div className="flex flex-col gap-4">
        {/* Logo & Title */}
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <img src="/Fish-Icon-Clipart-edit-online.png" alt="EcoFlow Logo" className="h-12 w-12 object-contain group-hover:scale-110 transition-transform" />
            <div>
              <h1 className="font-display text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                EcoFlow
              </h1>
              <p className="text-xs text-muted-foreground">
                Aquatic Ecosystem Simulator
              </p>
            </div>
          </Link>
          <div className="flex items-center gap-2 text-primary/40">
            <Droplets className="h-5 w-5" />
            <Fish className="h-5 w-5" />
            <Droplets className="h-5 w-5" />
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex flex-wrap gap-2">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = location.pathname === link.href;
            return (
              <Link
                key={link.href}
                to={link.href}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "bg-card/50 text-muted-foreground hover:bg-card hover:text-foreground border border-border/50"
                )}
              >
                <Icon className="h-4 w-4" />
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
