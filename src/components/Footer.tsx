import { Link } from "react-router-dom";
import { whatsapp, type Content, type Day } from "@/lib/content";
import { dayNames, formatTime, weekOrder } from "@/lib/time";

const label = (d: Day) => (d.on ? `${formatTime(d.open)} to ${formatTime(d.close)}` : "Closed");

const Hours = ({ hours }: { hours: Day[] }) => {
  const same = hours.every((d) => label(d) === label(hours[0]));
  if (same) return <p>{hours[0].on ? `Open every day, ${label(hours[0])}` : "Closed for now"}</p>;
  return (
    <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1">
      {weekOrder.map((i) => (
        <div key={i} className="contents">
          <dt>{dayNames[i]}</dt>
          <dd>{label(hours[i])}</dd>
        </div>
      ))}
    </dl>
  );
};

const link =
  "flex min-h-11 w-fit items-center font-semibold underline decoration-pink decoration-2 underline-offset-4 hover:text-pink";

export const Footer = ({ content }: { content: Content }) => {
  const tiktok = content.tiktok.replace(/^@/, "");
  return (
    <footer className="bg-wine-deep px-4 py-14 text-lg text-white sm:px-8">
      <div className="grid gap-10 md:grid-cols-3">
        <div className="space-y-3">
          <p className="text-3xl font-extrabold tracking-tight">NailsByDehbie</p>
          <Hours hours={content.hours} />
        </div>
        <div>
          <a className={link} href={whatsapp(content.phone, "Hi Dehbie! I have a question.")} target="_blank" rel="noreferrer">
            WhatsApp {content.phone}
          </a>
          <a className={link} href={`tel:${content.phone.replace(/[^\d+]/g, "")}`}>
            Call the studio
          </a>
          {content.email && (
            <a className={link} href={`mailto:${content.email}`}>
              {content.email}
            </a>
          )}
        </div>
        <div>
          {content.address && (
            <a
              className={link}
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(content.address)}`}
              target="_blank"
              rel="noreferrer"
            >
              {content.address}
            </a>
          )}
          {tiktok && (
            <a className={link} href={`https://www.tiktok.com/@${tiktok}`} target="_blank" rel="noreferrer">
              TikTok @{tiktok}
            </a>
          )}
        </div>
      </div>
      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 text-base text-pink-soft">
        <p>© {new Date().getFullYear()} NailsByDehbie</p>
        <Link to="/admin" className="flex min-h-11 items-center hover:underline">
          Studio login
        </Link>
      </div>
    </footer>
  );
};
