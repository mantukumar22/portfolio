import { motion } from "framer-motion";
import { Award, ExternalLink, Hash, CalendarDays } from "lucide-react";

const certs = [
  {
    title: "Website Development Workshop",
    issuer: "Techkriti IIT Kanpur",
    org: "EISystems Technologies × IIT Kanpur",
    date: "March 21, 2026",
    id: "EIS/TK26/6",
    verifyUrl: "https://www.robokwik.com/certificatevalidation",
    highlight: true,
    badge: "IIT",
    badgeColor: "text-amber-400 bg-amber-400/10 border-amber-400/30",
    glowColor: "hover:shadow-[0_0_30px_-5px_rgba(251,191,36,0.2)]",
    borderHover: "hover:border-amber-400/40",
    description: "Hands-on workshop on web development organized by EISystems Technologies in association with the flagship technical festival of IIT Kanpur.",
  },
  {
    title: "Introduction to Web Development with ChatGPT",
    issuer: "Online Certification",
    org: "Professional Development Program",
    date: "March 13, 2026",
    id: "9957272",
    verifyUrl: null,
    highlight: false,
    badge: "AI + Web",
    badgeColor: "text-primary bg-primary/10 border-primary/30",
    glowColor: "hover:shadow-[0_0_30px_-5px_rgba(6,182,212,0.15)]",
    borderHover: "hover:border-primary/40",
    description: "Certification covering modern web development techniques enhanced with AI-assisted workflows and ChatGPT integration.",
  },
  {
    title: "Web Development for Beginners",
    issuer: "Online Certification",
    org: "Professional Development Program",
    date: "March 13, 2026",
    id: "9957093",
    verifyUrl: null,
    highlight: false,
    badge: "Web Dev",
    badgeColor: "text-secondary bg-secondary/10 border-secondary/30",
    glowColor: "hover:shadow-[0_0_30px_-5px_rgba(139,92,246,0.15)]",
    borderHover: "hover:border-secondary/40",
    description: "Foundational certification covering core web development skills including HTML, CSS, and JavaScript fundamentals.",
  },
];

export function Certifications() {
  return (
    <section id="certifications" className="py-24 relative">
      <div className="container px-6 mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-16 flex items-center gap-4">
            <span className="text-primary font-mono text-xl font-normal">06.</span>
            Certifications
            <div className="h-[1px] bg-border flex-1 ml-4" />
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {certs.map((cert, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.12 }}
                className={`relative bg-card border border-border rounded-2xl p-6 flex flex-col gap-4 transition-all ${cert.glowColor} ${cert.borderHover}`}
              >
                {idx === 0 && (
                  <div className="absolute -top-3 left-5">
                    <span className="text-xs font-mono font-bold bg-amber-400 text-black px-3 py-1 rounded-full">
                      ★ Most Prestigious
                    </span>
                  </div>
                )}

                <div className="flex items-start justify-between gap-3 mt-2">
                  <div className={`w-12 h-12 rounded-xl border flex items-center justify-center shrink-0 ${cert.badgeColor}`}>
                    <Award className="w-6 h-6" />
                  </div>
                  <span className={`text-xs font-mono font-semibold px-3 py-1 rounded-full border ${cert.badgeColor}`}>
                    {cert.badge}
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-bold text-foreground leading-snug mb-1">
                    {cert.title}
                  </h3>
                  <p className="text-sm font-mono text-muted-foreground">{cert.org}</p>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                  {cert.description}
                </p>

                <div className="space-y-1.5 pt-2 border-t border-border/50">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground font-mono">
                    <CalendarDays className="w-3.5 h-3.5 shrink-0" />
                    <span>{cert.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground font-mono">
                    <Hash className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{cert.id}</span>
                  </div>
                </div>

                {cert.verifyUrl && (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs font-mono text-amber-400 hover:text-amber-300 transition-colors mt-1"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Verify Certificate
                  </a>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
