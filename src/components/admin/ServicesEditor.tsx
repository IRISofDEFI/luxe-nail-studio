import { duration, newId, type Service } from "@/lib/content";
import { patched, without, type EditorProps } from "./shared";

const lengths = [30, 45, 60, 90, 120, 150, 180, 240];

export const ServicesEditor = ({ content: { services }, change }: EditorProps) => {
  const edit = (id: string, part: Partial<Service>) => change({ services: patched(services, id, part) });
  return (
    <>
      <h2 className="text-2xl font-bold">Services and prices</h2>
      <ul className="mt-6 space-y-4">
        {services.map((s) => (
          <li key={s.id} className="grid gap-4 rounded-3xl bg-white p-5 sm:grid-cols-[2fr_1fr_1fr]">
            <label className="font-bold">
              Name
              <input value={s.name} onChange={(e) => edit(s.id, { name: e.target.value })} className="field" />
            </label>
            <label className="font-bold">
              Price (₦)
              <input
                inputMode="numeric"
                maxLength={8}
                value={s.price ? s.price.toLocaleString("en-NG") : ""}
                onChange={(e) => edit(s.id, { price: Number(e.target.value.replace(/\D/g, "")) })}
                className="field"
              />
            </label>
            <label className="font-bold">
              Length
              <select value={s.minutes} onChange={(e) => edit(s.id, { minutes: Number(e.target.value) })} className="field">
                {lengths.map((m) => (
                  <option key={m} value={m}>
                    {duration(m)}
                  </option>
                ))}
              </select>
            </label>
            <label className="font-bold sm:col-span-2">
              Short description
              <input value={s.text} onChange={(e) => edit(s.id, { text: e.target.value })} className="field" />
            </label>
            <button type="button" className="btn-quiet min-h-12 self-end" onClick={() => change({ services: without(services, s.id) })}>
              Remove
            </button>
          </li>
        ))}
      </ul>
      <button
        type="button"
        className="btn mt-5"
        onClick={() => change({ services: [...services, { id: newId(), name: "", text: "", price: 0, minutes: 60 }] })}
      >
        Add a service
      </button>
    </>
  );
};
