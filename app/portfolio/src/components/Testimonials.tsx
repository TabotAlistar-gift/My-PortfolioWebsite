import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
} as const;

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
} as const;

const testimonials = [
  {
    name: "Mentor Name",
    role: "Senior Software Engineer",
    company: "Tech Company",
    initials: "MN",
    text: "Alistar demonstrates a rare combination of deep curiosity and relentless drive. He doesn't just learn tools — he understands the principles behind them. That's what separates great engineers from average ones.",
    color: "from-blue-500/10 to-transparent",
    avatarColor: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  },
  {
    name: "Supervisor Name",
    role: "Engineering Manager",
    company: "Startup",
    initials: "SN",
    text: "Working with Alistar on his projects showed me what's possible when someone truly commits to mastery. His code is thoughtful, his questions are incisive, and his growth trajectory is exceptional.",
    color: "from-primary/10 to-transparent",
    avatarColor: "bg-primary/20 text-primary border-primary/30",
  },
  {
    name: "Colleague Name",
    role: "Full-Stack Developer",
    company: "Collaborator",
    initials: "CN",
    text: "Alistar is the kind of developer who makes everyone around him better. He asks the right questions, documents his learning publicly, and approaches every challenge with genuine intellectual curiosity.",
    color: "from-violet-500/10 to-transparent",
    avatarColor: "bg-violet-500/20 text-violet-400 border-violet-500/30",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 relative overflow-hidden bg-secondary/20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
          className="space-y-16"
        >
          <motion.div variants={fadeUp} className="max-w-2xl">
            <p className="text-primary text-sm font-semibold tracking-[0.2em] uppercase mb-4">Testimonials</p>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight">
              What others say<br />
              <span className="text-muted-foreground font-light italic">about working with me.</span>
            </h2>
            <p className="mt-4 text-muted-foreground text-lg">
              Testimonials from mentors, supervisors and colleagues are coming soon as my network grows.
            </p>
          </motion.div>

          <motion.div variants={stagger} className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <motion.div
                key={t.name}
                variants={fadeUp}
                whileHover={{ y: -6 }}
                className={`relative rounded-2xl border border-border/60 bg-gradient-to-br ${t.color} bg-card p-8 flex flex-col gap-6 group`}
                data-testid={`testimonial-${t.name.toLowerCase().replace(/\s/g, "-")}`}
              >
                <div className="absolute inset-0 bg-card/60 rounded-2xl" />
                <div className="relative z-10 flex flex-col gap-6 h-full">
                  <Quote className="w-8 h-8 text-primary/40 flex-shrink-0" />
                  <p className="text-muted-foreground text-sm leading-relaxed flex-1 italic">
                    "{t.text}"
                  </p>
                  <div className="flex items-center gap-4 pt-4 border-t border-border/40">
                    <div className={`w-12 h-12 rounded-full border-2 flex items-center justify-center font-bold text-sm flex-shrink-0 ${t.avatarColor}`}>
                      {t.initials}
                    </div>
                    <div>
                      <p className="font-bold text-foreground text-sm">{t.name}</p>
                      <p className="text-xs text-muted-foreground">{t.role} · {t.company}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
