import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Terminal, Download } from "lucide-react";
import heroBg from "@/assets/hero-bg.png";

export function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-background/80 md:bg-background/70 backdrop-blur-[2px] z-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background z-10" />
        <img
          src={heroBg}
          alt="Hero Abstract Background"
          className="w-full h-full object-cover opacity-50"
        />
      </div>
      <div className="container relative z-20 px-6 mx-auto flex flex-col items-start max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2 mb-6 text-secondary font-mono bg-secondary/10 px-4 py-2 rounded-full border border-secondary/20"
        >
          <Terminal size={16} />
          <span className="text-sm">Hello, World. I am</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-4 text-foreground"
        >
          Mantu Kumar.
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-3xl md:text-5xl lg:text-6xl font-bold text-muted-foreground mb-8 max-w-3xl leading-tight"
        >
          I build <span className="text-primary">precise</span>, high-performance web experiences.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-10 leading-relaxed"
        >
          Full Stack Developer &amp; UI Craftsman focused on creating scalable Web Applications and stunning interfaces.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Button size="lg" className="font-mono h-14 px-8 text-base group" asChild>
            <a href="#work">
              View My Work
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>
          <Button size="lg" variant="outline" className="font-mono h-14 px-8 text-base border-primary/30 hover:bg-primary/10" asChild>
            <a href="#contact">Get in Touch</a>
          </Button>
          <Button size="lg" variant="outline" className="font-mono h-14 px-8 text-base border-secondary/30 hover:bg-secondary/10 text-secondary hover:text-secondary group" asChild>
            <a href={`${import.meta.env.BASE_URL}MantuKumar_Resume.pdf`} download="MantuKumar_Resume.pdf">
              <Download className="mr-2 w-5 h-5 group-hover:translate-y-0.5 transition-transform" />
              Resume
            </a>
          </Button>
        </motion.div>
      </div>
      <div className="absolute bottom-10 left-10 hidden lg:block font-mono text-xs text-muted-foreground/30 z-20">
        <div>&gt; System initialized.</div>
        <div>&gt; Loading modules... [OK]</div>
        <div className="animate-pulse">&gt; Ready for input_</div>
      </div>
    </section>
  );
}
