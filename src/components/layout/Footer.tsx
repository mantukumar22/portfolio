import { Github, Linkedin, Mail } from "lucide-react";
import { SiInstagram } from "react-icons/si";

export function Footer() {
  return (
    <footer className="border-t border-border/50 py-10 bg-card/30">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start gap-2">
          <span className="font-mono text-xl font-bold tracking-tighter text-primary">
            MK<span className="text-secondary">.</span>
          </span>
          <p className="text-sm text-muted-foreground">
            Building digital experiences with precision.
          </p>
        </div>

        <div className="flex gap-4">
          <a href="https://github.com/mantukumar22" target="_blank" rel="noopener noreferrer"
            className="p-2 rounded-full hover:bg-primary/10 text-muted-foreground hover:text-primary transition-colors" aria-label="GitHub">
            <Github size={20} />
          </a>
          <a href="https://www.linkedin.com/in/mantukumar22" target="_blank" rel="noopener noreferrer"
            className="p-2 rounded-full hover:bg-primary/10 text-muted-foreground hover:text-primary transition-colors" aria-label="LinkedIn">
            <Linkedin size={20} />
          </a>
          <a href="https://www.instagram.com/amritcodes_" target="_blank" rel="noopener noreferrer"
            className="p-2 rounded-full hover:bg-primary/10 text-muted-foreground hover:text-primary transition-colors" aria-label="Instagram">
            <SiInstagram size={20} />
          </a>
          <a href="mailto:mantuforwork@gmail.com"
            className="p-2 rounded-full hover:bg-primary/10 text-muted-foreground hover:text-primary transition-colors" aria-label="Email">
            <Mail size={20} />
          </a>
        </div>

        <p className="text-sm text-muted-foreground font-mono">
          © {new Date().getFullYear()} Mantu Kumar. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
