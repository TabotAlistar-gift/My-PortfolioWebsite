import { motion } from "framer-motion";
import { Briefcase, Code2, Trophy, Heart } from "lucide-react";

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
} as const;

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
} as const;

const fadeLeft = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
} as const;

const fadeRight = {
  hidden: { opacity: 0, x: 30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
} as const;

const experiences = [
  {
    type: "Internship",
    icon: Briefcase,
    title: "Software Engineering Intern",
    company: "Tangento Group LTD",
    period: "August 2025 - December 2025",
    location: "On-site",
    description:
      "Contributed to frontend development using React and TypeScript. Collaborated with senior engineers on building scalable UI components and improving code quality. Participated in daily standups and code reviews.",
    skills: ["React", "TypeScript", "REST APIs", "Git"],
    color: "from-blue-500/50 to-transparent",
    accentColor: "text-blue-400",
  },
  {
    type: "Employee",
    icon: Code2,
    title: "Frontend Developer",
    company: "Tangento Group LTD",
    period: "2025 – Present",
    location: "On-site",
    description:
      "Designed and developed responsive, user-centric web applications, collaborating across the development lifecycle to deliver scalable, high-performance solutions while continuously improving frontend architecture, usability, and code quality.",
    skills: ["Next.js", "Express.js", "PostgreSQL", "Prisma", "Vite"],
    color: "from-primary/10 to-transparent",
    accentColor: "text-primary",
  },
  {
    type: "Leadership",
    icon: Trophy,
    title: "Tech Project Lead",
    company: "University course project Lead",
    period: "2023",
    location: "On-campus",
    description:
      "Led a group of student developers, and mentored peers in web development fundamentals. Grew the club's active membership by fostering a culture of learning and collaboration.",
    skills: ["Leadership", "Collabration", "Mentorship", "Community Building"],
    color: "from-violet-500/10 to-transparent",
    accentColor: "text-violet-400",
  },
  {
    type: "Volunteer",
    icon: Heart,
    title: "Trainee",
    company: "Creative Cameroon",
    period: "2026",
    location: "Buea, Cameroon",
    description:
      "Participating in an intensive leadership and personal development program, strengthening skills in public speaking, entrepreneurship, branding, content creation, communication, teamwork, and professional development through hands-on training, collaborative projects, and community engagement.",
    skills: ["Public-Speaking", "Fashion", "Modelling", "Digital media"],
    color: "from-rose-500/10 to-transparent",
    accentColor: "text-rose-400",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-16 relative overflow-hidden bg-secondary/20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
          className="space-y-16"
        >
          <motion.div variants={fadeUp} className="max-w-2xl">
            <p className="text-primary text-sm font-semibold tracking-[0.2em] uppercase mb-4">Experience</p>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight">
              Where I've worked<br />
              <span className="text-muted-foreground font-light italic">and what I've done.</span>
            </h2>
          </motion.div>

          <div className="relative">
            {/* Center line (desktop) */}
            <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-border -translate-x-px" />

            <div className="space-y-12 lg:space-y-0">
              {experiences.map((exp, i) => {
                const isLeft = i % 2 === 0;
                const IconComp = exp.icon;
                return (
                  <div key={exp.title} className="relative lg:grid lg:grid-cols-2 lg:gap-8 lg:items-center">
                    {/* Center dot (desktop) */}
                    <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full border-2 border-border bg-background items-center justify-center">
                      <IconComp className={`w-5 h-5 ${exp.accentColor}`} />
                    </div>

                    {/* Card — alternates left/right */}
                    <motion.div
                      variants={isLeft ? fadeLeft : fadeRight}
                      className={`${isLeft ? "lg:col-start-1" : "lg:col-start-2"} lg:py-6`}
                    >
                      <div className={`relative rounded-2xl bg-gradient-to-br ${exp.color} border border-border/60 bg-card p-8 group`}>
                        <div className="absolute inset-0 bg-card/70 rounded-2xl" />
                        <div className="relative z-10">
                          {/* Mobile icon */}
                          <div className={`lg:hidden inline-flex items-center gap-2 text-xs font-semibold ${exp.accentColor} uppercase tracking-wider mb-4`}>
                            <IconComp className="w-4 h-4" />
                            {exp.type}
                          </div>
                          <div className="hidden lg:block mb-4">
                            <span className={`text-xs font-semibold ${exp.accentColor} uppercase tracking-wider`}>{exp.type}</span>
                          </div>

                          <h3 className="text-xl font-bold text-foreground mb-1">{exp.title}</h3>
                          <div className="flex flex-wrap gap-2 text-sm text-muted-foreground mb-4">
                            <span className="font-medium">{exp.company}</span>
                            <span>·</span>
                            <span>{exp.period}</span>
                            <span>·</span>
                            <span>{exp.location}</span>
                          </div>
                          <p className="text-muted-foreground text-sm leading-relaxed mb-6">{exp.description}</p>
                          <div className="flex flex-wrap gap-2">
                            {exp.skills.map((s) => (
                              <span
                                key={s}
                                className="text-xs bg-secondary border border-border/60 text-secondary-foreground px-3 py-1 rounded-full"
                              >
                                {s}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>

                    {/* Empty column for spacing on desktop */}
                    {isLeft && <div className="hidden lg:block lg:col-start-2" />}
                    {!isLeft && <div className="hidden lg:block lg:col-start-1 lg:row-start-1" />}
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
