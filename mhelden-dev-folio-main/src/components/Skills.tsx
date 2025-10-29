import { Code2, Database, Layout, Terminal } from "lucide-react";

const Skills = () => {
  const skills = [
    { name: "C#", category: "Backend", icon: Code2 },
    { name: "HTML", category: "Frontend", icon: Layout },
    { name: "C++", category: "Systems", icon: Terminal },
    { name: "Python", category: "Scripting", icon: Code2 },
    { name: "Java", category: "Enterprise", icon: Code2 },
    { name: "SAP S/4HANA", category: "Business", icon: Database },
  ];

  return (
    <section id="skills" className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
            <span className="text-primary font-mono">//</span> Skills & Tech Stack
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill, index) => {
              const Icon = skill.icon;
              return (
                <div
                  key={skill.name}
                  className="group bg-card border border-border rounded-lg p-6 hover:border-primary transition-all duration-300 glow-effect animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold font-mono mb-1">{skill.name}</h3>
                      <p className="text-sm text-muted-foreground">{skill.category}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <p className="text-muted-foreground">
              Always expanding my toolkit and staying current with emerging technologies
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
