import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Send } from "lucide-react";
import { useState, useRef } from "react";
import { useToast } from "@/hooks/use-toast";
import emailjs from "@emailjs/browser";

export function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const form = e.target as HTMLFormElement;
    const name = (form.elements.namedItem("name") as HTMLInputElement).value;
    const email = (form.elements.namedItem("email") as HTMLInputElement).value;
    const message = (form.elements.namedItem("message") as HTMLTextAreaElement).value;

    try {
      await emailjs.send(
        "service_xp3ahei",
        "template_84ppg7r",
        {
          from_name: name,
          to_name: "Mantu",
          from_email: email,
          to_email: "mantuforwork@gmail.com",
          message: message,
        },
        "J4e0zAhd-MFfJOX6M"
      );

      toast({
        title: "Message sent!",
        description: "Thanks for reaching out. I'll get back to you soon.",
      });
      form.reset();
    } catch {
      toast({
        title: "Failed to send.",
        description: "Something went wrong. Please try emailing directly at mantuforwork@gmail.com",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-32 relative">
      <div className="container px-6 mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-primary font-mono mb-4">06. What's Next?</div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">Get In Touch</h2>
          <p className="text-muted-foreground text-lg mb-12 max-w-2xl mx-auto">
            Whether you have a question, a project proposal, or just want to say hi, my inbox is open. I'm currently looking for new opportunities.
          </p>

          <form ref={formRef} onSubmit={handleSubmit} className="max-w-xl mx-auto text-left space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-mono text-muted-foreground">Name</label>
                <Input id="name" name="name" required className="bg-card border-border focus-visible:ring-primary h-12" placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-mono text-muted-foreground">Email</label>
                <Input id="email" name="email" type="email" required className="bg-card border-border focus-visible:ring-primary h-12" placeholder="john@example.com" />
              </div>
            </div>
            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-mono text-muted-foreground">Message</label>
              <Textarea id="message" name="message" required className="bg-card border-border focus-visible:ring-primary min-h-[150px] resize-none" placeholder="Your message here..." />
            </div>

            <Button type="submit" size="lg" className="w-full md:w-auto h-14 px-8 font-mono" disabled={isSubmitting}>
              {isSubmitting ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-background border-t-transparent rounded-full animate-spin" />
                  Sending...
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  Send Message <Send size={18} />
                </div>
              )}
            </Button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
