import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "Nexus Analytics",
    description: "A high-performance analytics dashboard for SaaS companies. Features real-time data processing, interactive D3 charts, and fully customizable reporting widgets.",
    tags: ["React", "TypeScript", "Tailwind", "Recharts"],
    imageStyle: "bg-gradient-to-br from-indigo-500/20 to-purple-500/20",
    borderGlow: "group-hover:shadow-[0_0_30px_rgba(99,102,241,0.2)]",
    links: { github: "#", live: "#" }
  },
  {
    title: "Quantum E-Commerce",
    description: "Headless e-commerce storefront with sub-second page loads. Integrates Stripe for payments and Sanity for content management. Built for maximum conversion.",
    tags: ["Next.js", "Stripe", "Prisma", "PostgreSQL"],
    imageStyle: "bg-gradient-to-bl from-cyan-500/20 to-blue-500/20",
    borderGlow: "group-hover:shadow-[0_0_30px_rgba(6,182,212,0.2)]",
    links: { github: "#", live: "#" }
  },
  {
    title: "Aura Task Manager",
    description: "A collaborative project management tool featuring real-time multiplayer editing, drag-and-drop kanban boards, and intelligent notification routing.",
    tags: ["React", "Node.js", "Socket.io", "Zustand"],
    imageStyle: "bg-gradient-to-tr from-emerald-500/20 to-teal-500/20",
    borderGlow: "group-hover:shadow-[0_0_30px_rgba(16,185,129,0.2)]",
    links: { github: "#", live: "#" }
  },
  {
    title: "Vortex CMS",
    description: "A lightweight, developer-first content management system. Features a beautiful block-based editor and a lightning-fast GraphQL API delivery layer.",
    tags: ["TypeScript", "GraphQL", "Express", "Docker"],
    imageStyle: "bg-gradient-to-tl from-rose-500/20 to-orange-500/20",
    borderGlow: "group-hover:shadow-[0_0_30px_rgba(244,63,94,0.2)]",
    links: { github: "#", live: "#" }
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-24 relative" data-testid="projects-section">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
            Featured <span className="text-primary">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-transparent rounded-full" />
          <p className="mt-6 text-muted-foreground max-w-2xl">
            A selection of my recent work. Each project was built to solve a specific problem, 
            focusing on performance, clean code, and exceptional user experience.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`group flex flex-col bg-card/40 border border-white/10 rounded-2xl overflow-hidden transition-all duration-500 hover:-translate-y-2 ${project.borderGlow}`}
            >
              {/* Image Placeholder */}
              <div className={`w-full h-56 relative overflow-hidden ${project.imageStyle}`}>
                <div className="absolute inset-0 bg-black/20 mix-blend-overlay" />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-black/40 flex items-center justify-center gap-4 backdrop-blur-sm">
                  <Button variant="secondary" size="sm" className="rounded-full font-medium" asChild>
                    <a href={project.links.github} target="_blank" rel="noopener noreferrer">
                      <Github className="w-4 h-4 mr-2" /> Code
                    </a>
                  </Button>
                  <Button variant="default" size="sm" className="rounded-full font-medium" asChild>
                    <a href={project.links.live} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-4 h-4 mr-2" /> Live Demo
                    </a>
                  </Button>
                </div>
                {/* Decorative mock UI elements */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80%] h-32 bg-background/80 rounded-t-xl border-t border-x border-white/10 shadow-2xl p-4 flex flex-col gap-3 transform translate-y-8 group-hover:translate-y-4 transition-transform duration-500">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  </div>
                  <div className="flex gap-2">
                    <div className="h-2 w-1/3 bg-white/10 rounded" />
                    <div className="h-2 w-1/4 bg-primary/40 rounded" />
                  </div>
                  <div className="h-16 w-full bg-white/5 rounded mt-auto" />
                </div>
              </div>

              {/* Content */}
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-2xl font-heading font-bold text-white mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-6 leading-relaxed flex-grow">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map((tag) => (
                    <span 
                      key={tag} 
                      className="px-3 py-1 text-xs font-medium text-white/70 bg-white/5 border border-white/10 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <Button variant="outline" className="border-primary/50 text-primary hover:bg-primary/10">
            View All Projects <Github className="ml-2 h-4 w-4" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
