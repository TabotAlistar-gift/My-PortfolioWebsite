import { motion } from "framer-motion";
import {
  SiHtml5, SiCss, SiJavascript, SiTypescript, SiReact,
  SiNextdotjs, SiTailwindcss, SiNodedotjs, SiExpress,
  SiPrisma, SiPostgresql, SiGit, SiGithub, SiVscodium,
  SiVercel, SiPostman,
} from "react-icons/si";
import { Brain, MessageSquare, BookOpen, Users } from "lucide-react";

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
} as const;

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
} as const;

const categories = [
  {
    title: "Frontend",
    color: "from-blue-500/10 to-cyan-500/5",
    borderColor: "border-blue-500/20",
    accentColor: "text-blue-400",
    skills: [
      { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS3", icon: SiCss, color: "#1572B6" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "Next.js", icon: SiNextdotjs, color: "currentColor" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
    ],
  },
  {
    title: "Backend",
    color: "from-emerald-500/10 to-green-500/5",
    borderColor: "border-emerald-500/20",
    accentColor: "text-emerald-400",
    skills: [
      { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
      { name: "Express.js", icon: SiExpress, color: "currentColor" },
      { name: "Prisma", icon: SiPrisma, color: "#2D3748" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
    ],
  },
  {
    title: "Tools",
    color: "from-violet-500/10 to-purple-500/5",
    borderColor: "border-violet-500/20",
    accentColor: "text-violet-400",
    skills: [
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: SiGithub, color: "currentColor" },
      { name: "VS Code", icon: SiVscodium, color: "#007ACC" },
      { name: "Vercel", icon: SiVercel, color: "currentColor" },
      { name: "Postman", icon: SiPostman, color: "#FF6C37" },
    ],
  },
  {
    title: "Soft Skills",
    color: "from-zinc-500/10 to-zinc-500/5",
    borderColor: "border-zinc-500/20",
    accentColor: "text-zinc-400",
    softSkills: [
      { name: "Problem Solving", Icon: Brain },
      { name: "Communication", Icon: MessageSquare },
      { name: "Continuous Learning", Icon: BookOpen },
      { name: "Teamwork", Icon: Users },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-16 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[150px]" />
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
            <p className="text-primary text-sm font-semibold tracking-[0.2em] uppercase mb-4">Skills</p>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight">
              The tools I use<br />
              <span className="text-muted-foreground font-light italic">to build things.</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {categories.map((cat) => (
              <motion.div
                key={cat.title}
                variants={fadeUp}
                whileHover={{ y: -4 }}
                className={`relative rounded-2xl border ${cat.borderColor} bg-gradient-to-br ${cat.color} backdrop-blur-sm p-8 overflow-hidden`}
              >
                <div className="absolute inset-0 bg-card/40 rounded-2xl" />
                <div className="relative z-10">
                  <h3 className={`text-sm font-semibold tracking-[0.15em] uppercase mb-6 ${cat.accentColor}`}>
                    {cat.title}
                  </h3>

                  {cat.skills && (
                    <motion.div
                      variants={stagger}
                      className="flex flex-wrap gap-3"
                    >
                      {cat.skills.map((skill) => {
                        const IconComp = skill.icon;
                        return (
                          <motion.div
                            key={skill.name}
                            variants={fadeUp}
                            whileHover={{ scale: 1.05, y: -2 }}
                            className="flex items-center gap-2 bg-background/60 border border-border/60 rounded-xl px-4 py-2.5 backdrop-blur-sm"
                            data-testid={`skill-${skill.name.toLowerCase().replace(/\s/g, "-")}`}
                          >
                            <IconComp
                              className="w-4 h-4 flex-shrink-0"
                              style={{ color: skill.color === "currentColor" ? undefined : skill.color }}
                            />
                            <span className="text-sm font-medium text-foreground">{skill.name}</span>
                          </motion.div>
                        );
                      })}
                    </motion.div>
                  )}

                  {cat.softSkills && (
                    <motion.div
                      variants={stagger}
                      className="flex flex-wrap gap-3"
                    >
                      {cat.softSkills.map(({ name, Icon }) => (
                        <motion.div
                          key={name}
                          variants={fadeUp}
                          whileHover={{ scale: 1.05, y: -2 }}
                          className="flex items-center gap-2 bg-background/60 border border-border/60 rounded-xl px-4 py-2.5 backdrop-blur-sm"
                          data-testid={`skill-soft-${name.toLowerCase().replace(/\s/g, "-")}`}
                        >
                          <Icon className="w-4 h-4 text-primary flex-shrink-0" />
                          <span className="text-sm font-medium text-foreground">{name}</span>
                        </motion.div>
                      ))}
                    </motion.div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
