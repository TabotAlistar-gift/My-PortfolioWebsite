import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
} as const;

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
} as const;

const timelineItems = [
  {
    year: "2022",
    title: "Discovered Software Engineering",
    desc: "Began my programming journey by learning the fundamentals of coding and developing a passion for solving real-world problems through technology.",
    done: true,
  },
  {
    year: "2023",
    title: "Built My Programming Foundation",
    desc: "Developed a strong understanding of JavaScript, data structures, algorithms, execution context, asynchronous programming, and software engineering principles.",
    done: true,
  },
  {
    year: "2024",
    title: "Became a Full-Stack Developer",
    desc: "Started building scalable web applications with React, Next.js, Node.js, Express.js, Prisma ORM, and PostgreSQL while mastering modern development workflows.",
    done: true,
  },
  {
    year: "2025",
    title: "Built AI-Powered Applications",
    desc: "Designed and developed intelligent software including MedWay, an AI medical search engine, and other AI-powered solutions focused on solving practical problems.",
    done: true,
  },
  {
    year: "2026",
    title: "Industry Experience & Product Development",
    desc: "Worked on production fintech applications during my internship while building Blueprint, an AI-powered Career Intelligence Platform for software engineers.",
    done: true,
  },
  {
    year: "2027+",
    title: "Engineering at Scale",
    desc: "Expanding into cloud computing, distributed systems, DevOps, Docker, Kubernetes, AWS, CI/CD, and open-source contributions while pursuing senior-level software engineering expertise.",
    done: false,
  },
];

export default function About() {
  return (
    <section id="about" className="py-16 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="space-y-16"
        >
          <motion.div variants={fadeUp} className="max-w-3xl">
            <p className="text-primary text-sm font-semibold tracking-[0.2em] uppercase mb-4">About Me</p>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-8">
              More than code,<br />
              <span className="text-muted-foreground font-light italic">my pursuit of mastery.</span>
            </h2>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <motion.div variants={stagger} className="space-y-6">
              {[
                "I believe great software isn't defined by the amount of code written, but by the problems it solves. That's why I focus on building applications that are reliable, intuitive, and designed with users in mind.",

                   "I'm naturally curious about how technology works beneath the surface. Beyond learning frameworks, I enjoy understanding the systems, architecture, and engineering decisions that make modern applications scalable and maintainable.",

                      "I primarily work with Next.js, TypeScript, Express.js, Prisma, and PostgreSQL, building full-stack applications while continuously strengthening my knowledge of backend engineering, system design, and cloud technologies.",

                         "My ambition is to grow into an engineer capable of building products that make a meaningful impact, contribute to the developer community, and solve real-world challenges through thoughtful software engineering."
              ].map((text, i) => (
                <motion.p
                  key={i}
                  variants={fadeUp}
                  className="text-muted-foreground leading-relaxed text-lg"
                >
                  {text}
                </motion.p>
              ))}
            </motion.div>

            <motion.div variants={stagger} className="space-y-0">
              <motion.p variants={fadeUp} className="text-primary text-sm font-semibold tracking-[0.15em] uppercase mb-8">
                Learning Timeline
              </motion.p>
              <div className="relative">
                <div className="absolute left-[22px] top-0 bottom-0 w-px bg-border" />
                <div className="space-y-8">
                  {timelineItems.map((item, i) => (
                    <motion.div
                      key={i}
                      variants={fadeUp}
                      className="relative flex gap-6 group"
                    >
                      <div className={`relative z-10 flex-shrink-0 w-11 h-11 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                        item.done
                          ? "bg-primary border-primary text-primary-foreground"
                          : "bg-background border-border text-muted-foreground group-hover:border-primary/50"
                      }`}>
                        {item.done
                          ? <CheckCircle className="w-5 h-5" />
                          : <span className="text-xs font-bold">{i + 1}</span>
                        }
                      </div>
                      <div className="pt-1.5 pb-4">
                        <div className="flex items-center gap-3 mb-1">
                          <span className="text-xs font-semibold text-primary tracking-wider">{item.year}</span>
                          {!item.done && (
                            <span className="text-xs bg-secondary text-muted-foreground px-2 py-0.5 rounded-full">In progress</span>
                          )}
                        </div>
                        <h4 className="font-bold text-foreground mb-1">{item.title}</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
