import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { SiGithub } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import { Mail, MapPin, Send } from "lucide-react";

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
} as const;

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
} as const;

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  subject: z.string().min(4, "Subject must be at least 4 characters"),
  message: z.string().min(20, "Message must be at least 20 characters"),
});

type ContactForm = z.infer<typeof contactSchema>;

const socials = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/tabot-alistar-gift/",
    icon: FaLinkedin,
    color: "#0A66C2",
    hoverClass: "hover:border-blue-500/50 hover:bg-blue-500/5",
  },
  {
    label: "GitHub",
    href: "https://github.com/TabotAlistar-gift",
    icon: SiGithub,
    color: "currentColor",
    hoverClass: "hover:border-foreground/30 hover:bg-foreground/5",
  },
  {
    label: "alistargift195@gmail.com",
    href: "mailto:alistargift195@gmail.com",
    icon: Mail,
    color: "currentColor",
    hoverClass: "hover:border-primary/50 hover:bg-primary/5",
  },
];

export default function Contact() {
  const { toast } = useToast();

  const form = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });

  const onSubmit = async (data: ContactForm) => {
    try {
      // Free form submission handler
      const response = await fetch("https://formspree.io/f/mvzepzzw", {
        method: "POST",
        headers: {
          "Accept": "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        toast({
          title: "Message sent!",
          description: "Thank you for reaching out. I'll get back to you as soon as possible.",
        });
        form.reset();
      } else {
        throw new Error("Failed to submit form");
      }
    } catch (error) {
      toast({
        title: "Error sending message",
        description: "Please try again later or email me directly at alistargift195@gmail.com.",
        variant: "destructive",
      });
    }
  };

  return (
    <section id="contact" className="py-16 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute bottom-0 left-1/4 w-[700px] h-[700px] bg-primary/5 rounded-full blur-[200px]" />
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
            <p className="text-primary text-sm font-semibold tracking-[0.2em] uppercase mb-4">Contact</p>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight">
              Let's build something<br />
              <span className="text-muted-foreground font-light italic">great together.</span>
            </h2>
            <p className="mt-6 text-muted-foreground text-lg leading-relaxed">
              Whether you have a project idea, an opportunity, or just want to connect — I'm always open to a conversation.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-5 gap-12 items-start">
            {/* Form */}
            <motion.div variants={fadeUp} className="lg:col-span-3">
              <div className="rounded-2xl border border-border/60 bg-card p-8">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-sm font-medium">Enter your Name</FormLabel>
                            <FormControl>
                              <Input
                                placeholder=""
                                className="rounded-xl bg-secondary/50 border-border/60 focus:border-primary"
                                data-testid="input-name"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-sm font-medium">Email Address</FormLabel>
                            <FormControl>
                              <Input
                                type="email"
                                placeholder=""
                                className="rounded-xl bg-secondary/50 border-border/60 focus:border-primary"
                                data-testid="input-email"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="subject"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-medium">Subject</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="What's on your mind?"
                              className="rounded-xl bg-secondary/50 border-border/60 focus:border-primary"
                              data-testid="input-subject"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-medium">Message</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Tell me about your project or idea..."
                              rows={6}
                              className="rounded-xl bg-secondary/50 border-border/60 focus:border-primary resize-none"
                              data-testid="textarea-message"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full rounded-xl bg-primary text-primary-foreground font-semibold"
                      disabled={form.formState.isSubmitting}
                      data-testid="button-submit"
                    >
                      <Send className="mr-2 h-4 w-4" />
                      Send Message
                    </Button>
                  </form>
                </Form>
              </div>
            </motion.div>

            {/* Sidebar info */}
            <motion.div variants={stagger} className="lg:col-span-2 space-y-6">
              {/* Location */}
              <motion.div variants={fadeUp} className="rounded-2xl border border-border/60 bg-card p-6 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-0.5">Location</p>
                  <p className="font-bold text-foreground">📍 Cameroon</p>
                  <p className="text-sm text-muted-foreground">Open to opportunities</p>
                </div>
              </motion.div>

              {/* Socials */}
              <motion.div variants={fadeUp} className="rounded-2xl border border-border/60 bg-card p-6 space-y-4">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Connect with me</p>
                <div className="flex flex-col gap-3">
                  {socials.map((social) => {
                    const IconComp = social.icon;
                    return (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex items-center gap-3 rounded-xl border border-border/50 px-4 py-3 transition-all duration-200 ${social.hoverClass}`}
                        data-testid={`social-link-${social.label.toLowerCase()}`}
                      >
                        <IconComp
                          className="w-5 h-5 flex-shrink-0"
                          style={{ color: social.color === "currentColor" ? undefined : social.color }}
                        />
                        <span className="font-medium text-sm text-foreground">{social.label}</span>
                      </a>
                    );
                  })}
                </div>
              </motion.div>

              {/* Availability */}
              <motion.div variants={fadeUp} className="rounded-2xl border border-primary/30 bg-primary/5 p-6 text-center">
                <div className="inline-flex items-center gap-2 mb-3">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary"></span>
                  </span>
                  <span className="text-xs font-semibold text-primary uppercase tracking-wider">Available for opportunities</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Open to work opportunities and collaborations.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
