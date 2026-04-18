import { motion } from "framer-motion";

export function Skills() {
  const skillCategories = [
    {
      title: "Frontend",
      skills: ["JavaScript", "React", "Next.js", "Tailwind CSS", "Bootstrap"]
    },
    {
      title: "Backend",
      skills: ["Node.js", "Express", "REST APIs", "WebSockets"]
    },
    {
      title: "Database & Cloud",
      skills: ["MongoDB", "Vercel"]
    },
    {
      title: "Tools & Practices",
      skills: ["Git", "Jest", "Figma", "System Design"]
    }
  ];

  return (
    <section id="skills" className="py-24 bg-card/30">
      <div className="container px-6 mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-12 flex items-center gap-4">
            <span className="text-primary font-mono text-xl font-normal">02.</span>
            Technical Arsenal
            <div className="h-[1px] bg-border flex-1 ml-4" />
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {skillCategories.map((category, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-background border border-border rounded-xl p-6 hover:shadow-[0_0_30px_-5px_rgba(6,182,212,0.15)] transition-shadow"
              >
                <h3 className="text-xl font-mono font-semibold text-foreground mb-6 pb-4 border-b border-border/50">
                  {category.title}
                </h3>
                <ul className="space-y-3">
                  {category.skills.map((skill, sIdx) => (
                    <li key={sIdx} className="flex items-center gap-3 text-muted-foreground group">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary/40 group-hover:bg-primary group-hover:scale-150 transition-all" />
                      <span className="font-mono text-sm group-hover:text-foreground transition-colors">{skill}</span>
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
