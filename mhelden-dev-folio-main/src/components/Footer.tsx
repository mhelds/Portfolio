import { Github, Linkedin, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-background border-t border-border py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <p className="text-foreground/60 text-sm">
              © {new Date().getFullYear()} Mhelden Andrei Oliveros. All rights reserved.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://github.com/mhelds"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg hover:bg-primary/10 transition-colors group"
              aria-label="GitHub"
            >
              <Github className="h-5 w-5 text-foreground/60 group-hover:text-primary transition-colors" />
            </a>
            <a
              href="https://www.linkedin.com/in/mhelden-andrei-oliveros-3bab4b396/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg hover:bg-primary/10 transition-colors group"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-5 w-5 text-foreground/60 group-hover:text-primary transition-colors" />
            </a>
            <a
              href="mailto:oliveros.mhelden@gmail.com"
              className="p-2 rounded-lg hover:bg-primary/10 transition-colors group"
              aria-label="Email"
            >
              <Mail className="h-5 w-5 text-foreground/60 group-hover:text-primary transition-colors" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
