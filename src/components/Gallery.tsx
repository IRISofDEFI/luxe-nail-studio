import { useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi";
import type { Photo } from "@/lib/content";

const round = "grid size-12 place-items-center rounded-full bg-white text-wine-deep hover:bg-pink-soft";

export const Gallery = ({ photos }: { photos: Photo[] }) => {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  if (!photos.length) return null;

  const current = photos[index];
  const step = (by: number) => setIndex((i) => (i + by + photos.length) % photos.length);

  return (
    <section id="nails" className="bg-wine px-4 py-16 text-white sm:px-8 sm:py-24">
      <h2 className="heading">Fresh sets</h2>
      <ul className="mt-10 columns-2 gap-3 sm:gap-5 md:columns-3">
        {photos.map((p, i) => (
          <li key={p.id} className="mb-3 break-inside-avoid sm:mb-5">
            <button
              type="button"
              onClick={() => {
                setIndex(i);
                dialog.current?.showModal();
              }}
              aria-label={`Enlarge: ${p.alt || "nail set"}`}
              className="group block w-full overflow-hidden rounded-3xl focus-visible:outline-white"
            >
              <img
                src={p.url}
                alt=""
                loading="lazy"
                className="w-full transition-transform duration-500 group-hover:scale-105"
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label="Nail photos"
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
        className="m-auto max-w-[94vw] bg-transparent p-2 backdrop:bg-wine-deep/95"
      >
        <img src={current.url} alt={current.alt} className="max-h-[78svh] rounded-3xl object-contain" />
        <div className="mt-4 flex justify-center gap-3">
          <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className={round}>
            <FiChevronLeft className="size-6" />
          </button>
          <button type="button" onClick={() => dialog.current?.close()} aria-label="Close" className={round}>
            <FiX className="size-6" />
          </button>
          <button type="button" onClick={() => step(1)} aria-label="Next photo" className={round}>
            <FiChevronRight className="size-6" />
          </button>
        </div>
      </dialog>
    </section>
  );
};
