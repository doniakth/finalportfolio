import { Briefcase, Calendar, MapPin } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

const experiences = [
  {
    id: 1,
    role: "Frontend Developer",
    company: "Tech Solutions Inc.",
    duration: "2022 - Present",
    location: "Remote",
    description: "Developed and maintained responsive web applications using React, TypeScript, and modern frontend technologies. Collaborated with cross-functional teams to deliver high-quality software solutions."
  },
  {
    id: 2,
    role: "Junior Web Developer",
    company: "Digital Creatives",
    duration: "2020 - 2022",
    location: "New York, NY",
    description: "Built and maintained client websites using modern web technologies. Implemented responsive designs and optimized web performance."
  },
  {
    id: 3,
    role: "Web Development Intern",
    company: "StartUp Hub",
    duration: "2019 - 2020",
    location: "San Francisco, CA",
    description: "Assisted in developing and testing web applications. Gained experience with frontend frameworks and version control systems."
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-20">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Work <span className="text-primary">Experience</span>
        </h2>
        
        <div className="grid gap-8 max-w-4xl mx-auto">
          {experiences.map((exp) => (
            <Card key={exp.id} className="border-border/40 hover:border-primary/30 transition-all duration-300 hover:shadow-lg">
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <CardTitle className="text-xl">{exp.role}</CardTitle>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    <span>{exp.duration}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Briefcase className="w-4 h-4" />
                  <span>{exp.company}</span>
                  <span className="mx-1">•</span>
                  <MapPin className="w-4 h-4" />
                  <span>{exp.location}</span>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{exp.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
