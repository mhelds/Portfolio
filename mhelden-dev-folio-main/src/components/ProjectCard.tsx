import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
}

const ProjectCard = ({ title, description, image, technologies, githubUrl, liveUrl }: ProjectCardProps) => {
  return (
    <div className="group bg-card border border-border rounded-lg overflow-hidden hover:border-primary transition-all duration-300 glow-effect flex flex-col">
      <div className="relative overflow-hidden aspect-video bg-muted">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
          <div className="flex gap-2">
            <Button
              size="sm"
              variant="outline"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              onClick={() => window.open(githubUrl, "_blank")}
            >
              <Github className="h-4 w-4 mr-2" />
              Code
            </Button>
            {liveUrl && (
              <Button
                size="sm"
                className="bg-primary text-primary-foreground hover:bg-primary/90"
                onClick={() => window.open(liveUrl, "_blank")}
              >
                <ExternalLink className="h-4 w-4 mr-2" />
                Live
              </Button>
            )}
          </div>
        </div>
      </div>

      <div className="p-6 flex-1 flex flex-col">
        <h3 className="text-2xl font-bold mb-3 font-mono">{title}</h3>
        <p className="text-foreground/70 mb-4 flex-1">{description}</p>
        
        <div className="flex flex-wrap gap-2 pt-4 border-t border-border">
          {technologies.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 text-xs font-mono bg-primary/10 text-primary border border-primary/20 rounded-full"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
