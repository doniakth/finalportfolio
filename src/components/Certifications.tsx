import { Award, ExternalLink } from "lucide-react";

const Certifications = () => {
  const certifications = [
    {
      title: "React - The Complete Guide",
      issuer: "Udemy",
      date: "2023",
      url: "#",
    },
    {
      title: "Node.js, Express & MongoDB Bootcamp",
      issuer: "Udemy",
      date: "2022",
      url: "#",
    },
    {
      title: "Advanced CSS and Sass",
      issuer: "Udemy",
      date: "2022",
      url: "#",
    },
    {
      title: "JavaScript Algorithms and Data Structures",
      issuer: "freeCodeCamp",
      date: "2021",
      url: "#",
    },
    {
      title: "Responsive Web Design",
      issuer: "freeCodeCamp",
      date: "2021",
      url: "#",
    },
    {
      title: "UI/UX Design Fundamentals",
      issuer: "Coursera",
      date: "2023",
      url: "#",
    },
  ];

  return (
    <section id="certifications" className="py-20 md:py-32 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6 text-center animate-fade-in">
            Certifications
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-16"></div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, idx) => (
              <a
                key={cert.title}
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-card p-6 rounded-lg shadow-card hover:shadow-glow transition-all duration-300 animate-fade-in hover:scale-105 hover:-translate-y-1"
                style={{ animationDelay: `${idx * 0.05}s` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="p-2 bg-gradient-primary rounded-lg group-hover:animate-bounce-subtle shadow-soft">
                    <Award className="w-5 h-5 text-white" />
                  </div>
                  <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-all duration-300 group-hover:scale-125" />
                </div>
                <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                  {cert.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-1">{cert.issuer}</p>
                <p className="text-xs text-accent font-medium">{cert.date}</p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
