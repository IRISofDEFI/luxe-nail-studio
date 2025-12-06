import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Phone, Mail, MessageCircle, Instagram, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { AiFillTikTok } from "react-icons/ai";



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
      value: "+234 4 902 547 8767",
      href: "https://wa.me/2348000000000",
      color: "bg-[#25D366]",
    },
    {
  icon: AiFillTikTok,
  label: "TikTok",
  value: "@nailsbydehbie",
  href: "https://www.tiktok.com/@nailsbydehbie?_r=1&_t=ZS-91zP25qCoGi",
  color: "bg-gradient-to-br from-black via-gray-800 to-gray-900",
},

    {
      icon: Phone,
      label: "Phone",
      value: "+234 902 547 8767",
      href: "tel:+2348000000000",
      color: "bg-primary",
    },
    {
      icon: Mail,
      label: "Email",
      value: "blessgeo02@gmail.com",
      href: "blessgeo02@gmail.com",
      color: "bg-accent",
    },
  ];

  return (
    <section id="contact" className="py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-10 sm:mb-12 md:mb-16">
          <span className="text-primary font-medium uppercase tracking-widest text-xs sm:text-sm">
            Contact Us
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-2 sm:mt-3 mb-3 sm:mb-4">
            Get in Touch
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base px-2">
            Have questions or want to reach out? We'd love to hear from you!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12">
          {/* Contact Links */}
          <div className="space-y-4 sm:space-y-6">
            <h3 className="font-serif text-xl sm:text-2xl font-semibold text-foreground mb-4 sm:mb-6">
              Connect With Us
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {contactLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-luxury bg-card flex items-center gap-3 sm:gap-4 hover:shadow-elevated transition-all duration-300 p-4 sm:p-5"
                >
                  <div
                    className={`w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl ${link.color} flex items-center justify-center flex-shrink-0`}
                  >
                    <link.icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm text-muted-foreground">{link.label}</p>
                    <p className="font-medium text-foreground text-sm sm:text-base truncate">{link.value}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div className="card-luxury bg-card p-4 sm:p-6 md:p-8">
            <h3 className="font-serif text-xl sm:text-2xl font-semibold text-foreground mb-4 sm:mb-6">
              Send a Message
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
              <div className="space-y-1.5 sm:space-y-2">
                <Label htmlFor="contactName" className="text-foreground text-sm">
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
                  className="rounded-lg sm:rounded-xl border-border bg-background h-10 sm:h-11 text-sm sm:text-base"
                />
              </div>

              <div className="space-y-1.5 sm:space-y-2">
                <Label htmlFor="contactEmail" className="text-foreground text-sm">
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
                  className="rounded-lg sm:rounded-xl border-border bg-background h-10 sm:h-11 text-sm sm:text-base"
                />
              </div>

              <div className="space-y-1.5 sm:space-y-2">
                <Label htmlFor="contactMessage" className="text-foreground text-sm">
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
                  className="rounded-lg sm:rounded-xl border-border bg-background resize-none text-sm sm:text-base"
                />
              </div>

              <Button type="submit" variant="default" size="lg" className="w-full h-11 sm:h-12 text-sm sm:text-base">
                <Send className="w-4 h-4 sm:w-5 sm:h-5" />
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
