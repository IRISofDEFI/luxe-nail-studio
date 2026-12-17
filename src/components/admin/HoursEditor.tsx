import type { Day } from "@/lib/content";
import { dayNames, weekOrder } from "@/lib/time";
import type { EditorProps } from "./shared";

export const HoursEditor = ({ content: { hours }, change }: EditorProps) => {
  const edit = (i: number, part: Partial<Day>) => change({ hours: hours.map((h, n) => (n === i ? { ...h, ...part } : h)) });

  const clock = (i: number, key: "open" | "close", label: string) => (
    <input
      type="time"
      aria-label={`${dayNames[i]} ${label}`}
      value={hours[i][key]}
      onChange={(e) => e.target.value && edit(i, { [key]: e.target.value })}
      className="field mt-0 min-w-0 flex-1 px-3 sm:w-36"
    />
  );

  return (
    <>
      <h2 className="text-2xl font-bold">When you&rsquo;re open</h2>
      <p className="mt-1">Clients can only book inside these hours. Untick a day to close it.</p>
      <ul className="mt-6 divide-y-2 divide-pink-pale overflow-hidden rounded-3xl bg-white">
        {weekOrder.map((i) => (
          <li key={i} className="flex flex-wrap items-center gap-x-6 gap-y-2 p-4 sm:px-6">
            <label className="flex min-h-11 w-40 cursor-pointer items-center gap-3 text-lg font-bold">
              <input type="checkbox" checked={hours[i].on} onChange={(e) => edit(i, { on: e.target.checked })} className="size-6 accent-wine" />
              {dayNames[i]}
            </label>
            {hours[i].on ? (
              <div className="flex w-full items-center gap-3 sm:w-auto">
                {clock(i, "open", "opens")}
                to
                {clock(i, "close", "closes")}
              </div>
            ) : (
              <p>Closed</p>
            )}
          </li>
        ))}
      </ul>
    </>
  );
};
