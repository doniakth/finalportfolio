import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-hero relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-float" style={{ animationDelay: "1s" }}></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }}></div>
      </div>
      
      <div className="container mx-auto px-6 relative z-10 pt-16 md:pt-0">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-8 max-w-6xl mx-auto">
          {/* Text Content */}
          <div className="text-center lg:text-left lg:w-1/2 mt-8 lg:mt-0">
            <div className="inline-block mb-6 animate-fade-in-up">
              <span className="px-4 py-2 bg-gradient-primary text-white rounded-full text-sm font-medium shadow-glow animate-glow-pulse">
                Frontend Developer & UI Designer
              </span>
            </div>
            
            <h1 className="font-display text-5xl md:text-7xl font-bold text-foreground mb-6 leading-tight animate-fade-in" style={{ animationDelay: "0.1s" }}>
              Hi, I'm <span className="text-primary bg-clip-text animate-scale-bounce">Donia Thakur</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto lg:mx-0 leading-relaxed animate-fade-in" style={{ animationDelay: "0.2s" }}>
              A passionate developer with 2.5+ years of experience crafting beautiful, 
              functional web applications using React, JavaScript, Node.js, and modern technologies.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center animate-fade-in" style={{ animationDelay: "0.3s" }}>
              <Button 
                size="lg"
                onClick={() => scrollToSection('projects')}
                className="bg-gradient-primary hover:shadow-glow text-primary-foreground shadow-soft transition-all duration-300 hover:scale-105"
              >
                View My Work
              </Button>
              <Button 
                size="lg"
                variant="outline"
                onClick={() => scrollToSection('contact')}
                className="border-primary/30 hover:bg-primary/10 hover:border-primary transition-all duration-300 hover:scale-105"
              >
                Get In Touch
              </Button>
            </div>
            
            <div className="mt-20 animate-bounce-subtle">
              <button
                onClick={() => scrollToSection('about')}
                className="text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110"
                aria-label="Scroll to About section"
              >
                <ArrowDown className="w-6 h-6 mx-auto" />
              </button>
            </div>
          </div>
          
          {/* Profile Picture - Moved to bottom on mobile */}
          <div className="w-full lg:w-1/2 flex justify-center">
            <div className="relative w-56 h-56 sm:w-72 sm:h-72 lg:w-96 lg:h-96">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-xl -z-10 animate-pulse"></div>
              <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-primary/20 dark:border-primary/30 shadow-2xl hover:shadow-primary/20 transition-all duration-500 hover:scale-105">
                <img
                  src="https://picsum.photos/800/800?grayscale"
                  alt="Profile Placeholder"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <style jsx global>{`
        section {
          scroll-margin-top: 4rem; /* Adjust this value based on your header height */
        }
        @media (min-width: 1024px) {
          section {
            scroll-margin-top: 5rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
