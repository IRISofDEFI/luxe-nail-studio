import type { Content, Faq, Review } from "@/lib/content";

export const About = ({ content }: { content: Content }) => (
  <section id="about" className="grid items-center gap-10 px-4 py-16 sm:px-8 sm:py-24 md:grid-cols-[2fr_3fr] md:gap-16">
    <img
      src={content.portrait}
      alt="Dehbie, the nail artist"
      loading="lazy"
      className="mx-auto aspect-[3/4] w-full max-w-sm rounded-nail bg-pink-soft object-cover"
    />
    <div>
      <h2 className="heading">Meet Dehbie</h2>
      <p className="mt-6 max-w-xl whitespace-pre-line text-xl leading-relaxed">{content.about}</p>
    </div>
  </section>
);

export const Reviews = ({ reviews }: { reviews: Review[] }) =>
  reviews.length > 0 && (
    <section id="reviews" className="bg-pink-soft px-4 py-16 sm:px-8 sm:py-24">
      <h2 className="heading">What clients say</h2>
      <ul className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {reviews.map((r) => (
          <li key={r.id}>
            <blockquote className="text-xl leading-relaxed">{r.text}</blockquote>
            <p className="mt-3 font-bold">{r.name}</p>
          </li>
        ))}
      </ul>
    </section>
  );

export const Questions = ({ faqs }: { faqs: Faq[] }) =>
  faqs.length > 0 && (
    <section id="questions" className="grid gap-10 px-4 py-16 sm:px-8 sm:py-24 lg:grid-cols-[2fr_3fr]">
      <h2 className="heading">Good to know</h2>
      <div className="border-t-2 border-wine-deep">
        {faqs.map((f) => (
          <details key={f.id} className="group border-b border-wine-deep/20">
            <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 text-xl font-bold [&::-webkit-details-marker]:hidden">
              {f.question}
              <span aria-hidden className="text-3xl font-normal transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="max-w-prose pb-6 text-lg leading-relaxed">{f.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
