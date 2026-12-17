import type { EditorProps } from "./shared";

const fields = [
  ["phone", "WhatsApp and phone number", "tel"],
  ["email", "Email", "email"],
  ["address", "Address", "text"],
  ["tiktok", "TikTok name", "text"],
] as const;

export const DetailsEditor = ({ content, change }: EditorProps) => (
  <>
    <h2 className="text-2xl font-bold">How clients reach you</h2>
    <p className="mt-1">Bookings go to this WhatsApp number. Leave anything else empty to hide it.</p>
    <div className="mt-6 max-w-xl space-y-4 rounded-3xl bg-white p-5">
      {fields.map(([key, label, type]) => (
        <label key={key} className="block font-bold">
          {label}
          <input type={type} value={content[key]} onChange={(e) => change({ [key]: e.target.value })} className="field" />
        </label>
      ))}
    </div>
  </>
);
