import { Sparkles, Droplets, Palette, Hand, Heart } from "lucide-react";

const services = [
  {
    icon: Sparkles,
    title: "Acrylic Nails",
    description: "Long-lasting, sculpted acrylic nail enhancements with customizable shapes, lengths, and finishes.",
    price: "From ₦8,000",
  },
  {
    icon: Droplets,
    title: "Gel Polish",
    description: "Shiny, durable gel polish that lasts up to 3 weeks without chipping. Over 200+ colors available.",
    price: "From ₦5,000",
  },
  {
    icon: Palette,
    title: "Nail Art & Design",
    description: "Hand-painted art, chrome, ombré, French tips, rhinestones, 3D designs, and fully custom creative sets.",
    price: "From ₦3,000",
  },
  {
    icon: Hand,
    title: "Manicure & Pedicure",
    description: "Clean, classic, spa-level grooming for healthy hands and feet with hydrating treatments.",
    price: "From ₦4,000",
  },
  {
    icon: Heart,
    title: "Press-on Nails",
    description: "Custom-designed press-ons that fit your style perfectly — reusable, durable, and stunning.",
    price: "From ₦6,000",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="section-padding bg-blush">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <span className="text-primary font-medium uppercase tracking-widest text-sm">
            Our Services
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground mt-3 mb-4">
            Pamper Yourself
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            From classic elegance to bold creativity, we offer a full range of 
            nail services tailored to your unique style.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="card-luxury bg-card group cursor-pointer"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-14 h-14 rounded-2xl bg-rose-light flex items-center justify-center mb-5 group-hover:bg-primary transition-colors duration-300">
                <service.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
              </div>
              
              <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
                {service.title}
              </h3>
              
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                {service.description}
              </p>
              
              <div className="flex items-center justify-between pt-4 border-t border-border">
                <span className="text-primary font-semibold">{service.price}</span>
                <a
                  href="#booking"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors duration-300"
                >
                  Book Now →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
