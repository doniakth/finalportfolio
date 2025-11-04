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
                className="relative bg-card/50 backdrop-blur-sm p-8 rounded-2xl border-2 border-primary/20 hover:border-primary/50 transition-all duration-500 animate-fade-in group overflow-hidden"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                {/* Animated gradient background on hover */}
                <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-5 transition-opacity duration-500"></div>
                
                {/* Glowing corner accent */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-primary opacity-10 blur-3xl group-hover:opacity-20 transition-opacity duration-500 rounded-full -translate-y-1/2 translate-x-1/2"></div>

                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-primary rounded-xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity"></div>
                      <div className="relative p-4 bg-gradient-primary rounded-xl group-hover:scale-110 transition-transform duration-300">
                        <Icon className="w-7 h-7 text-white" />
                      </div>
                    </div>
                    <h3 className="font-semibold text-2xl text-foreground group-hover:text-primary transition-colors duration-300">
                      {category.title}
                    </h3>
                  </div>

                  <div className="space-y-5">
                    {category.skills.map((skill, skillIdx) => (
                      <div 
                        key={skill.name} 
                        className="animate-fade-in-left group/skill" 
                        style={{ animationDelay: `${(idx * 0.1) + (skillIdx * 0.05)}s` }}
                      >
                        <div className="flex justify-between mb-2.5">
                          <span className="text-sm font-semibold text-foreground group-hover/skill:text-primary transition-colors">
                            {skill.name}
                          </span>
                          <span className="text-sm text-primary font-bold bg-primary/10 px-2.5 py-1 rounded-full">
                            {skill.level}%
                          </span>
                        </div>
                        <div className="relative h-3 bg-muted/50 rounded-full overflow-hidden backdrop-blur-sm border border-primary/10">
                          <div
                            className="h-full bg-gradient-primary rounded-full transition-all duration-1000 ease-out relative overflow-hidden shadow-glow"
                            style={{ width: `${skill.level}%` }}
                          >
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-shimmer"></div>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
                          </div>
                          {/* Animated glow effect */}
                          <div 
                            className="absolute top-0 left-0 h-full bg-gradient-to-r from-primary/30 to-accent/30 blur-sm animate-pulse"
                            style={{ width: `${skill.level}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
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
