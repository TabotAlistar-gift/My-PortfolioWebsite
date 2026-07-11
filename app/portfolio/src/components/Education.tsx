import { useState } from "react";
import { motion } from "framer-motion";
import { GraduationCap, BookOpen, Award } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
} as const;

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
} as const;

const coursework = [
  "Data Structures",
  "Algorithms",
  "Database Systems",
  "Software Engineering",
  "Computer Networks",
  "Operating Systems",
  "Computer Architecture",
];

const PdfIcon = () => (
  <div className="w-8 h-8 rounded bg-rose-600 flex items-center justify-center flex-shrink-0 text-white font-bold text-[10px] select-none">
    PDF
  </div>
);

const PngIcon = () => (
  <div className="w-8 h-8 rounded bg-blue-600 flex items-center justify-center flex-shrink-0 text-white font-bold text-[10px] select-none">
    PNG
  </div>
);

export default function Education() {
  const [activeCert, setActiveCert] = useState<{
    title: string;
    type: "image" | "pdf";
    src: string;
  } | null>(null);

  return (
    <section id="education" className="py-16 relative overflow-hidden">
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
            </h2>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* University Card */}
            <motion.div
              variants={fadeUp}
              whileHover={{ y: -6 }}
              className="rounded-2xl border border-border/60 bg-card p-8 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
              <div className="relative z-10">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                    <GraduationCap className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground">B.Eng in Computer Engineering</h3>
                    <p className="text-primary font-semibold">University of Buea</p>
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
              className="rounded-2xl border border-border/60 bg-card p-8 flex flex-col group"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                  <Award className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground">Certifications</h3>
                  <p className="text-muted-foreground text-sm">Verified credentials</p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 flex-grow">
                {/* Cert 1 - PNG */}
                <div 
                  onClick={() => setActiveCert({
                    title: "AWS Services Fundamentals",
                    type: "image",
                    src: "/cert1.png"
                  })}
                  className="border border-border/60 rounded-xl overflow-hidden bg-card hover:border-primary/40 hover:shadow-md transition-all duration-300 flex flex-col cursor-pointer group/cert"
                >
                  {/* Slack Header */}
                  <div className="flex items-center gap-3 p-3 bg-secondary/50 border-b border-border/50">
                    <PngIcon />
                    <div className="flex flex-col min-w-0 text-left">
                      <span className="text-sm font-semibold text-foreground truncate group-hover/cert:text-primary transition-colors">AWS_Services_Fundamentals.png</span>
                      <span className="text-xs text-muted-foreground">PNG Image</span>
                    </div>
                  </div>
                  {/* Slack Body (Preview) */}
                  <div className="h-44 bg-zinc-950/5 dark:bg-zinc-950/20 flex items-center justify-center overflow-hidden relative">
                    <img 
                      src="/cert1.png" 
                      alt="AWS Certificate" 
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover/cert:scale-105"
                    />
                  </div>
                </div>

                {/* Cert 2 - PDF */}
                <div 
                  onClick={() => setActiveCert({
                    title: "Software Security Workshop",
                    type: "pdf",
                    src: "/cert2.pdf"
                  })}
                  className="border border-border/60 rounded-xl overflow-hidden bg-card hover:border-primary/40 hover:shadow-md transition-all duration-300 flex flex-col cursor-pointer group/cert"
                >
                  {/* Slack Header */}
                  <div className="flex items-center gap-3 p-3 bg-secondary/50 border-b border-border/50">
                    <PdfIcon />
                    <div className="flex flex-col min-w-0 text-left">
                      <span className="text-sm font-semibold text-foreground truncate group-hover/cert:text-primary transition-colors">Software_Security_Workshop.pdf</span>
                      <span className="text-xs text-muted-foreground">PDF Document</span>
                    </div>
                  </div>
                  {/* Slack Body (Preview Mockup) */}
                  <div className="h-44 bg-white p-4 flex flex-col justify-between overflow-hidden border-t border-zinc-100">
                    <div className="text-center space-y-1">
                      <p className="text-[10px] font-bold text-zinc-800 tracking-wider uppercase">Certificate of Participation</p>
                      <p className="text-[8px] text-zinc-500 italic">Awarded To</p>
                      <p className="text-xs font-serif font-bold text-zinc-900 border-b border-zinc-200 pb-1 max-w-[80%] mx-auto">Tabot Alistar Gift Arrey</p>
                    </div>
                    <div className="text-center space-y-1">
                      <p className="text-[9px] font-semibold text-zinc-800 leading-tight">One-Day Workshop on Software Security</p>
                      <p className="text-[7px] text-zinc-400">Nexgen Group & ANTIC · Buea, Cameroon</p>
                    </div>
                    <div className="flex justify-between items-end mt-2">
                      <div className="text-left">
                        <p className="text-[6px] text-zinc-400">Date: 25th Nov 2023</p>
                      </div>
                      <div className="w-6 h-6 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center">
                        <Award className="w-3 h-3 text-amber-600" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <Dialog open={activeCert !== null} onOpenChange={(open) => { if (!open) setActiveCert(null); }}>
        <DialogContent className="max-w-4xl w-[95vw] md:w-[85vw] p-6 bg-card border border-border shadow-2xl rounded-2xl">
          {activeCert && (
            <div className="flex flex-col h-full">
              <h3 className="text-xl font-bold text-foreground mb-4">{activeCert.title}</h3>
              <div className="flex-grow overflow-hidden flex items-center justify-center bg-zinc-950/5 dark:bg-zinc-950/40 rounded-xl min-h-[50vh]">
                {activeCert.type === "image" ? (
                  <img 
                    src={activeCert.src} 
                    alt={activeCert.title} 
                    className="max-h-[70vh] w-auto object-contain rounded-lg shadow-md"
                  />
                ) : (
                  <iframe 
                    src={activeCert.src} 
                    title={activeCert.title} 
                    className="w-full h-[70vh] rounded-lg border-0 shadow-md"
                  />
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
