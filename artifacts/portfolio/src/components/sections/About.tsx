import { motion } from "framer-motion";
import { Code2, Terminal, MonitorSmartphone, Database } from "lucide-react";

export function About() {
  const stats = [
    { value: "5+", label: "Years Experience" },
    { value: "40+", label: "Projects Completed" },
    { value: "15+", label: "Happy Clients" },
    { value: "99%", label: "Client Satisfaction" },
  ];

  return (
    <section id="about" className="py-24 relative" data-testid="about-section">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
            About <span className="text-primary">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-transparent rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-heading font-semibold text-white mb-6">
              Designing software that bridges the gap between vision and reality.
            </h3>
            <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
              I'm Alex, a frontend-heavy full-stack developer with a deep appreciation for UI/UX design. 
              I don't just write code; I craft experiences. My philosophy is simple: software should feel 
              intuitive, perform flawlessly, and look stunning.
            </p>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Based in San Francisco, I've spent the last 5 years building everything from high-conversion 
              landing pages to complex data-heavy SaaS platforms. When I'm not coding, I'm analyzing 
              design trends, contributing to open source, or brewing the perfect cup of pour-over coffee.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {stats.map((stat, i) => (
                <div key={i} className="flex flex-col items-start">
                  <span className="text-3xl font-heading font-bold text-white">{stat.value}</span>
                  <span className="text-sm text-muted-foreground mt-1">{stat.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            <div className="bg-card/50 border border-white/5 p-6 rounded-2xl hover:bg-card/80 transition-colors">
              <div className="h-12 w-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-4">
                <MonitorSmartphone className="h-6 w-6" />
              </div>
              <h4 className="text-xl font-semibold text-white mb-2">Frontend Dev</h4>
              <p className="text-muted-foreground text-sm">Building pixel-perfect, responsive, and accessible user interfaces.</p>
            </div>
            
            <div className="bg-card/50 border border-white/5 p-6 rounded-2xl hover:bg-card/80 transition-colors mt-0 sm:mt-8">
              <div className="h-12 w-12 bg-indigo-500/10 text-indigo-400 rounded-xl flex items-center justify-center mb-4">
                <Database className="h-6 w-6" />
              </div>
              <h4 className="text-xl font-semibold text-white mb-2">Backend Arch</h4>
              <p className="text-muted-foreground text-sm">Designing scalable databases and robust API endpoints.</p>
            </div>
            
            <div className="bg-card/50 border border-white/5 p-6 rounded-2xl hover:bg-card/80 transition-colors">
              <div className="h-12 w-12 bg-cyan-500/10 text-cyan-400 rounded-xl flex items-center justify-center mb-4">
                <Code2 className="h-6 w-6" />
              </div>
              <h4 className="text-xl font-semibold text-white mb-2">Clean Code</h4>
              <p className="text-muted-foreground text-sm">Writing maintainable, DRY, and well-documented software.</p>
            </div>
            
            <div className="bg-card/50 border border-white/5 p-6 rounded-2xl hover:bg-card/80 transition-colors mt-0 sm:mt-8">
              <div className="h-12 w-12 bg-purple-500/10 text-purple-400 rounded-xl flex items-center justify-center mb-4">
                <Terminal className="h-6 w-6" />
              </div>
              <h4 className="text-xl font-semibold text-white mb-2">DevOps</h4>
              <p className="text-muted-foreground text-sm">Streamlining deployments and ensuring high availability.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
