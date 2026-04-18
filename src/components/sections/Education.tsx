import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

const education = [
  {
    id: 1,
    institution: "Patliputra University",
    degree: "Bachelor of Computer Applications (BCA)",
    field: "Computer Science & Applications",
    period: "2024 — 2027",
    grade: "In Progress",
    logo: "PU",
    logoColor: "from-cyan-500 to-blue-600",
    ringColor: "border-cyan-500/30",
    highlights: [
      "Core subjects: Data Structures, DBMS, Operating Systems, Computer Networks",
      "Developed multiple full-stack web projects as part of coursework",
      "Gained hands-on experience with Java, C++, PHP, and web technologies",
    ],
  },
  {
    id: 2,
    institution: "Board of Intermediate Education",
    degree: "Intermediate (Class XII)",
    field: "Science (Physics, Chemistry, Mathematics)",
    period: "2022 — 2024",
    grade: "75%",
    logo: "XII",
    logoColor: "from-purple-500 to-violet-600",
    ringColor: "border-purple-500/30",
    highlights: [
      "Specialisation in Physics, Chemistry and Mathematics (PCM)",
      "Developed strong analytical and problem-solving foundation",
    ],
  },
  {
    id: 3,
    institution: "Board of Secondary Education",
    degree: "Matriculation (Class X)",
    field: "General Studies",
    period: "2021 — 2022",
    grade: "80%",
    logo: "X",
    logoColor: "from-emerald-500 to-teal-600",
    ringColor: "border-emerald-500/30",
    highlights: [
      "Scored distinction in Mathematics and Science",
      "Built a strong academic base across all core subjects",
    ],
  },
];

export function Education() {
  return (
    <section id="education" className="py-24 bg-background relative">
      <div className="container px-6 mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-16 flex items-center gap-4">
            <span className="text-primary font-mono text-xl font-normal">05.</span>
            Where I Learned
            <div className="h-[1px] bg-border flex-1 ml-4" />
          </h2>

          <div className="space-y-8">
            {education.map((edu, idx) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.12 }}
                className={`relative rounded-2xl border bg-card/50 p-6 md:p-8 flex flex-col md:flex-row gap-6 md:gap-8 hover:bg-card/80 transition-colors ${edu.ringColor}`}
              >
                {/* Logo badge */}
                <div className="flex-shrink-0 flex items-start">
                  <div
                    className={`w-16 h-16 rounded-xl bg-gradient-to-br ${edu.logoColor} flex items-center justify-center shadow-lg`}
                  >
                    {edu.logo === "PU" ? (
                      <GraduationCap className="text-white w-7 h-7" />
                    ) : (
                      <span className="text-white font-bold text-lg font-mono">
                        {edu.logo}
                      </span>
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-2 mb-1">
                    <div>
                      <h3 className="text-lg font-bold text-foreground leading-tight">
                        {edu.degree}
                      </h3>
                      <p className="text-primary font-mono text-sm mt-0.5">
                        {edu.institution}
                      </p>
                      <p className="text-muted-foreground text-sm mt-0.5">
                        {edu.field}
                      </p>
                    </div>
                    <div className="flex flex-col items-start md:items-end gap-1 shrink-0">
                      <span className="font-mono text-xs text-muted-foreground bg-background border border-border px-3 py-1 rounded-full">
                        {edu.period}
                      </span>
                      <span className="font-mono text-xs text-secondary font-semibold">
                        {edu.grade}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-4 space-y-2">
                    {edu.highlights.map((point, i) => (
                      <li
                        key={i}
                        className="flex gap-3 text-muted-foreground text-sm items-start"
                      >
                        <span className="text-primary font-mono mt-0.5 shrink-0">▹</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
