import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar, Clock, MessageCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const services = [
  "Acrylic Nails",
  "Gel Polish",
  "Nail Art & Design",
  "Manicure & Pedicure",
  "Press-on Nails",
];

const BookingSection = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    whatsapp: "",
    service: "",
    date: "",
    time: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Booking Request Sent!",
      description: "We'll confirm your appointment shortly via WhatsApp.",
    });
    setFormData({
      fullName: "",
      phone: "",
      whatsapp: "",
      service: "",
      date: "",
      time: "",
    });
  };

  const handleWhatsAppBook = () => {
    const message = encodeURIComponent(
      "Hi! I'd like to book a nail appointment. Please let me know your available slots."
    );
    window.open(`https://wa.me/2348000000000?text=${message}`, "_blank");
  };

  return (
    <section id="booking" className="py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 gradient-soft">
      <div className="container mx-auto">
        <div className="text-center mb-10 sm:mb-12 md:mb-16">
          <span className="text-primary font-medium uppercase tracking-widest text-xs sm:text-sm">
            Book Now
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-2 sm:mt-3 mb-3 sm:mb-4">
            Schedule Your Appointment
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base px-2">
            Ready to get gorgeous nails? Fill out the form below or message us 
            directly on WhatsApp for quick booking.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="card-luxury bg-card p-4 sm:p-6 md:p-8">
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div className="space-y-1.5 sm:space-y-2">
                  <Label htmlFor="fullName" className="text-foreground text-sm">
                    Full Name
                  </Label>
                  <Input
                    id="fullName"
                    placeholder="Your full name"
                    value={formData.fullName}
                    onChange={(e) =>
                      setFormData({ ...formData, fullName: e.target.value })
                    }
                    required
                    className="rounded-lg sm:rounded-xl border-border bg-background h-10 sm:h-11 text-sm sm:text-base"
                  />
                </div>

                <div className="space-y-1.5 sm:space-y-2">
                  <Label htmlFor="phone" className="text-foreground text-sm">
                    Phone Number
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="080xxxxxxxx"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    required
                    className="rounded-lg sm:rounded-xl border-border bg-background h-10 sm:h-11 text-sm sm:text-base"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div className="space-y-1.5 sm:space-y-2">
                  <Label htmlFor="whatsapp" className="text-foreground text-sm">
                    WhatsApp Number
                  </Label>
                  <Input
                    id="whatsapp"
                    type="tel"
                    placeholder="080xxxxxxxx"
                    value={formData.whatsapp}
                    onChange={(e) =>
                      setFormData({ ...formData, whatsapp: e.target.value })
                    }
                    required
                    className="rounded-lg sm:rounded-xl border-border bg-background h-10 sm:h-11 text-sm sm:text-base"
                  />
                </div>

                <div className="space-y-1.5 sm:space-y-2">
                  <Label htmlFor="service" className="text-foreground text-sm">
                    Service Type
                  </Label>
                  <Select
                    value={formData.service}
                    onValueChange={(value) =>
                      setFormData({ ...formData, service: value })
                    }
                  >
                    <SelectTrigger className="rounded-lg sm:rounded-xl border-border bg-background h-10 sm:h-11 text-sm sm:text-base">
                      <SelectValue placeholder="Select a service" />
                    </SelectTrigger>
                    <SelectContent>
                      {services.map((service) => (
                        <SelectItem key={service} value={service} className="text-sm sm:text-base">
                          {service}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div className="space-y-1.5 sm:space-y-2">
                  <Label htmlFor="date" className="text-foreground text-sm">
                    Preferred Date
                  </Label>
                  <div className="relative">
                    <Input
                      id="date"
                      type="date"
                      value={formData.date}
                      onChange={(e) =>
                        setFormData({ ...formData, date: e.target.value })
                      }
                      required
                      className="rounded-lg sm:rounded-xl border-border bg-background h-10 sm:h-11 text-sm sm:text-base"
                    />
                    <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground pointer-events-none" />
                  </div>
                </div>

                <div className="space-y-1.5 sm:space-y-2">
                  <Label htmlFor="time" className="text-foreground text-sm">
                    Preferred Time
                  </Label>
                  <div className="relative">
                    <Input
                      id="time"
                      type="time"
                      value={formData.time}
                      onChange={(e) =>
                        setFormData({ ...formData, time: e.target.value })
                      }
                      required
                      className="rounded-lg sm:rounded-xl border-border bg-background h-10 sm:h-11 text-sm sm:text-base"
                    />
                    <Clock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground pointer-events-none" />
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:gap-4 pt-2 sm:pt-4">
                <Button type="submit" variant="default" size="lg" className="w-full h-11 sm:h-12 text-sm sm:text-base">
                  Book Now
                </Button>
                <Button
                  type="button"
                  variant="whatsapp"
                  size="lg"
                  className="w-full h-11 sm:h-12 text-sm sm:text-base"
                  onClick={handleWhatsAppBook}
                >
                  <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
                  Book on WhatsApp
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingSection;
