import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import zerodhaImg from "@/assets/zerodha.png";
import zoomImg from "@/assets/zoom.png";
import todoImg from "@/assets/todo.png";
import laundryImg from "@/assets/laundry.png";

export function Projects() {
  const projects = [
    {
      title: "Zerodha & Kite Trading Platform Clone",
      description: "A full-stack clone of the Zerodha trading platform and Kite dashboard built with the MERN stack. Features a complete landing site with working routes, integrated signup flow, real-time trading data from APIs, dynamic stock charts, holdings and positions management, buy/sell order windows, and secure authentication.",
      tech: ["React.js", "React Router", "Node.js", "Express.js", "MongoDB Atlas", "Passport Auth", "Chart.js", "Axios", "Jest"],
      image: zerodhaImg,
      github: "https://github.com/mantukumar22/Zerodha_clone",
      live: "https://zerodha-clone-9y5j.onrender.com",
      liveKite: "https://zerodha-clone-kite.onrender.com"
    },
    {
      title: "ApnazoomCall",
      description: "A full-stack real-time video and audio calling web app — like a meeting session with chat and screen sharing for teaching. Features user authentication, live video/audio calls via Socket.IO, and a fully responsive UI. Built from scratch and deployed on Render.",
      tech: ["React (Vite)", "Material UI", "Node.js", "Express.js", "MongoDB", "Socket.IO", "JWT", "REST API"],
      image: zoomImg,
      github: "https://github.com/mantukumar22/ApnazoomCall.git",
      live: "https://apnazoomcall-frontend.onrender.com",
      liveKite: ""
    },
    {
      title: "Full-Stack To-Do Application",
      description: "A full-stack To-Do List app with CRUD functionality, real-time task updates, search, and a responsive UI. Built RESTful APIs with Express and MongoDB for data persistence. Frontend deployed on Netlify and backend on Render with optimized builds and environment configuration.",
      tech: ["React (Vite)", "Tailwind CSS", "Axios", "Node.js", "Express.js", "MongoDB", "Mongoose"],
      image: todoImg,
      github: "https://github.com/mantukumar22/todo-frontend.git",
      live: "https://todoapplicationamrit.netlify.app",
      liveKite: ""
    },
    {
      title: "LaundryPro – Laundry Service Booking Website",
      description: "A frontend laundry service platform with a service booking form with validation, email verification integration via the EmailJS API, and a responsive, user-friendly interface. Strengthened frontend development skills, UI/UX design practices, and hands-on API integration experience.",
      tech: ["HTML", "CSS", "JavaScript", "EmailJS API"],
      image: laundryImg,
      github: "https://github.com/mantukumar22/laundryPro_frontend_A4_final.git",
      live: "https://laundrypro12.netlify.app/",
      liveKite: ""
    }
  ];

  return (
    <section id="work" className="py-24">
      <div className="container px-6 mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-16 flex items-center gap-4">
            <span className="text-primary font-mono text-xl font-normal">03.</span>
            Featured Work
            <div className="h-[1px] bg-border flex-1 ml-4" />
          </h2>

          <div className="space-y-8">
            {projects.map((project, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-card border border-border rounded-xl p-8 hover:shadow-[0_0_30px_-5px_rgba(6,182,212,0.15)] transition-shadow"
              >
                {project.image && (
                  <div className="rounded-lg overflow-hidden border border-border mb-6 aspect-video">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                  <h3 className="text-xl font-bold text-foreground">{project.title}</h3>
                  <div className="flex gap-3 shrink-0">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg border border-border hover:border-primary/50 hover:text-primary text-muted-foreground transition-colors"
                        aria-label="GitHub"
                      >
                        <Github size={18} />
                      </a>
                    )}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg border border-border hover:border-primary/50 hover:text-primary text-muted-foreground transition-colors"
                        aria-label="Live Demo"
                      >
                        <ExternalLink size={18} />
                      </a>
                    )}
                    {project.liveKite && (
                      <a
                        href={project.liveKite}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg border border-border hover:border-primary/50 hover:text-primary text-muted-foreground transition-colors text-xs font-mono"
                        aria-label="Kite Demo"
                      >
                        Kite
                      </a>
                    )}
                  </div>
                </div>

                <p className="text-muted-foreground mb-6 leading-relaxed">{project.description}</p>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-3 py-1 rounded-full text-xs font-mono bg-background border border-border text-muted-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
