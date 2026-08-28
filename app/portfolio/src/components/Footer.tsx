import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { SiGithub } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import { Mail } from "lucide-react";

const navLinks = [
  { name: "About", href: "/about" },
  { name: "Skills", href: "/skills" },
  { name: "Projects", href: "/projects" },
  { name: "Experience", href: "/experience" },
  { name: "Contact", href: "/contact" },
];

const socials = [
  { icon: FaLinkedin, href: "https://www.linkedin.com/in/tabot-alistar-gift/", label: "LinkedIn" },
  { icon: SiGithub, href: "https://github.com/TabotAlistar-gift", label: "GitHub" },
  { icon: Mail, href: "mailto:alistargift195@gmail.com", label: "Email" },
];

export default function Footer() {
  const [, setLocation] = useLocation();

  const navigateTo = (href: string) => {
    setLocation(href);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-border/40 bg-background overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute bottom-0 left-0 right-0 h-[200px] bg-gradient-to-t from-primary/3 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="text-2xl font-black tracking-tighter">
              <span className="text-primary">Alistar</span>Gift
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
              Software Engineer from Cameroon, building scalable applications and solving real-world problems.
            </p>
            <div className="flex gap-3">
              {socials.map(({ icon: IconComp, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -3, scale: 1.1 }}
                  className="w-9 h-9 rounded-xl border border-border/60 bg-secondary/50 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
                  aria-label={label}
                  data-testid={`footer-social-${label.toLowerCase()}`}
                >
                  <IconComp className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="space-y-4">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-[0.15em]">Navigation</p>
            <div className="grid grid-cols-2 gap-2">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => navigateTo(link.href)}
                  className="text-left text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  {link.name}
                </button>
              ))}
            </div>
          </div>

          {/* Quote */}
          <div className="space-y-4">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-[0.15em]">Philosophy</p>
            <blockquote className="text-primary text-lg font-medium italic leading-relaxed">
              "Using technology to solve real problems and create lasting impact."
            </blockquote>
            <p className="text-xs text-muted-foreground">— Alistar Gift</p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-border/40 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © 2026 Alistar Gift. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground/60">
            Designed and built with passion
          </p>
        </div>
      </div>
    </footer>
  );
}
