const link = "hidden min-h-11 items-center hover:text-lacquer sm:flex";

export const Header = ({ notice }: { notice: string }) => (
  <>
    {notice && <p className="bg-wine px-4 py-2.5 text-center font-medium text-white">{notice}</p>}
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 bg-pink-pale/95 px-4 sm:px-8">
      <a href="#top" className="flex min-h-11 items-center text-xl font-extrabold tracking-tight">
        NailsByDehbie
      </a>
      <nav aria-label="Main" className="flex items-center gap-7 font-medium">
        <a href="#nails" className={link}>
          Nails
        </a>
        <a href="#prices" className={link}>
          Prices
        </a>
        <a href="#questions" className={link}>
          Questions
        </a>
        <a href="#book" className="btn min-h-11 px-6">
          Book
        </a>
      </nav>
    </header>
  </>
);
