import { useEffect, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { Bookings } from "@/components/admin/Bookings";
import { DetailsEditor } from "@/components/admin/DetailsEditor";
import { HoursEditor } from "@/components/admin/HoursEditor";
import { PhotosEditor } from "@/components/admin/PhotosEditor";
import { ServicesEditor } from "@/components/admin/ServicesEditor";
import { WordsEditor } from "@/components/admin/WordsEditor";
import type { Content } from "@/lib/content";
import { store } from "@/lib/store";

const tabs = {
  Bookings: null,
  Photos: PhotosEditor,
  Prices: ServicesEditor,
  Hours: HoursEditor,
  Words: WordsEditor,
  Contact: DetailsEditor,
} as const;
type Tab = keyof typeof tabs;

const problem = (c: Content) => {
  if (c.hours.some((h) => h.on && h.open >= h.close)) return "Closing time must be after opening time.";
  if (c.services.some((s) => !s.name.trim() || !s.price)) return "Every service needs a name and a price.";
  if (c.phone.replace(/\D/g, "").length < 10) return "Bookings need your WhatsApp number. Check it under Contact.";
  return "";
};

const Admin = () => {
  const [owner, setOwner] = useState<boolean | null>(null);
  useEffect(() => {
    store.isOwner().then(setOwner, () => setOwner(false));
  }, []);
  if (owner === null) return <p className="p-8">Opening…</p>;
  return owner ? <Dashboard onSignOut={() => setOwner(false)} /> : <Login onDone={() => setOwner(true)} />;
};

const Login = ({ onDone }: { onDone: () => void }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await store.signIn(email, password);
      onDone();
    } catch (err) {
      setError((err as Error).message);
      setBusy(false);
    }
  };

  return (
    <main className="grid min-h-dvh place-items-center p-4">
      <form onSubmit={submit} className="w-full max-w-md space-y-5 rounded-[2rem] bg-white p-7 sm:p-10">
        <h1 className="text-4xl font-extrabold tracking-tight">Studio login</h1>
        <label className="block font-bold">
          Email
          <input type="email" required autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} className="field" />
        </label>
        <label className="block font-bold">
          Password
          <input
            type="password"
            required
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="field"
          />
        </label>
        {error && (
          <p role="alert" className="font-semibold text-lacquer">
            {error}
          </p>
        )}
        <button className="btn w-full" disabled={busy}>
          {busy ? "Logging in…" : "Log in"}
        </button>
      </form>
    </main>
  );
};

const Dashboard = ({ onSignOut }: { onSignOut: () => void }) => {
  const [tab, setTab] = useState<Tab>("Bookings");
  const [saved, setSaved] = useState<Content | null>(null);
  const [draft, setDraft] = useState<Content | null>(null);
  const [message, setMessage] = useState<{ bad?: boolean; text: string } | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    store.load().then(
      (c) => {
        setSaved(c);
        setDraft(c);
      },
      (err: Error) => setMessage({ bad: true, text: err.message }),
    );
  }, []);

  const dirty = draft !== saved;
  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const change = (part: Partial<Content>) => {
    setMessage(null);
    setDraft((d) => d && { ...d, ...part });
  };

  const save = async () => {
    if (!draft) return;
    const wrong = problem(draft);
    if (wrong) return setMessage({ bad: true, text: wrong });
    setSaving(true);
    try {
      await store.save(draft);
      setSaved(draft);
      setMessage({ text: "Saved. Your website is updated." });
    } catch (err) {
      setMessage({ bad: true, text: `Not saved. ${(err as Error).message}` });
    } finally {
      setSaving(false);
    }
  };

  const Editor = tabs[tab];

  return (
    <div className="min-h-dvh pb-32">
      {store.demo && (
        <p className="bg-wine px-4 py-2.5 text-center font-medium text-white">Demo dashboard. Changes stay in this browser only.</p>
      )}
      <header className="flex flex-wrap items-center justify-between gap-3 px-4 py-5 sm:px-8">
        <h1 className="text-3xl font-extrabold tracking-tight">Your studio</h1>
        <div className="flex gap-2">
          {/* New tab, so unsaved changes aren't lost. */}
          <Link to="/" target="_blank" className="btn-quiet">
            View website
          </Link>
          {!store.demo && (
            <button type="button" className="btn-quiet" onClick={() => store.signOut().then(onSignOut)}>
              Log out
            </button>
          )}
        </div>
      </header>

      <nav aria-label="Dashboard" className="sticky top-0 z-10 flex gap-1 overflow-x-auto bg-pink-pale [scrollbar-width:none] px-4 py-3 sm:px-8">
        {(Object.keys(tabs) as Tab[]).map((t) => (
          <button
            key={t}
            type="button"
            aria-current={t === tab ? "page" : undefined}
            onClick={() => setTab(t)}
            className={`min-h-11 shrink-0 rounded-full px-5 font-semibold transition-colors ${t === tab ? "bg-wine text-white" : "hover:bg-pink-soft"}`}
          >
            {t}
          </button>
        ))}
      </nav>

      <main className="max-w-5xl px-4 py-6 sm:px-8">
        {!Editor ? <Bookings /> : draft ? <Editor content={draft} change={change} /> : <p>Loading…</p>}
      </main>

      {(dirty || message) && (
        <div className="fixed inset-x-0 bottom-0 z-10 flex flex-wrap items-center justify-between gap-3 border-t-2 border-wine/15 bg-white px-4 py-3 sm:px-8">
          <p role="status" className={`font-semibold ${message?.bad ? "text-lacquer" : ""}`}>
            {message?.text ?? "You have unsaved changes."}
          </p>
          {dirty && (
            <div className="flex gap-2">
              <button
                type="button"
                className="btn-quiet"
                onClick={() => {
                  setDraft(saved);
                  setMessage(null);
                }}
              >
                Undo
              </button>
              <button type="button" className="btn min-h-11" disabled={saving} onClick={save}>
                {saving ? "Saving…" : "Save changes"}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Admin;
