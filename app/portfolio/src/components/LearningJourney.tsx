import { motion } from "framer-motion";
import { Check, Circle } from "lucide-react";
import {
  SiJavascript, SiNodedotjs, SiExpress, SiNextdotjs,
  SiDocker, SiKubernetes,
} from "react-icons/si";
import { Brain, GitBranch, Cloud, Code2 } from "lucide-react";

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const roadmap = [
  { label: "JavaScript Deep Dive", icon: SiJavascript, done: true, color: "#F7DF1E", desc: "Closures, prototypes, event loop, async/await" },
  { label: "Execution Context", icon: Code2, done: true, color: "currentColor", desc: "Call stack, scope chains, hoisting" },
  { label: "Closures", icon: Code2, done: true, color: "currentColor", desc: "Lexical scope, memory management, patterns" },
  { label: "Node.js", icon: SiNodedotjs, done: true, color: "#339933", desc: "Event-driven I/O, streams, modules" },
  { label: "Express.js", icon: SiExpress, done: true, color: "currentColor", desc: "REST APIs, middleware, routing" },
  { label: "Next.js", icon: SiNextdotjs, done: true, color: "currentColor", desc: "SSR, SSG, App Router, edge functions" },
  { label: "System Design", icon: Brain, done: false, color: "currentColor", desc: "Scalability, load balancing, databases" },
  { label: "Docker", icon: SiDocker, done: false, color: "#2496ED", desc: "Containers, images, Docker Compose" },
  { label: "Kubernetes", icon: SiKubernetes, done: false, color: "#326CE5", desc: "Orchestration, deployments, services" },
  { label: "AWS", icon: Cloud, done: false, color: "currentColor", desc: "EC2, S3, Lambda, RDS, CloudFront" },
  { label: "Open Source", icon: GitBranch, done: false, color: "currentColor", desc: "Contributing to real-world projects" },
  { label: "DSA", icon: Code2, done: false, color: "currentColor", desc: "Data Structures & Algorithms mastery" },
];

const completedCount = roadmap.filter((r) => r.done).length;
const progressPct = Math.round((completedCount / roadmap.length) * 100);

export default function LearningJourney() {
  return (
    <section id="journey" className="py-28 relative overflow-hidden bg-secondary/20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
          className="space-y-16"
        >
          <motion.div variants={fadeUp} className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-primary text-sm font-semibold tracking-[0.2em] uppercase mb-4">Learning Journey</p>
              <h2 className="text-4xl md:text-5xl font-black tracking-tight">
                My current roadmap<br />
                <span className="text-muted-foreground font-light italic">documented in public.</span>
              </h2>
            </div>
            <div className="flex-shrink-0 text-right">
              <p className="text-6xl font-black text-primary">{progressPct}%</p>
              <p className="text-sm text-muted-foreground mt-1">{completedCount} of {roadmap.length} milestones</p>
            </div>
          </motion.div>

          {/* Progress bar */}
          <motion.div variants={fadeUp} className="relative h-2 bg-border/60 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${progressPct}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
              className="absolute left-0 top-0 h-full bg-gradient-to-r from-primary to-amber-400 rounded-full"
            />
          </motion.div>

          <motion.div
            variants={stagger}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {roadmap.map((item) => {
              const IconComp = item.icon;
              return (
                <motion.div
                  key={item.label}
                  variants={fadeUp}
                  whileHover={{ y: -4 }}
                  className={`relative rounded-2xl border p-6 flex items-start gap-4 transition-all duration-300 ${
                    item.done
                      ? "border-primary/30 bg-primary/5"
                      : "border-border/50 bg-card/50 opacity-70 hover:opacity-90"
                  }`}
                  data-testid={`journey-item-${item.label.toLowerCase().replace(/\s/g, "-")}`}
                >
                  {/* Status icon */}
                  <div className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center ${
                    item.done
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary border border-border text-muted-foreground"
                  }`}>
                    {item.done
                      ? <Check className="w-5 h-5" />
                      : <Circle className="w-4 h-4" />
                    }
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <IconComp
                        className="w-4 h-4 flex-shrink-0"
                        style={{ color: item.color === "currentColor" ? undefined : item.color }}
                      />
                      <h4 className={`font-bold text-sm truncate ${item.done ? "text-foreground" : "text-muted-foreground"}`}>
                        {item.label}
                      </h4>
                    </div>
                    <p className="text-xs text-muted-foreground/80 leading-relaxed">{item.desc}</p>
                    {item.done && (
                      <span className="inline-flex items-center gap-1 mt-2 text-xs text-primary font-semibold">
                        <Check className="w-3 h-3" /> Completed
                      </span>
                    )}
                    {!item.done && (
                      <span className="inline-block mt-2 text-xs text-muted-foreground/60 font-medium">
                        Coming up
                      </span>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
