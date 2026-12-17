import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-[80vh] sm:min-h-[85vh] md:min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/85 via-background/80 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 text-center py-8 sm:py-12">
        <div className="max-w-3xl mx-auto animate-fade-up">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-serif font-bold text-foreground mb-4 sm:mb-6 leading-tight">
            Luxury Nail Art
            <span className="block text-primary mt-1 sm:mt-2">Designed for You</span>
          </h1>
          
          <p className="text-base sm:text-lg md:text-xl text-foreground mb-6 sm:mb-8 max-w-xl mx-auto px-2">
            Acrylics, gel and hand-painted nail art in Calabar.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center px-4 sm:px-0">
            <Button variant="hero" size="lg" className="w-full sm:w-auto text-sm sm:text-base" asChild>
              <a href="#booking">Book Appointment</a>
            </Button>
            <Button variant="outline" size="lg" className="w-full sm:w-auto text-sm sm:text-base" asChild>
              <a href="#services">View Services</a>
            </Button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default HeroSection;
