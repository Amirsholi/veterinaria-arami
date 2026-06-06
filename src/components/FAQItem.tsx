type FAQItemProps = {
  question: string;
  answer: string;
};

export function FAQItem({ question, answer }: FAQItemProps) {
  return (
    <details className="group rounded-lg border border-black/10 bg-white p-5 shadow-sm">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-brand-ink">
        <span>{question}</span>
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-primary/10 text-brand-primary transition group-open:rotate-45">
          +
        </span>
      </summary>
      <p className="mt-4 leading-7 text-brand-muted">{answer}</p>
    </details>
  );
}
