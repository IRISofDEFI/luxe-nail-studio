import type { Day } from "./content";

/**
 * Appointments are kept as plain Calabar time ("2026-12-21T11:00"),
 * so they read the same wherever the visitor's phone thinks it is.
 */

export type Range = { start: string; end: string };

const toMinutes = (time: string) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3, 5));
const toTime = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

export const studioNow = () =>
  new Date().toLocaleString("sv-SE", { timeZone: "Africa/Lagos", dateStyle: "short", timeStyle: "short" }).replace(" ", "T");

const asDate = (day: string) => new Date(`${day}T00:00:00Z`);

export const nextDays = (count: number) => {
  const today = asDate(studioNow().slice(0, 10)).getTime();
  return Array.from({ length: count }, (_, i) => new Date(today + i * 864e5).toISOString().slice(0, 10));
};

export const formatDay = (day: string, options: Intl.DateTimeFormatOptions) =>
  asDate(day).toLocaleDateString("en-GB", { ...options, timeZone: "UTC" });

export const longDay = (day: string) => formatDay(day, { weekday: "long", day: "numeric", month: "long" });

export const formatTime = (time: string) => {
  const m = toMinutes(time);
  const h = Math.floor(m / 60);
  return `${h % 12 || 12}${m % 60 ? `:${String(m % 60).padStart(2, "0")}` : ""}${h < 12 ? "am" : "pm"}`;
};

export const addMinutes = (time: string, minutes: number) => toTime(toMinutes(time) + minutes);

export const dayHours = (hours: Day[], day: string) => hours[asDate(day).getUTCDay()];

/** Start times, on the hour from opening, that fit the service and clash with nothing. */
export function openTimes(hours: Day[], day: string, minutes: number, taken: Range[], now = studioNow()) {
  const h = dayHours(hours, day);
  if (!h.on) return [];
  const times: string[] = [];
  for (let t = toMinutes(h.open); t + minutes <= toMinutes(h.close); t += 60) {
    const start = toTime(t);
    const end = toTime(t + minutes);
    if (`${day}T${start}` <= now) continue;
    if (taken.some((r) => start < r.end && end > r.start)) continue;
    times.push(start);
  }
  return times;
}

export const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/** Monday first, for showing a week. */
export const weekOrder = [1, 2, 3, 4, 5, 6, 0];
