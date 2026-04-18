import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";
import { SiInstagram } from "react-icons/si";

const socials = [
  {
    name: "GitHub",
    href: "https://github.com/mantukumar22",
    icon: <Github className="w-7 h-7" />,
    label: "@mantukumar22",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/mantukumar22",
    icon: <Linkedin className="w-7 h-7" />,
    label: "mantukumar22",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/amritcodes_",
    icon: <SiInstagram className="w-7 h-7" />,
    label: "@amritcodes_",
  },
  {
    name: "Email",
    href: "mailto:mantuforwork@gmail.com",
    icon: <Mail className="w-7 h-7" />,
    label: "mantuforwork@gmail.com",
  },
];

export function SocialLinks() {
  return (
    <section className="py-20 bg-card/30 border-t border-border/50">
      <div className="container px-6 mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-primary font-mono text-sm mb-3">08. Connect</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Find Me Online</h2>
          <p className="text-muted-foreground mb-12 max-w-xl mx-auto">
            Let's connect — whether it's a project idea, a collaboration, or just to say hello.
          </p>

          <div className="flex flex-wrap justify-center gap-6">
            {socials.map((social, idx) => (
              <motion.a
                key={social.name}
                href={social.href}
                target={social.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                whileHover={{ y: -4 }}
                className="flex flex-col items-center gap-3 bg-background border border-border rounded-2xl px-8 py-6 hover:border-primary/50 hover:shadow-[0_0_20px_-5px_rgba(6,182,212,0.2)] transition-all group w-44"
              >
                <span className="text-muted-foreground group-hover:text-primary transition-colors">
                  {social.icon}
                </span>
                <span className="font-mono font-semibold text-foreground text-sm">{social.name}</span>
                <span className="text-xs text-muted-foreground font-mono truncate w-full text-center">{social.label}</span>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
