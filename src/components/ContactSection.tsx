import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Phone, Mail, MessageCircle, Instagram, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const ContactSection = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "We'll get back to you as soon as possible.",
    });
    setFormData({ name: "", email: "", message: "" });
  };

  const contactLinks = [
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: "+234 800 000 0000",
      href: "https://wa.me/2348000000000",
      color: "bg-[#25D366]",
    },
    {
      icon: Instagram,
      label: "Instagram",
      value: "@luxenails",
      href: "https://instagram.com/luxenails",
      color: "bg-gradient-to-br from-[#833AB4] via-[#E1306C] to-[#F77737]",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+234 800 000 0000",
      href: "tel:+2348000000000",
      color: "bg-primary",
    },
    {
      icon: Mail,
      label: "Email",
      value: "hello@luxenails.com",
      href: "mailto:hello@luxenails.com",
      color: "bg-accent",
    },
  ];

  return (
    <section id="contact" className="section-padding bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <span className="text-primary font-medium uppercase tracking-widest text-sm">
            Contact Us
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground mt-3 mb-4">
            Get in Touch
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Have questions or want to reach out? We'd love to hear from you!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Links */}
          <div className="space-y-6">
            <h3 className="font-serif text-2xl font-semibold text-foreground mb-6">
              Connect With Us
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {contactLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-luxury bg-card flex items-center gap-4 hover:shadow-elevated transition-all duration-300"
                >
                  <div
                    className={`w-12 h-12 rounded-xl ${link.color} flex items-center justify-center flex-shrink-0`}
                  >
                    <link.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{link.label}</p>
                    <p className="font-medium text-foreground">{link.value}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div className="card-luxury bg-card">
            <h3 className="font-serif text-2xl font-semibold text-foreground mb-6">
              Send a Message
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="contactName" className="text-foreground">
                  Name
                </Label>
                <Input
                  id="contactName"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  required
                  className="rounded-xl border-border bg-background"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="contactEmail" className="text-foreground">
                  Email
                </Label>
                <Input
                  id="contactEmail"
                  type="email"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  required
                  className="rounded-xl border-border bg-background"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="contactMessage" className="text-foreground">
                  Message
                </Label>
                <Textarea
                  id="contactMessage"
                  placeholder="How can we help you?"
                  rows={4}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  required
                  className="rounded-xl border-border bg-background resize-none"
                />
              </div>

              <Button type="submit" variant="default" size="lg" className="w-full">
                <Send className="w-5 h-5" />
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
