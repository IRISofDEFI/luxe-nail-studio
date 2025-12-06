import { Instagram, MessageCircle, Phone, Mail, MapPin } from "lucide-react";
import { AiFillTikTok } from "react-icons/ai"; // REAL TikTok icon from react-icons

const quickLinks = [
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Book Now", href: "#booking" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
    { icon: MessageCircle, href: "https://wa.me/2348000000000", label: "WhatsApp" },
    { icon: Phone, href: "tel:+2348000000000", label: "Phone" },
    { icon: Mail, href: "mailto:nailsbydehbie@gmail.com", label: "Email" },
    { icon: AiFillTikTok, href: "https://tiktok.com/@yourhandle", label: "TikTok" }, // working TikTok icon
  ];

  return (
    <footer className="bg-foreground text-primary-foreground">
      <div className="container mx-auto px-4 sm:px-6 py-10 sm:py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
          
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-2">
            <h3 className="font-serif text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">
              NailsBy<span className="text-primary">Dehbie</span>
            </h3>
            <p className="text-primary-foreground/70 max-w-md mb-4 sm:mb-6 leading-relaxed text-sm sm:text-base">
              Premium nail artistry and care for the modern woman. We create 
              beautiful, healthy nails that make you feel confident and uniquely beautiful.
            </p>
            <div className="flex items-start sm:items-center gap-2 text-primary-foreground/70 text-sm sm:text-base">
              <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-primary flex-shrink-0 mt-0.5 sm:mt-0" />
              <span>Marian by old ikang,  God's grace school, Calabar</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg sm:text-xl font-semibold mb-4 sm:mb-5">
              Quick Links
            </h4>
            <ul className="space-y-2 sm:space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-primary-foreground/70 hover:text-primary transition-colors duration-300 text-sm sm:text-base"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-serif text-lg sm:text-xl font-semibold mb-4 sm:mb-5">
              Follow Us
            </h4>
            <div className="flex gap-2 sm:gap-3">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-primary-foreground/10 hover:bg-primary flex items-center justify-center transition-colors duration-300"
                  aria-label={link.label}
                >
                  <link.icon className="w-5 h-5 sm:w-6 sm:h-6" />
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-primary-foreground/10 mt-8 sm:mt-10 md:mt-12 pt-6 sm:pt-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
            <p className="text-primary-foreground/50 text-xs sm:text-sm text-center sm:text-left">
              © {currentYear} NailsByDehbie. All rights reserved.
            </p>
            <p className="text-primary-foreground/50 text-xs sm:text-sm text-center sm:text-right">
              Designed with ♥ for beauty lovers
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
