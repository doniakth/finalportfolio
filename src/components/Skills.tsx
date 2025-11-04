import { Code2, Database, Palette, Settings } from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      icon: Code2,
      title: "Frontend Development",
      skills: [
        { name: "React.js", level: 90 },
        { name: "JavaScript (ES6+)", level: 88 },
        { name: "TypeScript", level: 82 },
        { name: "HTML5 & CSS3", level: 95 },
        { name: "Tailwind CSS", level: 90 },
      ],
    },
    {
      icon: Database,
      title: "Backend & Database",
      skills: [
        { name: "Node.js", level: 85 },
        { name: "Express.js", level: 83 },
        { name: "MongoDB", level: 80 },
        { name: "REST APIs", level: 87 },
      ],
    },
    {
      icon: Palette,
      title: "UI/UX Design",
      skills: [
        { name: "Responsive Design", level: 92 },
        { name: "UI Components", level: 88 },
        { name: "Figma", level: 75 },
        { name: "User Experience", level: 85 },
      ],
    },
    {
      icon: Settings,
      title: "Tools & Others",
      skills: [
        { name: "Git & GitHub", level: 88 },
        { name: "Webpack/Vite", level: 78 },
        { name: "Redux", level: 80 },
        { name: "Jest/Testing", level: 75 },
      ],
    },
  ];

  return (
    <section id="skills" className="py-20 md:py-32 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6 text-center animate-fade-in">
            Skills & Expertise
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-16"></div>

          <div className="grid md:grid-cols-2 gap-8">
            {skillCategories.map((category, idx) => {
              const Icon = category.icon;
              return (
              <div
                key={category.title}
                className="bg-card p-8 rounded-xl shadow-card hover:shadow-glow transition-all duration-300 animate-fade-in hover:scale-105 group"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-gradient-primary rounded-lg group-hover:animate-scale-bounce shadow-soft">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-xl text-foreground group-hover:text-primary transition-colors">
                    {category.title}
                  </h3>
                </div>

                <div className="space-y-4">
                  {category.skills.map((skill, skillIdx) => (
                    <div key={skill.name} className="animate-fade-in-left" style={{ animationDelay: `${(idx * 0.1) + (skillIdx * 0.05)}s` }}>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-medium text-foreground">
                          {skill.name}
                        </span>
                        <span className="text-sm text-primary font-semibold">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="h-2.5 bg-muted rounded-full overflow-hidden relative">
                        <div
                          className="h-full bg-gradient-primary rounded-full transition-all duration-1000 ease-out relative overflow-hidden"
                          style={{ width: `${skill.level}%` }}
                        >
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer"></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
