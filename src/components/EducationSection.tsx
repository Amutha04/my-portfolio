import { GraduationCap } from "lucide-react";

const education = [
  {
    degree: "B.E. Computer Science and Engineering",
    institution: "PSNA College of Engineering and Technology",
    location: "Dindigul, Tamil Nadu",
    year: "2022 - 2026",
    score: "CGPA: 8.29",
  },
  {
    degree: "Class XII",
    institution: "Annamalaiar Mills Girls' Higher Secondary School",
    location: "Dindigul, Tamil Nadu",
    year: "2021 - 2022",
    score: "Percentage: 92.3%",
  },
  {
    degree: "Class X",
    institution: "Annamalaiar Mills Girls' Higher Secondary School",
    location: "Dindigul, Tamil Nadu",
    year: "2019 - 2020",
    score: "Percentage: 96.6%",
  },
];

const EducationSection = () => {
  return (
    <section id="education" className="py-24">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-center mb-4">
          <span className="text-gradient">Education</span>
        </h2>
        <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-16">
          My academic journey and achievements
        </p>
        <div className="relative max-w-3xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-primary/20 -translate-x-1/2" />

          <div className="space-y-12">
            {education.map((edu, index) => (
              <div
                key={edu.degree}
                className={`relative flex items-center ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-6 md:left-1/2 w-4 h-4 bg-primary rounded-full -translate-x-1/2 z-10 ring-4 ring-background" />

                {/* Card */}
                <div
                  className={`ml-14 md:ml-0 md:w-[calc(50%-2rem)] ${
                    index % 2 === 0 ? "md:mr-auto md:pr-8" : "md:ml-auto md:pl-8"
                  }`}
                >
                  <div className="glass rounded-xl p-6 hover:glow-shadow transition-shadow">
                    <div className="flex items-center gap-3 mb-3">
                      <GraduationCap className="h-6 w-6 text-primary flex-shrink-0" />
                      <span className="text-xs font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                        {edu.year}
                      </span>
                    </div>
                    <h3 className="text-lg font-heading font-bold text-foreground mb-1">
                      {edu.degree}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-1">{edu.institution}</p>
                    <p className="text-xs text-muted-foreground mb-2">{edu.location}</p>
                    <span className="inline-block text-sm font-semibold text-primary">
                      {edu.score}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
