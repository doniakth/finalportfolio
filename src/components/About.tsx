import { Briefcase, GraduationCap, Heart } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6 text-center animate-fade-in">
            About Me
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-12"></div>

          <div className="prose prose-lg max-w-none text-muted-foreground space-y-6 animate-fade-in">
            <p className="text-lg leading-relaxed">
              I'm a Frontend Developer and UI Designer with a passion for creating 
              beautiful, intuitive user experiences. With over 2.5 years of hands-on 
              experience, I've honed my skills in building responsive web applications 
              that not only look great but also perform exceptionally well.
            </p>

            <div className="grid md:grid-cols-3 gap-6 my-12">
              <div className="bg-card p-6 rounded-lg shadow-card hover:shadow-glow transition-all duration-300 animate-scale-in hover:scale-105 hover:-translate-y-2 group">
                <div className="p-3 bg-gradient-primary rounded-lg w-fit mb-4 group-hover:animate-bounce-subtle">
                  <Briefcase className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">Experience</h3>
                <p className="text-sm text-muted-foreground">
                  2.5+ years of professional experience in frontend development and UI design
                </p>
              </div>

              <div className="bg-card p-6 rounded-lg shadow-card hover:shadow-glow transition-all duration-300 animate-scale-in hover:scale-105 hover:-translate-y-2 group" style={{ animationDelay: "0.1s" }}>
                <div className="p-3 bg-gradient-primary rounded-lg w-fit mb-4 group-hover:animate-bounce-subtle">
                  <GraduationCap className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">Learning</h3>
                <p className="text-sm text-muted-foreground">
                  Continuously expanding knowledge through certifications and projects
                </p>
              </div>

              <div className="bg-card p-6 rounded-lg shadow-card hover:shadow-glow transition-all duration-300 animate-scale-in hover:scale-105 hover:-translate-y-2 group" style={{ animationDelay: "0.2s" }}>
                <div className="p-3 bg-gradient-primary rounded-lg w-fit mb-4 group-hover:animate-bounce-subtle">
                  <Heart className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">Passion</h3>
                <p className="text-sm text-muted-foreground">
                  Dedicated to crafting elegant solutions and beautiful user interfaces
                </p>
              </div>
            </div>

            <p className="text-lg leading-relaxed">
              My expertise spans across modern JavaScript frameworks, particularly React.js, 
              along with backend technologies like Node.js and Express. I believe in writing 
              clean, maintainable code and staying up-to-date with the latest industry trends 
              and best practices. When I'm not coding, I enjoy exploring new design patterns 
              and contributing to open-source projects.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
