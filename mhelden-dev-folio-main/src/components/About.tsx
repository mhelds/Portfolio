const About = () => {
  return (
    <section id="about" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
            <span className="text-primary font-mono">//</span> About Me
          </h2>
          
          <div className="bg-card border border-border rounded-lg p-8 md:p-12 glow-effect">
            <p className="text-lg text-foreground/80 leading-relaxed">
              I am an <span className="text-primary font-semibold">adaptable developer</span> with foundational knowledge 
              in both front-end design and back-end logic. My passion lies in building{" "}
              <span className="text-primary font-semibold">intuitive, user-centric</span> mobile and website interfaces 
              that are clean, functional, and efficient.
            </p>
            
            <p className="text-lg text-foreground/80 leading-relaxed mt-6">
              I have formal training in <span className="font-mono text-primary">Java Fundamentals</span> from{" "}
              <span className="font-semibold">Oracle Academy</span> and essential business process knowledge from the{" "}
              <span className="font-semibold">SAP S/4HANA Global Bike</span> course. My technical foundation includes 
              experience with <span className="font-mono text-primary">C#, HTML, C++, and Python</span>, making me quick 
              to learn new frameworks and solve complex technical challenges.
            </p>

            <div className="mt-8 pt-8 border-t border-border">
              <p className="text-foreground/60 italic">
                "Passionate about creating seamless digital experiences that merge design aesthetics with technical excellence."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
