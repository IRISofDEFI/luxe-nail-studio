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
    <section id="booking" className="section-padding gradient-soft">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <span className="text-primary font-medium uppercase tracking-widest text-sm">
            Book Now
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground mt-3 mb-4">
            Schedule Your Appointment
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Ready to get gorgeous nails? Fill out the form below or message us 
            directly on WhatsApp for quick booking.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="card-luxury bg-card">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="fullName" className="text-foreground">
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
                    className="rounded-xl border-border bg-background"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-foreground">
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
                    className="rounded-xl border-border bg-background"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="whatsapp" className="text-foreground">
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
                    className="rounded-xl border-border bg-background"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="service" className="text-foreground">
                    Service Type
                  </Label>
                  <Select
                    value={formData.service}
                    onValueChange={(value) =>
                      setFormData({ ...formData, service: value })
                    }
                  >
                    <SelectTrigger className="rounded-xl border-border bg-background">
                      <SelectValue placeholder="Select a service" />
                    </SelectTrigger>
                    <SelectContent>
                      {services.map((service) => (
                        <SelectItem key={service} value={service}>
                          {service}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="date" className="text-foreground">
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
                      className="rounded-xl border-border bg-background"
                    />
                    <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="time" className="text-foreground">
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
                      className="rounded-xl border-border bg-background"
                    />
                    <Clock className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button type="submit" variant="default" size="lg" className="flex-1">
                  Book Now
                </Button>
                <Button
                  type="button"
                  variant="whatsapp"
                  size="lg"
                  className="flex-1"
                  onClick={handleWhatsAppBook}
                >
                  <MessageCircle className="w-5 h-5" />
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
