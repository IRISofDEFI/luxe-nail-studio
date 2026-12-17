import { useEffect, useMemo, useState, type FormEvent } from "react";
import { FaWhatsapp } from "react-icons/fa6";
import { duration, naira, whatsapp, type Content } from "@/lib/content";
import { SlotTaken, store } from "@/lib/store";
import { dayHours, formatDay, formatTime, longDay, nextDays, openTimes, type Range } from "@/lib/time";

const choice = (active: boolean) =>
  `rounded-2xl border-2 font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-35 ${
    active ? "border-wine bg-wine text-white" : "border-wine/20 bg-white enabled:hover:border-wine"
  }`;

const legend = "mb-3 text-lg font-bold";

type Props = { content: Content; serviceId: string; onService: (id: string) => void };

export const Booking = ({ content, serviceId, onService }: Props) => {
  const days = useMemo(() => nextDays(21), []);
  const [day, setDay] = useState("");
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [taken, setTaken] = useState<Range[] | null>(null);
  const [refresh, setRefresh] = useState(0);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState<{ summary: string; message: string } | null>(null);

  const service = content.services.find((s) => s.id === serviceId);

  useEffect(() => {
    if (!day) return;
    let current = true;
    setTaken(null);
    store.taken(day).then(
      (ranges) => current && setTaken(ranges),
      () => current && setError("We couldn't load the times. Check your connection, or message us on WhatsApp."),
    );
    return () => {
      current = false;
    };
  }, [day, refresh]);

  const times = service && day && taken ? openTimes(content.hours, day, service.minutes, taken) : [];
  // A longer service can rule out the time that was picked.
  const chosen = times.includes(time) ? time : "";

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!service || !day || !chosen) return setError("Choose a service, a day and a time first.");
    if (name.trim().length < 2) return setError("Add your name.");
    if (phone.replace(/\D/g, "").length < 10) return setError("Check your phone number. It should look like 0801 234 5678.");
    setError("");
    setSending(true);
    const when = `${longDay(day)} at ${formatTime(chosen)}`;
    try {
      await store.book({ name: name.trim(), phone, serviceId: service.id, day, time: chosen });
      setDone({
        summary: `${service.name}, ${when}.`,
        message: [
          "Hi Dehbie! I'd like to book an appointment.",
          `Name: ${name.trim()}`,
          `Phone: ${phone}`,
          `Service: ${service.name} (${naira(service.price)})`,
          `When: ${when}`,
        ].join("\n"),
      });
    } catch (err) {
      if (err instanceof SlotTaken) {
        setTime("");
        setRefresh((n) => n + 1);
        setError("Someone just took that time. Pick another one.");
      } else setError((err as Error).message);
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="book" className="bg-pink px-4 py-16 sm:px-8 sm:py-24">
      <h2 className="heading">Book your set</h2>

      {done ? (
        <div role="status" className="mt-10 max-w-2xl rounded-[2rem] bg-white p-6 sm:p-10">
          <p className="text-3xl font-extrabold leading-tight">One more step</p>
          <p className="mt-4 text-lg">
            {done.summary} Send the details on WhatsApp and Dehbie will confirm.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={whatsapp(content.phone, done.message)} target="_blank" rel="noreferrer" className="btn">
              <FaWhatsapp className="size-5" aria-hidden />
              Send on WhatsApp
            </a>
            <button
              type="button"
              className="btn-quiet min-h-12"
              onClick={() => {
                setDone(null);
                setTime("");
                setRefresh((n) => n + 1);
              }}
            >
              Book another
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={submit} noValidate className="mt-10 space-y-9 rounded-[2rem] bg-white p-5 sm:p-10">
          <fieldset>
            <legend className={legend}>Service</legend>
            <div className="grid gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
              {content.services.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  aria-pressed={s.id === serviceId}
                  onClick={() => onService(s.id)}
                  className={`${choice(s.id === serviceId)} flex min-h-16 items-center justify-between gap-4 px-5 py-3 text-left`}
                >
                  <span>
                    {s.name}
                    <span className="block text-sm font-normal">{duration(s.minutes)}</span>
                  </span>
                  <span className="tabular-nums">{naira(s.price)}</span>
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="min-w-0">
            <legend className={legend}>Day</legend>
            <div className="-mx-5 flex gap-2.5 overflow-x-auto [scrollbar-color:#5e0d2f55_transparent] [scrollbar-width:thin] px-5 pb-3 pt-1 sm:-mx-10 sm:px-10">
              {days.map((d) => (
                <button
                  key={d}
                  type="button"
                  aria-pressed={d === day}
                  aria-label={longDay(d)}
                  disabled={!dayHours(content.hours, d).on}
                  onClick={() => setDay(d)}
                  className={`${choice(d === day)} flex w-[4.5rem] shrink-0 flex-col items-center py-3`}
                >
                  <span className="text-sm font-normal">{formatDay(d, { weekday: "short" })}</span>
                  <span className="text-2xl font-bold leading-tight">{formatDay(d, { day: "numeric" })}</span>
                  <span className="text-sm font-normal">{formatDay(d, { month: "short" })}</span>
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className={legend}>Time</legend>
            {!service || !day ? (
              <p>Pick a service and a day to see open times.</p>
            ) : !taken ? (
              <p>{error ? "Times aren't available right now." : "Checking times…"}</p>
            ) : times.length ? (
              <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-5 lg:grid-cols-8">
                {times.map((t) => (
                  <button
                    key={t}
                    type="button"
                    aria-pressed={t === chosen}
                    onClick={() => setTime(t)}
                    className={`${choice(t === chosen)} min-h-12`}
                  >
                    {formatTime(t)}
                  </button>
                ))}
              </div>
            ) : (
              <p>No times left that day. Try another one.</p>
            )}
          </fieldset>

          <div className="grid gap-5 sm:grid-cols-2">
            <label className="text-lg font-bold">
              Your name
              <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" maxLength={80} className="field" />
            </label>
            <label className="text-lg font-bold">
              Phone or WhatsApp number
              <input value={phone} onChange={(e) => setPhone(e.target.value)} type="tel" autoComplete="tel" maxLength={20} className="field" />
            </label>
          </div>

          {error && (
            <p role="alert" className="font-semibold text-lacquer">
              {error}
            </p>
          )}
          <button type="submit" disabled={sending} className="btn w-full sm:w-auto sm:px-12">
            {sending ? "Booking…" : "Book this time"}
          </button>
        </form>
      )}
    </section>
  );
};
