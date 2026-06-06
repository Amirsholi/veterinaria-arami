type TestimonialCardProps = {
  quote: string;
  name: string;
  role: string;
};

export function TestimonialCard({ quote, name, role }: TestimonialCardProps) {
  return (
    <article className="rounded-lg bg-white p-6 shadow-soft">
      <p className="text-lg leading-8 text-brand-ink">{quote}</p>
      <div className="mt-6 border-t border-black/10 pt-5">
        <p className="font-bold text-brand-ink">{name}</p>
        <p className="mt-1 text-sm text-brand-muted">{role}</p>
      </div>
    </article>
  );
}
