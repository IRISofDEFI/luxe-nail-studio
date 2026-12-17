import { useCallback, useEffect, useState } from "react";
import { FaWhatsapp } from "react-icons/fa6";
import { naira, whatsapp } from "@/lib/content";
import { store, type Booking, type Status } from "@/lib/store";
import { formatTime, longDay, studioNow } from "@/lib/time";

const labels: Record<Status, string> = { new: "Waiting for you", confirmed: "Confirmed", cancelled: "Cancelled" };
const badge: Record<Status, string> = { new: "bg-pink", confirmed: "bg-wine text-white", cancelled: "bg-wine/10" };

const messageTo = (b: Booking) => {
  const at = `${longDay(b.starts_at.slice(0, 10))} at ${formatTime(b.starts_at.slice(11, 16))}`;
  return `Hi ${b.name}, it's Dehbie. About your ${b.service} appointment on ${at}: `;
};

export const Bookings = () => {
  const [list, setList] = useState<Booking[] | null>(null);
  const [past, setPast] = useState(false);
  const [error, setError] = useState("");

  const load = useCallback(() => store.bookings().then(setList, (e: Error) => setError(e.message)), []);
  useEffect(() => void load(), [load]);

  const set = async (id: string, status: Status) => {
    setError("");
    try {
      await store.setStatus(id, status);
      await load();
    } catch (e) {
      setError((e as Error).message);
    }
  };

  const now = studioNow();
  const shown = (list ?? []).filter((b) => b.ends_at.slice(0, 16) < now === past);
  if (past) shown.reverse();
  const days = [...new Set(shown.map((b) => b.starts_at.slice(0, 10)))];

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-bold">{past ? "Past bookings" : "Coming up"}</h2>
        <button type="button" className="btn-quiet" onClick={() => setPast(!past)}>
          {past ? "Show coming up" : "Show past"}
        </button>
      </div>
      {error && (
        <p role="alert" className="mt-4 font-semibold text-lacquer">
          {error}
        </p>
      )}
      {!list && !error && <p className="mt-6">Loading…</p>}
      {list && !shown.length && (
        <p className="mt-6 text-lg">{past ? "No past bookings yet." : "No bookings yet. New ones will show up here."}</p>
      )}

      {days.map((day) => (
        <section key={day} className="mt-8">
          <h3 className="text-lg font-bold">{longDay(day)}</h3>
          <ul className="mt-3 space-y-3">
            {shown
              .filter((b) => b.starts_at.startsWith(day))
              .map((b) => (
                <li key={b.id} className="flex flex-wrap items-center gap-x-6 gap-y-4 rounded-3xl bg-white p-5">
                  <p className="w-20 text-2xl font-extrabold">{formatTime(b.starts_at.slice(11, 16))}</p>
                  <div className="min-w-48 flex-1">
                    <p className="text-lg font-bold">{b.name}</p>
                    <p>
                      {b.service}, {naira(b.price)}
                    </p>
                    <p>{b.phone}</p>
                  </div>
                  <span className={`rounded-full px-4 py-1.5 font-semibold ${badge[b.status]}`}>{labels[b.status]}</span>
                  <div className="flex flex-wrap gap-2">
                    <a className="btn-quiet" target="_blank" rel="noreferrer" href={whatsapp(b.phone, messageTo(b))}>
                      <FaWhatsapp className="size-5" aria-hidden />
                      Message
                    </a>
                    {b.status === "new" && (
                      <button type="button" className="btn min-h-11 px-5" onClick={() => set(b.id, "confirmed")}>
                        Confirm
                      </button>
                    )}
                    {b.status !== "cancelled" && (
                      <button type="button" className="btn-quiet" onClick={() => set(b.id, "cancelled")}>
                        Cancel
                      </button>
                    )}
                  </div>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </>
  );
};
