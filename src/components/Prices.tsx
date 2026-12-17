import { duration, naira, type Service } from "@/lib/content";

export const Prices = ({ services, onPick }: { services: Service[]; onPick: (id: string) => void }) => (
  <section id="prices" className="px-4 py-16 sm:px-8 sm:py-24">
    <h2 className="heading">Prices</h2>
    <ul className="mt-10 border-t-2 border-wine-deep">
      {services.map((s) => (
        <li key={s.id} className="border-b border-wine-deep/20">
          <a
            href="#book"
            onClick={() => onPick(s.id)}
            className="grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 py-6 transition-colors hover:text-lacquer sm:grid-cols-[2fr_2fr_7rem_auto] sm:gap-x-10"
          >
            <span className="text-2xl font-bold leading-tight sm:text-3xl">{s.name}</span>
            <span className="order-last col-span-2 sm:order-none sm:col-span-1">
              {s.text} <span className="whitespace-nowrap">About {duration(s.minutes)}.</span>
            </span>
            <span className="text-right text-2xl font-bold tabular-nums sm:text-3xl">{naira(s.price)}</span>
            <span className="hidden rounded-full border-2 border-current px-5 py-2 font-semibold sm:block">Book</span>
          </a>
        </li>
      ))}
    </ul>
  </section>
);
