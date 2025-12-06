import { Sparkles, Droplets, Palette, Hand, Heart } from "lucide-react";

const services = [
  {
    icon: Sparkles,
    title: "Acrylic Nails",
    description: "Long-lasting, sculpted acrylic nail enhancements with customizable shapes, lengths, and finishes.",
    price: "From ₦15,000",
  },
  {
    icon: Droplets,
    title: "Gel Polish",
    description: "Shiny, durable gel polish that lasts up to 3 weeks without chipping. Over 200+ colors available.",
    price: "From ₦10,000",
  },
  {
    icon: Palette,
    title: "Nail Art & Design",
    description: "Hand-painted art, chrome, ombré, French tips, rhinestones, 3D designs, and fully custom creative sets.",
    price: "From ₦6,000",
  },
  {
    icon: Hand,
    title: "Manicure & Pedicure",
    description: "Clean, classic, spa-level grooming for healthy hands and feet with hydrating treatments.",
    price: "From ₦5,000",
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
    <section id="services" className="py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 bg-blush">
      <div className="container mx-auto">
        <div className="text-center mb-10 sm:mb-12 md:mb-16">
          <span className="text-primary font-medium uppercase tracking-widest text-xs sm:text-sm">
            Our Services
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-2 sm:mt-3 mb-3 sm:mb-4">
            Pamper Yourself
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base px-2">
            From classic elegance to bold creativity, we offer a full range of 
            nail services tailored to your unique style.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="card-luxury bg-card group cursor-pointer p-5 sm:p-6"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-rose-light flex items-center justify-center mb-4 sm:mb-5 group-hover:bg-primary transition-colors duration-300">
                <service.icon className="w-6 h-6 sm:w-7 sm:h-7 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
              </div>
              
              <h3 className="font-serif text-lg sm:text-xl font-semibold text-foreground mb-2 sm:mb-3">
                {service.title}
              </h3>
              
              <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed mb-3 sm:mb-4">
                {service.description}
              </p>
              
              <div className="flex items-center justify-between pt-3 sm:pt-4 border-t border-border">
                <span className="text-primary font-semibold text-sm sm:text-base">{service.price}</span>
                <a
                  href="#booking"
                  className="text-xs sm:text-sm text-muted-foreground hover:text-primary transition-colors duration-300"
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
