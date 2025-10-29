import { Award, BookOpen } from "lucide-react";

const Certificates = () => {
  const certificates = [
    {
      title: "Oracle Academy Java Fundamentals",
      issuer: "Oracle Academy",
      description: "Comprehensive training in Java programming fundamentals, object-oriented concepts, and best practices.",
      icon: Award,
      color: "from-red-500/20 to-orange-500/20",
    },
    {
      title: "SAP S/4HANA Introduction",
      issuer: "SAP University Alliances",
      description: "Essential business process knowledge using SAP S/4HANA Global Bike course curriculum.",
      icon: BookOpen,
      color: "from-blue-500/20 to-cyan-500/20",
    },
  ];

  return (
    <section id="certificates" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
            <span className="text-primary font-mono">//</span> Certificates & Training
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {certificates.map((cert, index) => {
              const Icon = cert.icon;
              return (
                <div
                  key={cert.title}
                  className="group bg-card border border-border rounded-lg overflow-hidden hover:border-primary transition-all duration-300 glow-effect animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <div className={`h-2 bg-gradient-to-r ${cert.color}`}></div>
                  <div className="p-8">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                        <Icon className="h-8 w-8 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold mb-2">{cert.title}</h3>
                        <p className="text-primary font-mono text-sm">{cert.issuer}</p>
                      </div>
                    </div>
                    <p className="text-foreground/70 leading-relaxed">{cert.description}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <p className="text-muted-foreground">
              Committed to continuous learning and professional development
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certificates;
