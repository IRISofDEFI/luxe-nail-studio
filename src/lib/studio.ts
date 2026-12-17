/** The studio's details. Every section reads from here, so change them once. */
export const studio = {
  name: "NailsByDehbie",
  phone: "0902 547 8767",
  phoneIntl: "2349025478767",
  email: "blessgeo02@gmail.com",
  address: "Marian by Old Ikang, God's Grace School, Calabar",
  mapQuery: "Marian Road, Calabar, Nigeria",
  tiktok: "https://www.tiktok.com/@nailsbydehbie",
};

/** Opening hours by day, 0 = Sunday. null means by appointment only. */
const weekday = { open: 9, close: 19 };
const hours: Record<number, { open: number; close: number } | null> = {
  0: null,
  1: weekday,
  2: weekday,
  3: weekday,
  4: weekday,
  5: weekday,
  6: { open: 10, close: 18 },
};

/** "2026-12-21" read as a local date, so the weekday is never a day out. */
export const parseDay = (day: string) => new Date(`${day}T00:00:00`);

export const toDay = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

const label = (hour: number) => `${hour % 12 || 12}:00 ${hour < 12 ? "AM" : "PM"}`;

/** Hourly start times still ahead on a given day. */
export function timesFor(day: string, now = new Date()): string[] {
  if (!day) return [];
  const open = hours[parseDay(day).getDay()];
  if (!open || day < toDay(now)) return [];
  const first = day === toDay(now) ? Math.max(open.open, now.getHours() + 1) : open.open;
  const times: string[] = [];
  for (let h = first; h < open.close; h++) times.push(label(h));
  return times;
}

export const whatsapp = (message: string) =>
  `https://wa.me/${studio.phoneIntl}?text=${encodeURIComponent(message)}`;
