import { motion } from "framer-motion";

export function Experience() {
  const experiences = [
    {
      company: "Self-employed",
      role: "Independent Full Stack Web Developer",
      date: "Jan 2025 — Present · 1 yr 4 mos",
      location: "Greater Patna Area · Remote",
      description: [
        "Built scalable MERN applications with secure authentication and RESTful APIs.",
        "Integrated frontend with backend services using modern routing and API handling.",
        "Designed responsive UIs using Tailwind CSS, Material UI, and Bootstrap.",
        "Focused on clean architecture, debugging, and performance optimization across full-stack projects."
      ]
    }
  ];

  return (
    <section id="experience" className="py-24 bg-card/30 relative">
      <div className="container px-6 mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-16 flex items-center gap-4">
            <span className="text-primary font-mono text-xl font-normal">04.</span>
            Where I've Built
            <div className="h-[1px] bg-border flex-1 ml-4" />
          </h2>

          <div className="relative border-l border-border/60 ml-3 md:ml-6 space-y-12">
            {experiences.map((exp, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative pl-8 md:pl-12"
              >
                <div className="absolute w-4 h-4 bg-background border-2 border-primary rounded-full -left-[9px] top-1.5" />

                <div className="flex flex-col md:flex-row md:items-center justify-between mb-2 gap-2">
                  <h3 className="text-xl font-bold text-foreground">
                    {exp.role} <span className="text-primary">@ {exp.company}</span>
                  </h3>
                  <span className="font-mono text-sm text-muted-foreground bg-background border border-border px-3 py-1 rounded-full w-fit">
                    {exp.date}
                  </span>
                </div>
                {exp.location && (
                  <p className="text-sm text-muted-foreground font-mono mb-1">{exp.location}</p>
                )}

                <ul className="mt-4 space-y-3">
                  {exp.description.map((item, i) => (
                    <li key={i} className="flex gap-3 text-muted-foreground items-start">
                      <span className="text-secondary font-mono mt-1">&gt;</span>
                      <p>{item}</p>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
