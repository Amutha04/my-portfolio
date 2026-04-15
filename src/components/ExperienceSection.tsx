import { Building2, Calendar } from "lucide-react";

const experiences = [
  {
    company: "VaultofCodes",
    role: "Web Developer Intern (Remote)",
    period: "Aug 2025 - Sep 2025",
    points: [
      "Built interactive and responsive web projects using HTML, CSS, and JavaScript",
      "Developed an Interactive Recipe Card and a dynamic To-Do List application",
      "Enhanced practical understanding of UI design and DOM manipulation",
    ],
  },
  {
    company: "Codeway Solutions",
    role: "App Developer Intern (Remote)",
    period: "Feb 2024 - Mar 2024",
    points: [
      "Developed a To-Do List application in Android Studio with full CRUD features",
      "Built a functional Alarm Clock application with customizable settings",
      "Strengthened core Android development and mobile app skills",
    ],
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-center mb-4">
          Work <span className="text-gradient">Experience</span>
        </h2>
        <p className="text-muted-foreground text-center max-w-xl mx-auto mb-16">
          My professional journey so far
        </p>
        <div className="max-w-2xl mx-auto space-y-6">
          {experiences.map((exp) => (
            <div key={exp.company} className="glass rounded-xl p-6 hover:glow-shadow transition-shadow">
              <div className="flex items-start gap-4">
                <div className="p-2 rounded-lg bg-primary/10 mt-1 shrink-0">
                  <Building2 className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-heading font-semibold text-foreground">{exp.role}</h3>
                  <div className="text-primary font-medium text-sm mb-1">{exp.company}</div>
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-3">
                    <Calendar className="h-3.5 w-3.5" />
                    {exp.period}
                  </div>
                  <ul className="space-y-1.5">
                    {exp.points.map((pt, i) => (
                      <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="text-primary mt-1.5 shrink-0">•</span>
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
