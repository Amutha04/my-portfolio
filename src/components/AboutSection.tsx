import { Code2, Award, Trophy } from "lucide-react";

const stats = [
  { icon: Code2, label: "Projects Built", value: "3+" },
  { icon: Trophy, label: "LeetCode Problems", value: "250+" },
  { icon: Award, label: "Certifications", value: "5+" },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-24">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-center mb-4">
          About <span className="text-gradient">Me</span>
        </h2>
        <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-16">
          Motivated Computer Science undergraduate with a strong foundation in programming, web development, and database concepts. Quick learner committed to continuous learning and professional growth.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((s) => (
            <div key={s.label} className="glass rounded-xl p-8 text-center hover:glow-shadow transition-shadow">
              <s.icon className="h-8 w-8 text-primary mx-auto mb-4" />
              <div className="text-3xl font-heading font-bold text-foreground mb-1">{s.value}</div>
              <div className="text-sm text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
