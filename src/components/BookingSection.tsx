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
import { MessageCircle } from "lucide-react";
import { parseDay, timesFor, toDay, whatsapp } from "@/lib/studio";

const services = [
  "Acrylic Nails",
  "Gel Polish",
  "Nail Art & Design",
  "Manicure & Pedicure",
  "Press-on Nails",
];

const BookingSection = () => {
  const [status, setStatus] = useState<{ error: boolean; text: string } | null>(null);
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    service: "",
    date: "",
    time: "",
  });

  const times = timesFor(formData.date);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.service || !formData.time) {
      setStatus({ error: true, text: "Choose a service and a time, then try again." });
      return;
    }
    const day = parseDay(formData.date).toLocaleDateString("en-GB", {
      weekday: "long",
      day: "numeric",
      month: "long",
    });
    const message = [
      "Hi! I'd like to book an appointment.",
      `Name: ${formData.fullName}`,
      `Phone: ${formData.phone}`,
      `Service: ${formData.service}`,
      `When: ${day}, ${formData.time}`,
    ].join("\n");
    window.open(whatsapp(message), "_blank", "noopener");
    setStatus({
      error: false,
      text: "Press send in WhatsApp to finish. Your appointment is booked once we reply to confirm it.",
    });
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
            Pick a service and time. We confirm every booking on WhatsApp.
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
                    className="rounded-lg sm:rounded-xl border-border bg-background h-10 sm:h-11 text-base"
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
                    className="rounded-lg sm:rounded-xl border-border bg-background h-10 sm:h-11 text-base"
                  />
                </div>
              </div>

              <div>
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
                    <SelectTrigger id="service" className="rounded-lg sm:rounded-xl border-border bg-background h-10 sm:h-11 text-sm sm:text-base">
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
                  <Input
                    id="date"
                    type="date"
                    min={toDay(new Date())}
                    value={formData.date}
                    onChange={(e) =>
                      setFormData({ ...formData, date: e.target.value, time: "" })
                    }
                    required
                    className="rounded-lg sm:rounded-xl border-border bg-background h-10 sm:h-11 text-base"
                  />
                </div>

                <div className="space-y-1.5 sm:space-y-2">
                  <Label htmlFor="time" className="text-foreground text-sm">
                    Preferred Time
                  </Label>
                  <Select
                    value={formData.time}
                    onValueChange={(value) => setFormData({ ...formData, time: value })}
                    disabled={times.length === 0}
                  >
                    <SelectTrigger id="time" className="rounded-lg sm:rounded-xl border-border bg-background h-10 sm:h-11 text-base">
                      <SelectValue placeholder={formData.date ? "Select a time" : "Pick a date first"} />
                    </SelectTrigger>
                    <SelectContent>
                      {times.map((time) => (
                        <SelectItem key={time} value={time} className="text-base">
                          {time}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {formData.date && times.length === 0 && (
                    <p className="text-sm text-muted-foreground">
                      No open times that day. Pick another, or{" "}
                      <a
                        className="underline"
                        href={whatsapp("Hi! Could I get an appointment outside your usual hours?")}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        ask on WhatsApp
                      </a>
                      .
                    </p>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:gap-4 pt-2 sm:pt-4">
                <Button type="submit" variant="whatsapp" size="lg" className="w-full h-12 text-base">
                  <MessageCircle className="w-5 h-5" />
                  Book on WhatsApp
                </Button>
                {status && (
                  <p
                    role={status.error ? "alert" : "status"}
                    className={`text-center text-sm sm:text-base ${status.error ? "text-destructive" : "text-foreground"}`}
                  >
                    {status.text}
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingSection;
