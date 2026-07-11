import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Hero() {
  const imageSources = ["/portfolio-pic.jpg", "/profile.jpg", "/profile.jpg.jpg", "/IMG_7919.jpg"];
  const [imageIndex, setImageIndex] = useState(0);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  } as const;

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    },
  } as const;

  return (
    <section id="hero" className="relative min-h-[100dvh] flex items-center justify-center pt-20 overflow-hidden">
      {/* Abstract Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px] mix-blend-screen" />
        <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-accent/5 rounded-full blur-[150px] mix-blend-screen" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center"
        >
          <div className="flex flex-col space-y-8">
            <motion.div variants={itemVariants}>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.15]">
                Tabot<br />
                <span className="text-primary">
                  Alistar-Gift.
                </span>
              </h1>
            </motion.div>

            <motion.p variants={itemVariants} className="text-base md:text-lg text-muted-foreground max-w-2xl font-medium leading-relaxed">
              I am Software Engineer passionate about building scalable Web and Fullstack applications with JavaScript, Next.js, Express.js, Prisma and PostgreSQL.
            </motion.p>

            <motion.p variants={itemVariants} className="text-base text-muted-foreground max-w-lg leading-relaxed">
              Passionate about software engineering, solving meaningful problems, and continuously improving to become a world-class engineer.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 pt-4">
              <Button 
                size="lg" 
                className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold px-8"
                onClick={() => {
                  const el = document.getElementById("projects");
                  if (el) window.scrollTo({ top: el.offsetTop - 80, behavior: "smooth" });
                }}
              >
                View Projects <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="rounded-full font-semibold px-8 border-border"
                onClick={() => {
                  const el = document.getElementById("contact");
                  if (el) window.scrollTo({ top: el.offsetTop - 80, behavior: "smooth" });
                }}
              >
                <Mail className="mr-2 h-4 w-4" /> Contact Me
              </Button>
              <Button 
                size="lg" 
                variant="ghost" 
                className="rounded-full font-medium px-6 hover:bg-secondary/50"
                asChild
              >
                <a href="#" target="_blank" rel="noopener noreferrer">
                  <Download className="mr-2 h-4 w-4" /> Resume
                </a>
              </Button>
            </motion.div>
          </div>

          <motion.div variants={itemVariants} className="flex justify-center lg:justify-end">
            <div className="relative w-72 h-96 md:w-80 md:h-[28rem] rounded-3xl overflow-hidden border border-border/50 bg-card/30 backdrop-blur-sm shadow-2xl flex items-center justify-center group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 pointer-events-none" />
              {imageIndex < imageSources.length ? (
                <img 
                  src={imageSources[imageIndex]} 
                  alt="Alistar Gift" 
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  onError={() => setImageIndex((prev) => prev + 1)}
                />
              ) : (
                <div className="text-8xl font-black text-primary/20 select-none">AG</div>
              )}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
