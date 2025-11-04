import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

const Projects = () => {
  const projects = [
    {
      title: "Plant E-Commerce Platform",
      description: "A full-stack e-commerce application for plant enthusiasts with shopping cart, user authentication, and payment integration.",
      technologies: ["React", "Node.js", "MongoDB", "Express", "Stripe"],
      liveUrl: "#",
      githubUrl: "#",
      image: "🌿",
    },
    {
      title: "Task Management Dashboard",
      description: "Interactive dashboard for managing tasks and projects with real-time updates, drag-and-drop functionality, and team collaboration features.",
      technologies: ["React", "TypeScript", "Tailwind CSS", "Firebase"],
      liveUrl: "#",
      githubUrl: "#",
      image: "📊",
    },
    {
      title: "Weather Forecast App",
      description: "Clean and intuitive weather application using real-time API data with location-based forecasts and beautiful UI animations.",
      technologies: ["React", "REST API", "CSS3", "OpenWeather API"],
      liveUrl: "#",
      githubUrl: "#",
      image: "🌤️",
    },
    {
      title: "Portfolio CMS",
      description: "Content Management System for creating and managing portfolio websites with customizable templates and SEO optimization.",
      technologies: ["React", "Node.js", "Express", "MongoDB"],
      liveUrl: "#",
      githubUrl: "#",
      image: "💼",
    },
  ];

  return (
    <section id="projects" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6 text-center animate-fade-in">
            Featured Projects
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-16"></div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, idx) => (
              <Card
                key={project.title}
                className="group hover:shadow-glow transition-all duration-500 animate-fade-in border-border hover:border-primary/50 hover:scale-105 hover:-translate-y-2"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <CardHeader>
                  <div className="text-6xl mb-4 group-hover:animate-bounce-subtle transition-all">{project.image}</div>
                  <CardTitle className="text-2xl font-display group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </CardTitle>
                  <CardDescription className="text-base">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIdx) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-gradient-primary text-white text-sm rounded-full shadow-soft hover:shadow-glow transition-all duration-300 hover:scale-110 animate-fade-in"
                        style={{ animationDelay: `${(idx * 0.1) + (techIdx * 0.05)}s` }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </CardContent>
                <CardFooter className="gap-3">
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-primary/30 hover:bg-gradient-primary hover:text-white hover:border-transparent transition-all duration-300"
                    asChild
                  >
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Live Demo
                    </a>
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-primary/30 hover:bg-gradient-accent hover:text-white hover:border-transparent transition-all duration-300"
                    asChild
                  >
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                      <Github className="w-4 h-4 mr-2" />
                      Code
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
