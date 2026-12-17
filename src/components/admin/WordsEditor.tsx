import { newId } from "@/lib/content";
import { patched, without, type EditorProps } from "./shared";

const card = "space-y-4 rounded-3xl bg-white p-5";

type TextProps = { label: string; value: string; onChange: (value: string) => void; rows?: number; maxLength?: number; placeholder?: string };

const Text = ({ label, onChange, rows, ...props }: TextProps) => (
  <label className="block font-bold">
    {label}
    {rows ? (
      <textarea {...props} rows={rows} onChange={(e) => onChange(e.target.value)} className="field" />
    ) : (
      <input {...props} onChange={(e) => onChange(e.target.value)} className="field" />
    )}
  </label>
);

export const WordsEditor = ({ content, change }: EditorProps) => {
  const { faqs, reviews } = content;
  return (
    <div className="space-y-12">
      <section>
        <h2 className="text-2xl font-bold">Main text</h2>
        <div className={`mt-5 ${card}`}>
          <Text label="Headline" value={content.headline} maxLength={60} onChange={(headline) => change({ headline })} />
          <Text label="Line under the headline" value={content.intro} maxLength={120} onChange={(intro) => change({ intro })} />
          <Text
            label="Notice at the top (leave empty to hide it)"
            value={content.notice}
            maxLength={90}
            placeholder="Fully booked this weekend"
            onChange={(notice) => change({ notice })}
          />
          <Text label="About you" value={content.about} rows={4} onChange={(about) => change({ about })} />
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold">Reviews</h2>
        <p className="mt-1">Add real words from your clients. This section stays hidden until there is one.</p>
        <ul className="mt-5 space-y-4">
          {reviews.map((r) => (
            <li key={r.id} className={card}>
              <Text label="Client's name" value={r.name} onChange={(name) => change({ reviews: patched(reviews, r.id, { name }) })} />
              <Text label="What they said" value={r.text} rows={2} onChange={(text) => change({ reviews: patched(reviews, r.id, { text }) })} />
              <button type="button" className="btn-quiet" onClick={() => change({ reviews: without(reviews, r.id) })}>
                Remove
              </button>
            </li>
          ))}
        </ul>
        <button type="button" className="btn mt-5" onClick={() => change({ reviews: [...reviews, { id: newId(), name: "", text: "" }] })}>
          Add a review
        </button>
      </section>

      <section>
        <h2 className="text-2xl font-bold">Questions and answers</h2>
        <ul className="mt-5 space-y-4">
          {faqs.map((f) => (
            <li key={f.id} className={card}>
              <Text label="Question" value={f.question} onChange={(question) => change({ faqs: patched(faqs, f.id, { question }) })} />
              <Text label="Answer" value={f.answer} rows={2} onChange={(answer) => change({ faqs: patched(faqs, f.id, { answer }) })} />
              <button type="button" className="btn-quiet" onClick={() => change({ faqs: without(faqs, f.id) })}>
                Remove
              </button>
            </li>
          ))}
        </ul>
        <button type="button" className="btn mt-5" onClick={() => change({ faqs: [...faqs, { id: newId(), question: "", answer: "" }] })}>
          Add a question
        </button>
      </section>
    </div>
  );
};
