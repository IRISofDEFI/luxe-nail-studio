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
    <section id="about" className="section-padding bg-blush">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-elevated">
              <img
                src={nailTechPortrait}
                alt="Professional nail technician"
                className="w-full h-[500px] lg:h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent" />
            </div>
            
            {/* Floating Card */}
            <div className="absolute -bottom-6 -right-6 md:right-6 bg-card rounded-2xl shadow-elevated p-6 max-w-[200px]">
              <div className="text-4xl font-serif font-bold text-primary mb-1">3+</div>
              <p className="text-muted-foreground text-sm">Years of Creating Beautiful Nails</p>
            </div>
          </div>

          {/* Content */}
          <div>
            <span className="text-primary font-medium uppercase tracking-widest text-sm">
              About Me
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground mt-3 mb-6">
              Meet Your Nail Artist
            </h2>
            
            <div className="space-y-4 text-muted-foreground leading-relaxed">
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
            <div className="grid grid-cols-2 gap-4 mt-8">
              {highlights.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-3 p-4 bg-card rounded-xl shadow-soft"
                >
                  <div className="w-10 h-10 rounded-full bg-rose-light flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-foreground font-medium text-sm">{item.label}</span>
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
