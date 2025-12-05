import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How long does an acrylic set last?",
    answer:
      "3–4 weeks depending on lifestyle and maintenance. We recommend getting fills every 2-3 weeks to keep your nails looking fresh and to prevent lifting.",
  },
  {
    question: "Do you accept walk-ins?",
    answer:
      "Appointments are preferred to avoid waiting time. However, we do accommodate walk-ins when our schedule allows. For the best experience, we recommend booking in advance.",
  },
  {
    question: "What should I do before my appointment?",
    answer:
      "Please come with clean, polish-free nails unless booked for removal. Avoid applying any oils or lotions to your nails on the day of your appointment for better adhesion.",
  },
  {
    question: "Do you charge for nail fixes?",
    answer:
      "Fixes within 48 hours are free for gel and acrylic sets. After 48 hours, a small fee may apply depending on the extent of the repair needed.",
  },
  {
    question: "Do you offer custom nail designs?",
    answer:
      "Yes, you can bring inspiration photos or request a custom luxury set. We love creating unique designs tailored to your style and preferences. Custom designs may require additional time and pricing.",
  },
];

const FAQSection = () => {
  return (
    <section id="faq" className="section-padding bg-blush">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <span className="text-primary font-medium uppercase tracking-widest text-sm">
            FAQ
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground mt-3 mb-4">
            Common Questions
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Find answers to frequently asked questions about our services and policies.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card rounded-2xl shadow-soft px-6 border-none"
              >
                <AccordionTrigger className="text-left font-serif text-lg font-semibold text-foreground hover:text-primary hover:no-underline py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
