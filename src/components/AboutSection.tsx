import { Award, Heart, Sparkles, Clock } from "lucide-react";
import nailTechPortrait from "@/assets/nail-tech-portrait.jpg";

const highlights = [
  { icon: Clock, label: "3+ Years Experience" },
  { icon: Sparkles, label: "500+ Happy Clients" },
  { icon: Award, label: "Certified Nail Tech" },
  { icon: Heart, label: "Passion for Beauty" },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 bg-blush">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 xl:gap-16 items-center">
          {/* Image */}
          <div className="relative order-2 lg:order-1">
            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-elevated">
              <img
                src={nailTechPortrait}
                alt="Professional nail technician"
                className="w-full h-[350px] sm:h-[400px] md:h-[500px] lg:h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent" />
            </div>
            
            {/* Floating Card */}
            <div className="absolute -bottom-4 right-2 sm:-bottom-6 sm:right-4 md:right-6 bg-card rounded-xl sm:rounded-2xl shadow-elevated p-4 sm:p-6 max-w-[150px] sm:max-w-[200px]">
              <div className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-primary mb-1">3+</div>
              <p className="text-muted-foreground text-xs sm:text-sm">Years of Creating Beautiful Nails</p>
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <span className="text-primary font-medium uppercase tracking-widest text-xs sm:text-sm">
              About Me
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-2 sm:mt-3 mb-4 sm:mb-6">
              Meet Your Nail Artist
            </h2>
            
            <div className="space-y-3 sm:space-y-4 text-muted-foreground leading-relaxed text-sm sm:text-base">
              <p>
                She is a passionate and highly skilled nail technician dedicated to 
                creating stylish, healthy, and beautiful nail designs. With an eye for 
                detail and over 3+ years of hands-on experience, she specializes in 
                acrylics, gel polish, ombré blends, and luxury custom sets.
              </p>
              <p>
                Her goal is to help every client feel confident, pampered, and uniquely 
                beautiful. Whether you want a classic French tip or an elaborate 3D design, 
                she brings creativity and precision to every set.
              </p>
            </div>

            {/* Highlights */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4 mt-6 sm:mt-8">
              {highlights.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-2 sm:gap-3 p-3 sm:p-4 bg-card rounded-lg sm:rounded-xl shadow-soft"
                >
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-rose-light flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                  </div>
                  <span className="text-foreground font-medium text-xs sm:text-sm">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
