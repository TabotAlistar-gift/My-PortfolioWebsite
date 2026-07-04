import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const timelineItems = [
  { year: "2022", title: "Started Coding Journey", desc: "Discovered programming and fell in love with the craft of building things.", done: true },
  { year: "2023", title: "JavaScript Deep Dive", desc: "Mastered JS fundamentals — execution context, closures, event loop, asynchronous patterns.", done: true },
  { year: "2023", title: "Node.js & Express.js", desc: "Built RESTful APIs and learned server-side development from the ground up.", done: true },
  { year: "2024", title: "Next.js & Full-Stack", desc: "Shipped full-stack applications with Next.js, Prisma, and PostgreSQL.", done: true },
  { year: "2024", title: "AI-Powered Projects", desc: "Integrated AI into real products — MedWay, Car Fault Diagnosis App.", done: true },
  { year: "2025+", title: "System Design & Cloud", desc: "Currently learning Docker, Kubernetes, AWS, and distributed systems.", done: false },
];

export default function About() {
  return (
    <section id="about" className="py-28 relative overflow-hidden">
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
              More than code —<br />
              <span className="text-muted-foreground font-light italic">a pursuit of mastery.</span>
            </h2>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <motion.div variants={stagger} className="space-y-6">
              {[
                "I believe software engineering is more than writing code. It's about understanding systems, thinking in layers, and building things that matter to real people.",
                "I enjoy going deep — not just using a tool, but understanding how it works under the hood. When I learn Node.js, I don't just learn the API; I learn the event loop. When I learn Next.js, I trace how the server renders before the client hydrates.",
                "Currently, I'm mastering JavaScript, Next.js, Express.js, Prisma, and PostgreSQL. I document my learning journey continuously — turning confusion into clarity, one concept at a time.",
                "My long-term goal is to become a world-class software engineer who builds products that solve meaningful problems at scale. Not just someone who ships code — but someone who ships impact.",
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
