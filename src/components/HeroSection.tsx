import { Github, Linkedin, Mail, ArrowDown, Download } from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroBg} alt="" className="w-full h-full object-cover opacity-30 dark:opacity-20" width={1920} height={1080} />
        <div className="absolute inset-0 bg-background/70 dark:bg-background/80" />
      </div>

      <div className="relative container mx-auto px-6 text-center">
        <div className="animate-fade-in-up">
          <Avatar className="h-28 w-28 md:h-36 md:w-36 mx-auto mb-6 border-4 border-primary/30 shadow-xl">
            {/* Replace src below with your photo path */}
            <AvatarImage src="/profile_photo.png" alt="Amutha R" />
            <AvatarFallback className="text-3xl font-heading bg-primary/10 text-primary">AR</AvatarFallback>
          </Avatar>
          <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
            Computer Science Undergraduate
          </div>
          <h1 className="text-5xl md:text-7xl font-heading font-bold mb-4 tracking-tight">
            Hi, I'm <span className="text-gradient">Amutha R</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
            A passionate full-stack developer crafting modern web applications with React, Node.js, and a keen eye for clean design.
          </p>
          <div className="flex items-center justify-center gap-4 mb-12 flex-wrap">
            <a href="#contact" className="px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity glow-shadow">
              Get In Touch
            </a>
            <a href="#projects" className="px-6 py-3 rounded-lg bg-secondary text-secondary-foreground font-medium hover:bg-secondary/80 transition-colors">
              View Projects
            </a>
            <a href="/Amutha_R_Resume.pdf" download className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-primary/30 text-primary font-medium hover:bg-primary/10 transition-colors">
              <Download className="h-4 w-4" />
              Resume
            </a>
          </div>
          <div className="flex items-center justify-center gap-5">
            <a href="https://github.com/Amutha04" target="_blank" rel="noopener noreferrer" className="p-3 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors text-foreground">
              <Github className="h-5 w-5" />
            </a>
            <a href="https://www.linkedin.com/in/amutha-r-7a8b4525a" target="_blank" rel="noopener noreferrer" className="p-3 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors text-foreground">
              <Linkedin className="h-5 w-5" />
            </a>
            <a href="mailto:amuthagunavathi@gmail.com" className="p-3 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors text-foreground">
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>

      <a href="#about" className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-muted-foreground">
        <ArrowDown className="h-6 w-6" />
      </a>
    </section>
  );
};

export default HeroSection;
