type FooterProps = {
  businessName: string;
  description: string;
  address: string;
  phone: string;
  email: string;
  schedule: string[];
  mapEmbedUrl: string;
  whatsappLabel: string;
  whatsappUrl: string;
  rightsLabel: string;
};

export function Footer({
  businessName,
  description,
  address,
  phone,
  email,
  schedule,
  mapEmbedUrl,
  whatsappLabel,
  whatsappUrl,
  rightsLabel
}: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-ink px-4 py-12 text-white sm:px-6 lg:px-8" id="contacto">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-xl font-bold">{businessName}</p>
          <p className="mt-4 max-w-md leading-7 text-white/75">{description}</p>
          <div className="mt-8 grid gap-3 text-white/80">
            <p>{address}</p>
            <p>{phone}</p>
            <p>{email}</p>
            {schedule.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>
          <a
            className="mt-8 inline-flex min-h-12 items-center justify-center rounded-lg bg-brand-accent px-6 py-3 font-bold text-white transition hover:bg-brand-primary"
            href={whatsappUrl}
            rel="noreferrer"
            target="_blank"
          >
            {whatsappLabel}
          </a>
        </div>
        <div className="min-h-[280px] overflow-hidden rounded-lg bg-white/10">
          <iframe
            className="h-full min-h-[280px] w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src={mapEmbedUrl}
            title={address}
          />
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 pt-6 text-sm text-white/60">
        {year} {businessName}. {rightsLabel}.
      </div>
    </footer>
  );
}
