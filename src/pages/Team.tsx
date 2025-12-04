import { Header } from "@/components/Header";
import { EcosystemBackground } from "@/components/EcosystemBackground";
import { Github, Linkedin, Mail } from "lucide-react";

interface TeamMember {
  name: string;
  role: string;
  image?: string;
}

const teamMembers: TeamMember[] = [
  {
    name: "Richmond C. Constante",
    role: "Developer & Researcher",
    image: "/Rich.jpg",
  },
  {
    name: "Amiel Jonathan Berimllo",
    role: "Developer & Researcher",
    image: "/Amiel.png",
  },
  {
    name: "Ram Nathaniel Gaerlan",
    role: "Developer & Researcher",
    image: "/Ram.jpg",
  },
];

const Team = () => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      <EcosystemBackground preyCount={30} predatorCount={15} />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Header />

        {/* Page Title */}
        <div className="mb-12 text-center animate-fade-in-up">
          <h1 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
            👥 Meet Our Team
          </h1>
          <p className="mt-2 text-muted-foreground">
            Computational Science Research Project
          </p>
        </div>

        {/* Program Info */}
        <div className="mb-12 animate-fade-in-up animation-delay-100">
          <div className="rounded-2xl border border-border/50 bg-card/80 backdrop-blur-sm p-8 shadow-soft text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
              <span className="text-3xl">🎓</span>
            </div>
            <h2 className="font-display text-2xl font-bold text-foreground mb-2">
              Bachelor of Science in Computer Science
            </h2>
            <p className="text-lg text-primary font-semibold mb-1">
              Computational Science
            </p>
            <p className="text-muted-foreground">
              Section: BCS43
            </p>
          </div>
        </div>

        {/* Team Members Grid */}
        <div className="grid gap-6 md:grid-cols-3 mb-12">
          {teamMembers.map((member, index) => (
            <div
              key={member.name}
              className="animate-fade-in-up"
              style={{ animationDelay: `${200 + index * 100}ms` }}
            >
              <div className="rounded-2xl border border-border/50 bg-card/80 backdrop-blur-sm p-6 shadow-soft text-center hover:shadow-lg transition-shadow">
                {/* Avatar */}
                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center border-2 border-primary/30 overflow-hidden">
                  {member.image ? (
                    <img 
                      src={member.image} 
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-4xl">👤</span>
                  )}
                </div>
                
                {/* Name & Role */}
                <h3 className="font-display text-lg font-semibold text-foreground mb-1">
                  {member.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {member.role}
                </p>

                {/* Social Links */}
                <div className="flex items-center justify-center gap-3">
                  <button className="p-2 rounded-lg bg-muted/50 hover:bg-primary/10 transition-colors">
                    <Github className="h-4 w-4 text-muted-foreground" />
                  </button>
                  <button className="p-2 rounded-lg bg-muted/50 hover:bg-primary/10 transition-colors">
                    <Linkedin className="h-4 w-4 text-muted-foreground" />
                  </button>
                  <button className="p-2 rounded-lg bg-muted/50 hover:bg-primary/10 transition-colors">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Project Description */}
        <div className="animate-fade-in-up animation-delay-500">
          <div className="rounded-2xl border border-border/50 bg-card/80 backdrop-blur-sm p-8 shadow-soft">
            <h2 className="font-display text-xl font-semibold text-foreground mb-4">
              🔬 About This Project
            </h2>
            <div className="prose prose-sm max-w-none text-muted-foreground">
              <p className="mb-4">
                <strong className="text-foreground">EcoFlow Aquatic Simulator</strong> is a computational science project 
                that combines classical mathematical modeling with modern machine learning techniques to study 
                predator-prey dynamics in aquatic ecosystems.
              </p>
              <p className="mb-4">
                The project uses real ecological data from the Wacissa River in Florida, studying the interaction 
                between Killifish (<em>Heterandria formosa</em>) and Mosquitofish (<em>Gambusia holbrooki</em>).
              </p>
              <p>
                Our approach integrates:
              </p>
              <ul className="list-disc list-inside space-y-1 mt-2">
                <li>The classical <strong className="text-foreground">Lotka-Volterra</strong> differential equations model</li>
                <li><strong className="text-foreground">Artificial Neural Networks (ANN)</strong> trained on real field data</li>
                <li>Interactive visualizations for educational purposes</li>
                <li>Machine learning models including Random Forest and XGBoost</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 text-center animate-fade-in-up animation-delay-600">
          <p className="text-sm text-muted-foreground">
            © 2025 EcoFlow Team • Computational Science Project
          </p>
        </footer>
      </div>
    </div>
  );
};

export default Team;
