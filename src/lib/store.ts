import type { SupabaseClient } from "@supabase/supabase-js";
import { defaults, intlPhone, newId, type Content } from "./content";
import { addMinutes, type Range } from "./time";

export type Status = "new" | "confirmed" | "cancelled";
export type Booking = { id: string; name: string; phone: string; service: string; price: number; starts_at: string; ends_at: string; status: Status };
export type BookingRequest = { name: string; phone: string; serviceId: string; day: string; time: string };

export class SlotTaken extends Error {}

export type Store = {
  /** Demo: no database connected, so everything stays in this browser. */
  demo: boolean;
  load(): Promise<Content>;
  save(content: Content): Promise<void>;
  upload(photo: Blob): Promise<string>;
  taken(day: string): Promise<Range[]>;
  book(request: BookingRequest): Promise<void>;
  bookings(): Promise<Booking[]>;
  setStatus(id: string, status: Status): Promise<void>;
  isOwner(): Promise<boolean>;
  signIn(email: string, password: string): Promise<void>;
  signOut(): Promise<void>;
};

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const key = import.meta.env.VITE_SUPABASE_KEY as string | undefined;

/* ---------- Demo ---------- */

const read = <T,>(name: string, fallback: T): T => {
  try {
    return JSON.parse(localStorage.getItem(name) ?? "") as T;
  } catch {
    return fallback;
  }
};
const write = (name: string, value: unknown) => {
  try {
    localStorage.setItem(name, JSON.stringify(value));
  } catch {
    throw new Error("This browser's demo storage is full. Remove a photo and try again.");
  }
};

const demoStore = (): Store => {
  const all = () => read<Booking[]>("bookings", []);
  const taken = async (day: string) =>
    all()
      .filter((b) => b.status !== "cancelled" && b.starts_at.startsWith(day))
      .map((b) => ({ start: b.starts_at.slice(11, 16), end: b.ends_at.slice(11, 16) }));
  const load = async () => ({ ...defaults, ...read<Partial<Content>>("content", {}) });
  return {
    demo: true,
    load,
    taken,
    save: async (content) => write("content", content),
    upload: (photo) =>
      new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = () => reject(reader.error);
        reader.readAsDataURL(photo);
      }),
    book: async ({ name, phone, serviceId, day, time }) => {
      const service = (await load()).services.find((s) => s.id === serviceId);
      if (!service) throw new Error("That service is no longer offered.");
      const end = addMinutes(time, service.minutes);
      if ((await taken(day)).some((r) => time < r.end && end > r.start)) throw new SlotTaken();
      const booking: Booking = {
        id: newId(),
        name,
        phone,
        service: service.name,
        price: service.price,
        starts_at: `${day}T${time}`,
        ends_at: `${day}T${end}`,
        status: "new",
      };
      write("bookings", [...all(), booking]);
    },
    bookings: async () => all().sort((a, b) => a.starts_at.localeCompare(b.starts_at)),
    setStatus: async (id, status) => write("bookings", all().map((b) => (b.id === id ? { ...b, status } : b))),
    isOwner: async () => true,
    signIn: async () => {},
    signOut: async () => {},
  };
};

/* ---------- Supabase ---------- */

const supabaseStore = (url: string, key: string): Store => {
  let client: Promise<SupabaseClient> | undefined;
  const db = () => (client ??= import("@supabase/supabase-js").then((m) => m.createClient(url, key)));
  const check = <T,>({ data, error }: { data: T; error: { message: string } | null }) => {
    if (error) throw new Error(error.message);
    return data;
  };

  const isOwner = async () => {
    const supabase = await db();
    const { data } = await supabase.auth.getSession();
    if (!data.session) return false;
    const owner = check(await supabase.rpc("is_owner")) === true;
    // The database checks bookings against saved prices and hours, so make sure some exist.
    if (owner) check(await supabase.from("content").upsert({ id: 1, data: defaults }, { ignoreDuplicates: true }));
    return owner;
  };

  return {
    demo: false,
    isOwner,
    load: async () => {
      const row = check(await (await db()).from("content").select("data").maybeSingle());
      return { ...defaults, ...(row?.data as Partial<Content> | undefined) };
    },
    save: async (content) => {
      check(await (await db()).from("content").upsert({ id: 1, data: content }));
    },
    upload: async (photo) => {
      const bucket = (await db()).storage.from("photos");
      const { path } = check(await bucket.upload(`${newId()}.jpg`, photo, { contentType: "image/jpeg", cacheControl: "31536000" }))!;
      return bucket.getPublicUrl(path).data.publicUrl;
    },
    taken: async (day) =>
      (check(await (await db()).rpc("taken_times", { p_day: day })) as { start_time: string; end_time: string }[]).map((r) => ({
        start: r.start_time,
        end: r.end_time,
      })),
    book: async ({ name, phone, serviceId, day, time }) => {
      const { error } = await (await db()).rpc("book_slot", {
        p_name: name,
        p_phone: intlPhone(phone),
        p_service: serviceId,
        p_start: `${day}T${time}`,
      });
      if (error?.message === "taken") throw new SlotTaken();
      if (error?.message === "limit") throw new Error("You already have three upcoming bookings. Message us on WhatsApp to add more.");
      if (error) throw new Error("We couldn't save that booking. Try again, or message us on WhatsApp.");
    },
    bookings: async () => check(await (await db()).from("bookings").select("*").order("starts_at")) as Booking[],
    setStatus: async (id, status) => {
      const { error } = await (await db()).from("bookings").update({ status }).eq("id", id);
      if (error) throw new Error(error.message.includes("no_overlap") ? "Another booking now has that time." : error.message);
    },
    signIn: async (email, password) => {
      const supabase = await db();
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw new Error("That email and password don't match.");
      if (!(await isOwner())) {
        await supabase.auth.signOut();
        throw new Error("This account can't manage the studio.");
      }
    },
    signOut: async () => {
      await (await db()).auth.signOut();
    },
  };
};

export const store: Store = url && key ? supabaseStore(url, key) : demoStore();
