import { motion } from "framer-motion";
import { Star, GitFork } from "lucide-react";
import { SiGithub, SiJavascript, SiTypescript, SiCss } from "react-icons/si";

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const stats = [
  { label: "Repositories", value: "12+" },
  { label: "Total Commits", value: "350+" },
  { label: "Pull Requests", value: "24+" },
  { label: "Issues Closed", value: "38+" },
];

const languages = [
  { name: "JavaScript", pct: 45, color: "#F7DF1E", icon: SiJavascript },
  { name: "TypeScript", pct: 30, color: "#3178C6", icon: SiTypescript },
  { name: "CSS", pct: 15, color: "#1572B6", icon: SiCss },
  { name: "Other", pct: 10, color: "#6B7280", icon: null },
];

const repos = [
  { name: "medway-app", desc: "AI-powered medical search engine", stars: 12, forks: 3, lang: "TypeScript", langColor: "#3178C6" },
  { name: "car-fault-diagnosis", desc: "Vehicle fault detection using AI and Flutter", stars: 8, forks: 2, lang: "Dart", langColor: "#00B4AB" },
  { name: "lost-docs-platform", desc: "Lost document recovery and matching platform", stars: 5, forks: 1, lang: "JavaScript", langColor: "#F7DF1E" },
  { name: "portfolio-v2", desc: "My personal portfolio website", stars: 7, forks: 2, lang: "TypeScript", langColor: "#3178C6" },
];

function HeatmapGrid() {
  const weeks = 20;
  const days = 7;
  const cells = Array.from({ length: weeks * days }, (_, i) => {
    const intensity = Math.random();
    if (intensity < 0.5) return 0;
    if (intensity < 0.7) return 1;
    if (intensity < 0.85) return 2;
    if (intensity < 0.95) return 3;
    return 4;
  });

  const colors = [
    "bg-border/40",
    "bg-primary/20",
    "bg-primary/40",
    "bg-primary/70",
    "bg-primary",
  ];

  return (
    <div className="flex gap-1 flex-wrap" style={{ display: "grid", gridTemplateColumns: `repeat(${weeks}, 1fr)`, gridTemplateRows: `repeat(${days}, 1fr)`, gap: "3px" }}>
      {cells.map((level, i) => (
        <div
          key={i}
          className={`w-3 h-3 rounded-sm ${colors[level]}`}
          title={`${level} contributions`}
        />
      ))}
    </div>
  );
}

export default function GitHubStats() {
  return (
    <section id="github" className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[180px]" />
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
            <p className="text-primary text-sm font-semibold tracking-[0.2em] uppercase mb-4">GitHub Statistics</p>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight">
              Commits don't lie —<br />
              <span className="text-muted-foreground font-light italic">building in public.</span>
            </h2>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* Stats Cards */}
            <motion.div variants={fadeUp} className="rounded-2xl border border-border/60 bg-card p-8 space-y-6">
              <div className="flex items-center gap-3">
                <SiGithub className="w-5 h-5 text-foreground" />
                <span className="font-bold text-foreground">GitHub Stats</span>
                <span className="ml-auto text-xs bg-secondary text-muted-foreground px-2 py-1 rounded-full">Placeholder</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat) => (
                  <div key={stat.label} className="rounded-xl bg-secondary/50 border border-border/40 p-4 text-center">
                    <p className="text-3xl font-black text-primary">{stat.value}</p>
                    <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Contribution Graph */}
            <motion.div variants={fadeUp} className="rounded-2xl border border-border/60 bg-card p-8 space-y-6 overflow-hidden">
              <div className="flex items-center justify-between">
                <span className="font-bold text-foreground">Contribution Graph</span>
                <span className="text-xs bg-secondary text-muted-foreground px-2 py-1 rounded-full">2024</span>
              </div>
              <div className="overflow-x-auto">
                <HeatmapGrid />
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span>Less</span>
                {["bg-border/40", "bg-primary/20", "bg-primary/40", "bg-primary/70", "bg-primary"].map((c, i) => (
                  <div key={i} className={`w-3 h-3 rounded-sm ${c}`} />
                ))}
                <span>More</span>
              </div>
            </motion.div>

            {/* Top Languages */}
            <motion.div variants={fadeUp} className="rounded-2xl border border-border/60 bg-card p-8 space-y-6">
              <span className="font-bold text-foreground">Top Languages</span>
              <div className="space-y-4">
                {languages.map((lang) => {
                  const IconComp = lang.icon;
                  return (
                    <div key={lang.name} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          {IconComp && (
                            <IconComp className="w-4 h-4" style={{ color: lang.color }} />
                          )}
                          {!IconComp && (
                            <div className="w-4 h-4 rounded-sm" style={{ backgroundColor: lang.color }} />
                          )}
                          <span className="text-sm font-medium text-foreground">{lang.name}</span>
                        </div>
                        <span className="text-sm text-muted-foreground">{lang.pct}%</span>
                      </div>
                      <div className="h-2 bg-border/40 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${lang.pct}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                          className="h-full rounded-full"
                          style={{ backgroundColor: lang.color }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            {/* Recent Repos */}
            <motion.div variants={fadeUp} className="rounded-2xl border border-border/60 bg-card p-8 space-y-6">
              <span className="font-bold text-foreground">Recent Repositories</span>
              <div className="space-y-3">
                {repos.map((repo) => (
                  <div
                    key={repo.name}
                    className="rounded-xl border border-border/40 bg-secondary/30 p-4 hover:border-primary/30 transition-colors cursor-pointer"
                    data-testid={`repo-${repo.name}`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <p className="font-semibold text-sm text-primary truncate">{repo.name}</p>
                        <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{repo.desc}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 mt-3">
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: repo.langColor }} />
                        <span>{repo.lang}</span>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Star className="w-3 h-3" />
                        <span>{repo.stars}</span>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <GitFork className="w-3 h-3" />
                        <span>{repo.forks}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
