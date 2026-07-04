import { motion } from "framer-motion";
import { GraduationCap, BookOpen, Award } from "lucide-react";

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const coursework = [
  "Data Structures",
  "Algorithms",
  "Database Systems",
  "Software Engineering",
  "Computer Networks",
  "Operating Systems",
  "Discrete Mathematics",
  "Computer Architecture",
];

export default function Education() {
  return (
    <section id="education" className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[150px]" />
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
            <p className="text-primary text-sm font-semibold tracking-[0.2em] uppercase mb-4">Education</p>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight">
              Academic foundation<br />
              <span className="text-muted-foreground font-light italic">and lifelong learning.</span>
            </h2>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* University Card */}
            <motion.div
              variants={fadeUp}
              whileHover={{ y: -6 }}
              className="lg:col-span-2 rounded-2xl border border-border/60 bg-card p-8 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
              <div className="relative z-10">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                    <GraduationCap className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground">BSc Computer Science</h3>
                    <p className="text-primary font-semibold">University of Cameroon</p>
                    <p className="text-muted-foreground text-sm mt-1">2022 – 2026 · Full-time</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-primary flex-shrink-0" />
                    <span className="text-sm font-semibold text-foreground">Relevant Coursework</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {coursework.map((course) => (
                      <span
                        key={course}
                        className="text-sm bg-secondary border border-border/60 text-secondary-foreground px-3 py-1.5 rounded-xl"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Certifications */}
            <motion.div
              variants={fadeUp}
              whileHover={{ y: -6 }}
              className="rounded-2xl border-2 border-dashed border-border/60 bg-card/30 p-8 flex flex-col items-center justify-center text-center group"
            >
              <div className="w-16 h-16 rounded-2xl border-2 border-dashed border-border/60 flex items-center justify-center mb-6 group-hover:border-primary/40 transition-colors">
                <Award className="w-7 h-7 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
              <h3 className="font-bold text-foreground text-lg mb-2">Certifications</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Certifications from recognized platforms are coming soon as I continue to learn and grow.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-3 w-full">
                {["AWS", "Meta", "Google", "Coursera"].map((platform) => (
                  <div
                    key={platform}
                    className="h-10 rounded-xl border border-dashed border-border/50 flex items-center justify-center"
                  >
                    <span className="text-xs text-muted-foreground/60">{platform}</span>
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
