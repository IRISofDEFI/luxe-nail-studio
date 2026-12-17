import { useState } from "react";
import { FiChevronLeft, FiChevronRight, FiTrash2, FiUpload } from "react-icons/fi";
import { newId } from "@/lib/content";
import { shrink } from "@/lib/shrink";
import { store } from "@/lib/store";
import { moved, patched, without, type EditorProps } from "./shared";

const icon = "grid size-11 place-items-center rounded-full hover:bg-pink-soft disabled:opacity-25";
const focusRing = "cursor-pointer focus-within:outline focus-within:outline-[3px] focus-within:outline-offset-2 focus-within:outline-lacquer";
// Browser storage is small, so demo photos are too.
const size = store.demo ? 900 : 1600;

export const PhotosEditor = ({ content, change }: EditorProps) => {
  const { photos, portrait } = content;
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");

  const send = async (files: File[], done: (urls: string[]) => void) => {
    setError("");
    const urls: string[] = [];
    try {
      for (const [i, file] of files.entries()) {
        setBusy(`Uploading ${i + 1} of ${files.length}…`);
        urls.push(await store.upload(await shrink(file, size)));
      }
    } catch (e) {
      setError((e as Error).message);
    }
    setBusy("");
    if (urls.length) done(urls);
  };

  return (
    // Locked while uploading, so the new photos can't overwrite another edit.
    <fieldset disabled={!!busy} className="min-w-0">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold">Your nail photos</h2>
          <p className="mt-1">The first five appear in the nail shapes at the top of your website.</p>
        </div>
        <label className={`btn ${focusRing}`}>
          <FiUpload className="size-5" aria-hidden />
          {busy || "Add photos"}
          <input
            type="file"
            accept="image/*"
            multiple
            className="sr-only"
            onChange={(e) => {
              const files = [...(e.target.files ?? [])];
              e.target.value = "";
              void send(files, (urls) => change({ photos: [...urls.map((url) => ({ id: newId(), url, alt: "" })), ...photos] }));
            }}
          />
        </label>
      </div>
      {error && (
        <p role="alert" className="mt-4 font-semibold text-lacquer">
          {error}
        </p>
      )}

      <ul className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {photos.map((p, i) => (
          <li key={p.id} className="overflow-hidden rounded-3xl bg-white">
            <div className="relative">
              <img src={p.url} alt={p.alt} className="aspect-square w-full object-cover" />
              {i < 5 && (
                <span className="absolute left-3 top-3 rounded-full bg-wine px-3 py-1 text-sm font-semibold text-white">Top {i + 1}</span>
              )}
            </div>
            <label className="block px-3 pt-3 text-sm font-semibold">
              Description
              <input
                value={p.alt}
                placeholder="Red stiletto set"
                onChange={(e) => change({ photos: patched(photos, p.id, { alt: e.target.value }) })}
                className="field min-h-11 px-3"
              />
            </label>
            <div className="flex justify-between p-1.5">
              <button type="button" className={icon} disabled={i === 0} aria-label="Move earlier" onClick={() => change({ photos: moved(photos, i, -1) })}>
                <FiChevronLeft className="size-6" />
              </button>
              <button type="button" className={icon} aria-label="Remove photo" onClick={() => change({ photos: without(photos, p.id) })}>
                <FiTrash2 className="size-5" />
              </button>
              <button
                type="button"
                className={icon}
                disabled={i === photos.length - 1}
                aria-label="Move later"
                onClick={() => change({ photos: moved(photos, i, 1) })}
              >
                <FiChevronRight className="size-6" />
              </button>
            </div>
          </li>
        ))}
      </ul>

      <h2 className="mt-12 text-2xl font-bold">Your portrait</h2>
      <div className="mt-4 flex flex-wrap items-center gap-6">
        <img src={portrait} alt="Your portrait" className="aspect-[3/4] w-40 rounded-nail object-cover" />
        <label className={`btn-quiet ${focusRing}`}>
          Change portrait
          <input
            type="file"
            accept="image/*"
            className="sr-only"
            onChange={(e) => {
              const files = [...(e.target.files ?? [])];
              e.target.value = "";
              void send(files, ([url]) => change({ portrait: url }));
            }}
          />
        </label>
      </div>
    </fieldset>
  );
};
