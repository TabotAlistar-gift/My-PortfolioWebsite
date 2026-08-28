import { motion } from "framer-motion";
import { Github, ExternalLink, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
} as const;

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
} as const;

interface Project {
  name: string;
  logo?: string;
  description: string;
  tech: string[];
  github?: string;
  demo: string;
  gradient: string;
  accentColor: string;
  borderColor: string;
  badge?: string;
}

const projects: Project[] = [
  {
    name: "MedWay",
    logo: "/medway-logo.png",
    description:
      "MedWay is an AI-powered medical search engine designed to provide fast, reliable, and structured healthcare information. The platform aggregates data from trusted medical sources and combines it with symptom analysis, disease comparison, interactive study tools and downloadable reports.",
    tech: ["Next.js", "Node.js", "Prisma", "Llama 3"],
    demo: "https://medway-app.vercel.app/",
    gradient: "from-blue-600/30 via-cyan-600/20 to-teal-600/10",
    accentColor: "text-cyan-400",
    borderColor: "border-cyan-900/70",
  },
  {
    name: "GIFORA",
    logo: "/GIFORA logo.png",
    description:
    "GIFORA is a luxury lifestyle brand where timeless craftsmanship meets modern elegance. We create fashion, beauty, and lifestyle experiences that empower women to live confidently, express themselves authentically, and embrace luxury every day.",   
    tech: ["Next.js", "Node.js", "Prisma", "Llama 3"],
    demo: "https://gifora-webapp-5atj.vercel.app/",
    gradient: "from-zinc-600/30 via-zinc-700/20 to-zinc-800/10",
    accentColor: "text-zinc-400",
    borderColor: "border-zinc-500/20",
  },
  {
    name: "Lost Document Recovery",
    logo: "/LDRMS logo.png",
    description:
      "Platform connecting people who lose important documents with those who find them. Uses smart matching and verified reporting to reunite documents with their rightful owners.",
    tech: ["Next.js", "Express.js", "PostgreSQL"],
    demo: "#",
    gradient: "from-purple-600/30 via-violet-600/20 to-indigo-600/10",
    accentColor: "text-violet-400",
    borderColor: "border-violet-500/20",
  },
  {
    name: "Blueprint",
    logo: "/Blueprint logo.png",
    description:
      "Blueprint is an AI-powered career companion designed for software engineers to track their growth, organize achievements, prepare for opportunities, and accelerate their professional journey through intelligent insights and developer-focused tools.",
    tech: ["React", "TypeScript", "Tailwind CSS"],
    demo: "#",
    gradient: "from-blue-600/30 via-blue-500/20 to-blue-400/10",
    accentColor: "text-blue-400",
    borderColor: "border-blue-500/20",
    badge: "Coming Soon",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-16 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[180px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
          className="space-y-16"
        >
          <motion.div variants={fadeUp} className="max-w-2xl">
            <p className="text-primary text-sm font-semibold tracking-[0.2em] uppercase mb-4">Featured Projects</p>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight">
              Things I've built<br />
              <span className="text-muted-foreground font-light italic">that I'm proud of.</span>
            </h2>
          </motion.div>

          <motion.div
            variants={stagger}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {projects.map((project) => (
              <motion.div
                key={project.name}
                variants={fadeUp}
                whileHover={{ y: -8, scale: 1.01 }}
                className={`group relative rounded-2xl border ${project.borderColor} bg-card overflow-hidden flex flex-col`}
                data-testid={`project-card-${project.name.toLowerCase().replace(/\s/g, "-")}`}
              >
                {/* Thumbnail */}
                <div className={`relative h-48 ${project.logo ? 'bg-white' : `bg-gradient-to-br ${project.gradient}`} flex items-center justify-center overflow-hidden`}>
                  {!project.logo && <div className="absolute inset-0 bg-gradient-to-t from-card/50 to-transparent" />}
                  {project.logo ? (
                    <img 
                      src={project.logo} 
                      alt={`${project.name} logo`} 
                      className="h-20 w-auto object-contain z-10 transition-transform duration-500 group-hover:scale-110"
                    />
                  ) : (
                    <span className={`text-5xl font-black ${project.accentColor} opacity-30 select-none`}>
                      {project.name.slice(0, 2).toUpperCase()}
                    </span>
                  )}
                  <div className="absolute bottom-4 left-4">
                    <div className="flex gap-2">
                      {project.tech.map((t) => (
                        <span key={t} className="text-xs bg-background/60 backdrop-blur-sm border border-border/50 text-foreground px-2 py-0.5 rounded-full">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-col flex-1 p-6 space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-bold text-xl text-foreground">{project.name}</h3>
                    {project.badge && (
                      <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full bg-primary/10 text-primary border border-primary/20 shrink-0">
                        {project.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed flex-1">{project.description}</p>

                  <div className="flex gap-3 pt-2">
                    {project.demo && project.demo !== "#" ? (
                      <Button
                        size="sm"
                        className="flex-1 rounded-xl bg-primary text-primary-foreground text-sm"
                        asChild
                        data-testid={`project-demo-${project.name.toLowerCase().replace(/\s/g, "-")}`}
                      >
                        <a href={project.demo} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="mr-2 h-4 w-4" /> Live Demo
                        </a>
                      </Button>
                    ) : (
                      <Button
                        size="sm"
                        variant="outline"
                        disabled
                        className="flex-1 rounded-xl text-sm opacity-60 cursor-not-allowed"
                        data-testid={`project-demo-${project.name.toLowerCase().replace(/\s/g, "-")}`}
                      >
                        <ExternalLink className="mr-2 h-4 w-4" /> Demo Coming Soon
                      </Button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Placeholder card */}
            <motion.div
              variants={fadeUp}
              whileHover={{ y: -8 }}
              className="relative rounded-2xl border border-dashed border-border/60 bg-card/30 flex flex-col items-center justify-center p-12 min-h-[340px] group cursor-default"
            >
              <div className="w-16 h-16 rounded-2xl border-2 border-dashed border-border/60 flex items-center justify-center mb-4 group-hover:border-primary/40 transition-colors">
                <Plus className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
              <p className="text-muted-foreground font-medium text-center">More coming soon</p>
              <p className="text-muted-foreground/60 text-sm text-center mt-2">New projects are in progress</p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
