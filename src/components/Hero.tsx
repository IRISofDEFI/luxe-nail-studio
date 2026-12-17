import type { Content } from "@/lib/content";

// Five nails, longest in the middle, like a hand. Phones show the middle three.
const fingers = ["hidden sm:block h-[68%]", "h-[84%]", "h-full", "h-[90%]", "hidden sm:block h-[62%]"];

export const Hero = ({ content }: { content: Content }) => (
  <section
    id="top"
    className="flex min-h-[calc(100svh-4rem)] flex-col justify-between gap-8 overflow-hidden px-4 pt-8 text-center sm:px-8 sm:pt-10"
  >
    <div>
      <h1 className="mx-auto max-w-4xl text-[clamp(2.9rem,8vw,6.5rem)] font-extrabold leading-[0.92] tracking-tight">
        {content.headline}
      </h1>
      <p className="mx-auto mt-5 max-w-md text-balance text-lg sm:text-xl">{content.intro}</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <a href="#book" className="btn">
          Book an appointment
        </a>
        <a href="#prices" className="btn-quiet min-h-12 px-7">
          See prices
        </a>
      </div>
    </div>
    <div className="set mx-auto flex h-[46svh] min-h-72 w-full max-w-5xl items-end justify-center gap-3 sm:gap-5">
      {content.photos.slice(0, 5).map((p, i) => (
        <div
          key={p.id}
          style={{ animationDelay: `${Math.abs(i - 2) * 90}ms` }}
          className={`relative flex-1 overflow-hidden rounded-nail rounded-b-none bg-pink-soft ${fingers[i]}`}
        >
          <img src={p.url} alt={p.alt} style={{ objectPosition: p.focus }} className="absolute inset-0 size-full object-cover" />
          {/* The streak of light on fresh gloss. */}
          <span
            aria-hidden
            className="absolute left-[16%] top-[14%] h-[38%] w-[7%] -rotate-3 rounded-full bg-white/45 blur-[3px]"
          />
        </div>
      ))}
    </div>
  </section>
);
