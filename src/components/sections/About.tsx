import { motion } from "framer-motion";
import { Code2, Layers, Cpu } from "lucide-react";

export function About() {
  const features = [
    {
      icon: <Code2 className="w-6 h-6 text-primary" />,
      title: "Clean Architecture",
      description: "Writing code that humans can read and machines can execute efficiently."
    },
    {
      icon: <Layers className="w-6 h-6 text-secondary" />,
      title: "Pixel Perfection",
      description: "Translating complex designs into responsive, accessible interfaces."
    },
    {
      icon: <Cpu className="w-6 h-6 text-chart-3" />,
      title: "Performance First",
      description: "Optimizing load times, rendering paths, and database queries."
    }
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="container px-6 mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row gap-16 items-start"
        >
          <div className="w-full md:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 flex items-center gap-4">
              <span className="text-primary font-mono text-xl font-normal">01.</span>
              About Me
              <div className="h-[1px] bg-border flex-1 ml-4" />
            </h2>

            <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
              <p>I'm Mantu Kumar, a Full Stack Web Developer from the Greater Patna Area, building scalable web applications with the MERN stack. I don't just assemble components — I craft digital experiences that are intuitive, fast, and built to last.</p>
              <p>
                My journey began with frontend fundamentals — HTML, CSS, JavaScript — and evolved into full-stack development with React, Node.js, Express, and MongoDB. I enjoy bridging the gap between clean UI and solid backend logic.
              </p>
              <p>
                I've shipped real-world projects including a Zerodha trading platform clone, a real-time video calling app, and various MERN applications — all fully deployed and live on the web.
              </p>
            </div>
          </div>

          <div className="w-full md:w-1/2 grid gap-6">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-card border border-border p-6 rounded-xl hover:border-primary/50 transition-colors group"
              >
                <div className="bg-background w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
