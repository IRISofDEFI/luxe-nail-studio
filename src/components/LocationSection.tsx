import { MapPin, Clock, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";

const LocationSection = () => {
  const handleGetDirections = () => {
    window.open(
      "https://www.google.com/maps/search/?api=1&query=Lagos+Nigeria",
      "_blank"
    );
  };

  return (
    <section id="location" className="section-padding bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <span className="text-primary font-medium uppercase tracking-widest text-sm">
            Visit Us
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground mt-3 mb-4">
            Find Our Studio
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We're conveniently located and ready to welcome you for your next 
            nail transformation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Map */}
          <div className="rounded-2xl overflow-hidden shadow-card h-[400px] lg:h-full">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d253682.45932537065!2d3.1438721716099853!3d6.548376808498884!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b8b2ae68280c1%3A0xdc9e87a367c3d9cb!2sLagos%2C%20Nigeria!5e0!3m2!1sen!2sus!4v1699999999999!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "400px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Studio Location"
            />
          </div>

          {/* Info Cards */}
          <div className="space-y-6">
            <div className="card-luxury bg-card">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-rose-light flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                    Studio Address
                  </h3>
                  <p className="text-muted-foreground">
                    123 Beauty Lane, Lekki Phase 1<br />
                    Lagos, Nigeria
                  </p>
                </div>
              </div>
            </div>

            <div className="card-luxury bg-card">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-rose-light flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                    Opening Hours
                  </h3>
                  <div className="text-muted-foreground space-y-1">
                    <p>Monday - Friday: 9:00 AM - 7:00 PM</p>
                    <p>Saturday: 10:00 AM - 6:00 PM</p>
                    <p>Sunday: By Appointment Only</p>
                  </div>
                </div>
              </div>
            </div>

            <Button
              variant="default"
              size="lg"
              className="w-full"
              onClick={handleGetDirections}
            >
              <Navigation className="w-5 h-5" />
              Get Directions
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;
