import { Instagram, MessageCircle, Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
    { icon: MessageCircle, href: "https://wa.me/2348000000000", label: "WhatsApp" },
    { icon: Phone, href: "tel:+2348000000000", label: "Phone" },
    { icon: Mail, href: "mailto:hello@luxenails.com", label: "Email" },
  ];

  const quickLinks = [
    { label: "Services", href: "#services" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Book Now", href: "#booking" },
    { label: "About", href: "#about" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <footer className="bg-foreground text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-3xl font-bold mb-4">
              Luxe<span className="text-primary">Nails</span>
            </h3>
            <p className="text-primary-foreground/70 max-w-md mb-6 leading-relaxed">
              Premium nail artistry and care for the modern woman. We create 
              beautiful, healthy nails that make you feel confident and uniquely beautiful.
            </p>
            <div className="flex items-center gap-2 text-primary-foreground/70">
              <MapPin className="w-5 h-5 text-primary" />
              <span>123 Beauty Lane, Lekki Phase 1, Lagos</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-xl font-semibold mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-primary-foreground/70 hover:text-primary transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-serif text-xl font-semibold mb-5">Follow Us</h4>
            <div className="flex gap-3">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-full bg-primary-foreground/10 hover:bg-primary flex items-center justify-center transition-colors duration-300"
                  aria-label={link.label}
                >
                  <link.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-primary-foreground/10 mt-12 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-primary-foreground/50 text-sm">
              © {currentYear} LuxeNails. All rights reserved.
            </p>
            <p className="text-primary-foreground/50 text-sm">
              Designed with ♥ for beauty lovers
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
