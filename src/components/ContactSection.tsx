import { useState } from "react";
import { Mail, Phone, MapPin, Github, Linkedin, Send } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

const ContactSection = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [sending, setSending] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);

    // Mailto fallback since there's no backend
    const mailtoLink = `mailto:amuthagunavathi@gmail.com?subject=${encodeURIComponent(formData.subject || "Portfolio Contact")}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`)}`;
    window.open(mailtoLink, "_blank");

    toast({ title: "Opening email client", description: "Your default email app will open with the message." });
    setSending(false);
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <section id="contact" className="py-24">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-center mb-4">
          Get In <span className="text-gradient">Touch</span>
        </h2>
        <p className="text-muted-foreground text-center max-w-xl mx-auto mb-16">
          I'm always open to new opportunities and collaborations
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-4xl mx-auto">
          {/* Contact Info */}
          <div className="glass rounded-xl p-8 flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-heading font-semibold text-foreground mb-6">Contact Information</h3>
              <div className="space-y-5">
                <a href="mailto:amuthagunavathi@gmail.com" className="flex items-center gap-4 text-muted-foreground hover:text-foreground transition-colors group">
                  <div className="p-2.5 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <Mail className="h-5 w-5 text-primary" />
                  </div>
                  <span className="text-sm">amuthagunavathi@gmail.com</span>
                </a>
                <a href="tel:+918270592967" className="flex items-center gap-4 text-muted-foreground hover:text-foreground transition-colors group">
                  <div className="p-2.5 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <Phone className="h-5 w-5 text-primary" />
                  </div>
                  <span className="text-sm">+91 82705 92967</span>
                </a>
                <div className="flex items-center gap-4 text-muted-foreground">
                  <div className="p-2.5 rounded-lg bg-primary/10">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <span className="text-sm">Dindigul, Tamil Nadu, India</span>
                </div>
              </div>
            </div>
            <div className="mt-8 pt-6 border-t border-border flex items-center gap-4">
              <a href="https://github.com/Amutha04" target="_blank" rel="noopener noreferrer" className="p-3 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors text-foreground">
                <Github className="h-5 w-5" />
              </a>
              <a href="https://www.linkedin.com/in/amutha-r-7a8b4525a" target="_blank" rel="noopener noreferrer" className="p-3 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors text-foreground">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="glass rounded-xl p-8 space-y-5">
            <h3 className="text-lg font-heading font-semibold text-foreground mb-2">Send a Message</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input name="name" placeholder="Your Name" value={formData.name} onChange={handleChange} required className="bg-background/50" />
              <Input name="email" type="email" placeholder="Your Email" value={formData.email} onChange={handleChange} required className="bg-background/50" />
            </div>
            <Input name="subject" placeholder="Subject" value={formData.subject} onChange={handleChange} className="bg-background/50" />
            <Textarea name="message" placeholder="Your message..." value={formData.message} onChange={handleChange} required rows={5} className="bg-background/50 resize-none" />
            <Button type="submit" disabled={sending} className="w-full gap-2">
              <Send className="h-4 w-4" />
              Send Message
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
