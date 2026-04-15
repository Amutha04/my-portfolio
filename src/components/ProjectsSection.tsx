import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "Hostel Management System",
    description: "Full-stack hostel management system with JWT-based authentication, role-based access control, complaint reporting, and targeted announcements.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT"],
    github: "https://github.com/Amutha04/hostel-management-system",
    vercel: "https://github.com/Amutha04/hostel-management-system",
  },
  {
    title: "Nutri Mind",
    description: "Responsive health monitoring website with secure authentication, personalized dashboard, nutrition tracking, and light/dark theme support.",
    tech: ["HTML", "CSS", "JavaScript", "Vercel"],
    github: "https://github.com/Amutha04/WebHackathon",
    vercel: "https://web-hackathon-git-main-amutha-rs-projects.vercel.app/",
  },
  {
    title: "Pincode Validation System",
    description: "AI-powered web app that validates Indian PIN codes using OCR, hierarchical search, and a Random Forest ML model for accuracy.",
    tech: ["React.js", "Python", "Flask", "MongoDB", "ML"],
    github: "https://github.com/Amutha04/postal-pin-validator",
    vercel: "https://github.com/Amutha04/postal-pin-validator",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-center mb-4">
          Featured <span className="text-gradient">Projects</span>
        </h2>
        <p className="text-muted-foreground text-center max-w-xl mx-auto mb-16">
          A selection of projects I've built
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p) => (
            <div key={p.title} className="glass rounded-xl p-6 group hover:glow-shadow transition-all duration-300 flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <div className="p-2 rounded-lg bg-primary/10">
                <a href={p.vercel} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-5 w-5 text-primary" />
                </a>
                </div>
                <a href={p.github} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
                  <Github className="h-5 w-5" />
                </a>
              </div>
              <h3 className="font-heading font-semibold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
                {p.title}
              </h3>
              <p className="text-sm text-muted-foreground mb-4 flex-1 leading-relaxed">{p.description}</p>
              <div className="flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <span key={t} className="text-xs px-2 py-1 rounded-md bg-secondary text-muted-foreground">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
