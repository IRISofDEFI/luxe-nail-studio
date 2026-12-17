/** Everything the owner can change from the dashboard. */
export type Service = { id: string; name: string; text: string; price: number; minutes: number };
export type Photo = { id: string; url: string; alt: string; focus?: string };
export type Review = { id: string; name: string; text: string };
export type Faq = { id: string; question: string; answer: string };
export type Day = { on: boolean; open: string; close: string };

export type Content = {
  headline: string;
  intro: string;
  /** Shown in a strip at the top. Empty hides it. */
  notice: string;
  about: string;
  portrait: string;
  phone: string;
  email: string;
  address: string;
  tiktok: string;
  services: Service[];
  /** The first five make up the hero set. */
  photos: Photo[];
  /** Sunday first. */
  hours: Day[];
  reviews: Review[];
  faqs: Faq[];
};

const photo = (n: number, alt: string, focus?: string): Photo => ({ id: `p${n}`, url: `/photos/${n}.jpg`, alt, focus });

/** What the site shows until the owner saves something of her own. */
export const defaults: Content = {
  headline: "Your next set starts here",
  intro: "Acrylics, gel and hand-painted nail art in Calabar.",
  notice: "",
  about:
    "Bring a photo, a colour or just a mood, and Dehbie will turn it into nails you keep looking at.",
  portrait: "/photos/dehbie.jpg",
  phone: "09025478767",
  email: "nailsbydb@gmail.com",
  address: "Marian by Old Ikang, God's Grace School, Calabar",
  tiktok: "nailsbydehbie",
  services: [
    { id: "gel", name: "Gel polish", text: "Glossy colour on your natural nails.", price: 15000, minutes: 60 },
    { id: "press-on", name: "Press-on set", text: "Made to your size, ready to reuse.", price: 15000, minutes: 60 },
    { id: "mani-pedi", name: "Manicure and pedicure", text: "Shape, care and polish for hands and feet.", price: 20000, minutes: 90 },
    { id: "acrylic", name: "Acrylic full set", text: "Your choice of length and shape.", price: 25000, minutes: 120 },
    { id: "art", name: "Custom art set", text: "3D flowers, chrome, stones, hand-painted detail.", price: 40000, minutes: 180 },
  ],
  photos: [
    photo(5, "Wine nails with raised water-drop detail", "45% 45%"),
    photo(3, "Silver chrome ombré stiletto nails", "45% 50%"),
    photo(1, "Wine and nude almond nails with a flower and gold lines", "32% 45%"),
    photo(4, "Glossy red stiletto nails with a gold star accent", "72% 50%"),
    photo(9, "Pink stiletto nails outlined in black", "55% 100%"),
    photo(2, "French square nails with a pink butterfly"),
    photo(7, "Wine, pink and white mixed art set"),
    photo(6, "Silver glitter French tips with gold lines"),
    photo(8, "Pink stiletto nails with gold chrome edges"),
  ],
  hours: Array.from({ length: 7 }, () => ({ on: true, open: "09:00", close: "19:00" })),
  reviews: [],
  faqs: [
    { id: "last", question: "How long does an acrylic set last?", answer: "About three to four weeks, depending on how you use your hands. A refill every two to three weeks keeps it fresh." },
    { id: "prepare", question: "What should I do before I come?", answer: "Come with clean nails, and skip oil or lotion that day so the product holds." },
    { id: "design", question: "Can I bring my own design?", answer: "Yes. Send a photo on WhatsApp when you book." },
    { id: "cancel", question: "What if I need to cancel?", answer: "Message on WhatsApp as early as you can. If you paid ahead, you can ask for a refund." },
  ],
};

export const naira = (n: number) => `₦${n.toLocaleString("en-NG")}`;

export const duration = (minutes: number) => {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return [h && `${h} hr`, m && `${m} min`].filter(Boolean).join(" ");
};

/** Nigerian numbers such as 0902... become 234902..., which WhatsApp needs. */
export const intlPhone = (phone: string) => phone.replace(/\D/g, "").replace(/^0/, "234");

export const whatsapp = (phone: string, message: string) =>
  `https://wa.me/${intlPhone(phone)}?text=${encodeURIComponent(message)}`;

export const newId = () => crypto.randomUUID();
