export type FaqItem = { question: string; answer: string };

// Questions and answers as native <details>, so they open without
// JavaScript and work with the keyboard and screen readers.
export default function Faq({ items }: { items: FaqItem[] }) {
  return (
    <div className="faq">
      {items.map((item, index) => (
        <details key={item.question} className="faq__item" data-reveal>
          <summary>
            <span className="faq__q mono" aria-hidden="true">
              Q{String(index + 1).padStart(2, "0")}
            </span>
            <span className="faq__question">{item.question}</span>
            <span className="faq__toggle" aria-hidden="true" />
          </summary>
          <p className="faq__answer">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
