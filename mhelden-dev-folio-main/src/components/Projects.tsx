import ProjectCard from "./ProjectCard";

const Projects = () => {
  const projects = [
    {
      title: "E-Commerce Platform",
      description: "Full-stack e-commerce solution with modern UI/UX, payment integration, and real-time inventory management.",
      image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&q=80",
      technologies: ["C#", "HTML", "CSS", "JavaScript"],
      githubUrl: "https://github.com",
    },
    {
      title: "Task Management App",
      description: "Collaborative task management application with real-time updates, team spaces, and progress tracking.",
      image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&q=80",
      technologies: ["Python", "HTML", "CSS"],
      githubUrl: "https://github.com",
    },
    {
      title: "Weather Dashboard",
      description: "Interactive weather dashboard with geolocation support, forecasts, and beautiful data visualizations.",
      image: "https://images.unsplash.com/photo-1592210454359-9043f067919b?w=800&q=80",
      technologies: ["C++", "HTML", "JavaScript"],
      githubUrl: "https://github.com",
    },
    {
      title: "Portfolio Website",
      description: "Personal portfolio website showcasing projects, skills, and professional experience with modern design.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
      technologies: ["HTML", "CSS", "JavaScript"],
      githubUrl: "https://github.com",
    },
  ];

  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
            <span className="text-primary font-mono">//</span> Featured Projects
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={project.title}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <ProjectCard {...project} />
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-muted-foreground mb-4">
              More projects available on my GitHub profile
            </p>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-mono"
            >
              View All Projects →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
