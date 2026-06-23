import { motion } from "framer-motion";

const experiences = [
  {
    company: "TechNova Solutions",
    role: "Senior Frontend Engineer",
    dates: "2021 — Present",
    description: [
      "Led the migration of a legacy monolithic React application to a modular Next.js architecture, improving load times by 40%.",
      "Mentored a team of 4 junior developers and established strict code review and testing standards.",
      "Designed and implemented a comprehensive component library used across 3 major product lines."
    ]
  },
  {
    company: "Altitude Digital",
    role: "Full Stack Developer",
    dates: "2018 — 2021",
    description: [
      "Developed customized e-commerce solutions using React, Node.js, and PostgreSQL for mid-market retail clients.",
      "Integrated third-party APIs including Stripe, SendGrid, and various ERP systems.",
      "Optimized database queries and backend caching, reducing API response times by an average of 200ms."
    ]
  },
  {
    company: "Creative Logic Agency",
    role: "Web Developer",
    dates: "2016 — 2018",
    description: [
      "Built responsive, accessible marketing websites for startup clients using modern CSS, JavaScript, and CMS platforms.",
      "Collaborated closely with UI/UX designers to ensure pixel-perfect implementation of complex animations and layouts."
    ]
  }
];

export function Experience() {
  return (
    <section id="experience" className="py-24 relative bg-black/20" data-testid="experience-section">
      {/* Top divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center text-center mb-20"
        >
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
            Work <span className="text-primary">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-transparent rounded-full" />
        </motion.div>

        <div className="max-w-3xl mx-auto relative">
          {/* Vertical Timeline Line */}
          <div className="absolute left-0 md:left-8 top-0 bottom-0 w-px bg-white/10" />

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative pl-8 md:pl-24 mb-16 last:mb-0 group"
            >
              {/* Timeline Dot */}
              <div className="absolute left-[-4px] md:left-[28px] top-1.5 w-2.5 h-2.5 rounded-full bg-primary ring-4 ring-background transition-transform duration-300 group-hover:scale-150 group-hover:bg-cyan-400 group-hover:shadow-[0_0_15px_rgba(34,211,238,0.5)]" />
              
              <div className="flex flex-col md:flex-row md:items-baseline md:justify-between mb-2">
                <h3 className="text-2xl font-heading font-bold text-white">{exp.role}</h3>
                <span className="text-sm font-medium text-primary/80 bg-primary/10 px-3 py-1 rounded-full mt-2 md:mt-0 w-fit">
                  {exp.dates}
                </span>
              </div>
              
              <h4 className="text-lg font-medium text-white/60 mb-6">{exp.company}</h4>
              
              <ul className="space-y-3">
                {exp.description.map((item, i) => (
                  <li key={i} className="text-muted-foreground leading-relaxed flex items-start">
                    <span className="mr-3 mt-2 block w-1.5 h-1.5 rounded-full bg-white/20 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
