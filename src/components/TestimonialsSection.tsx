import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Oshita Margeret",
    text: "I absolutely love my nails! The attention to detail is amazing. Best nail tech in the city!",
    rating: 5,
  },
  {
    name: "Queen Iris",
    text: "Super gentle, super professional, and my gel nails lasted 4 weeks! Highly recommend.",
    rating: 5,
  },
  {
    name: "RoseMary Mattew",
    text: "Her nail art is beautiful. I always get compliments everywhere I go.",
    rating: 5,
  },
];

const TestimonialsSection = () => {
  return (
    <section className="py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 bg-blush">
      <div className="container mx-auto">
        <div className="text-center mb-10 sm:mb-12 md:mb-16">
          <span className="text-primary font-medium uppercase tracking-widest text-xs sm:text-sm">
            Testimonials
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-2 sm:mt-3 mb-3 sm:mb-4">
            Happy Clients
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base px-2">
            Don't just take our word for it — hear what our lovely clients have to say!
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.name}
              className="card-luxury bg-card relative p-5 sm:p-6"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <Quote className="absolute top-4 right-4 sm:top-6 sm:right-6 w-8 h-8 sm:w-10 sm:h-10 text-rose-light" />
              
              <div className="flex gap-0.5 sm:gap-1 mb-3 sm:mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 sm:w-5 sm:h-5 fill-accent text-accent"
                  />
                ))}
              </div>
              
              <p className="text-muted-foreground leading-relaxed mb-4 sm:mb-6 italic text-sm sm:text-base pr-8 sm:pr-10">
                "{testimonial.text}"
              </p>
              
              <div className="flex items-center gap-2 sm:gap-3 pt-3 sm:pt-4 border-t border-border">
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-rose-light flex items-center justify-center">
                  <span className="text-primary font-semibold text-sm sm:text-base">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <span className="font-medium text-foreground text-sm sm:text-base">
                  {testimonial.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
