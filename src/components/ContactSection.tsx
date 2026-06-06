import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { SectionTitle } from "@/components/SectionTitle";

type ContactSectionProps = {
  eyebrow: string;
  title: string;
  description: string;
  contactMethodsLabel: string;
  whatsappLabel: string;
  address: string;
  phone: string;
  email: string;
  schedule: string[];
  mapEmbedUrl: string;
  whatsappUrl: string;
};

export function ContactSection({
  eyebrow,
  title,
  description,
  contactMethodsLabel,
  whatsappLabel,
  address,
  phone,
  email,
  schedule,
  mapEmbedUrl,
  whatsappUrl
}: ContactSectionProps) {
  return (
    <section className="bg-brand-surface px-4 py-16 sm:px-6 lg:px-8" id="contacto">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          description={description}
          eyebrow={eyebrow}
          title={title}
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-lg bg-white p-6 shadow-soft">
            <h3 className="text-xl font-bold text-brand-ink">
              {contactMethodsLabel}
            </h3>
            <div className="mt-6 space-y-5">
              <ContactRow icon={<MapPin />} text={address} />
              <ContactRow icon={<Phone />} text={phone} />
              <ContactRow icon={<Mail />} text={email} />
              <ContactRow icon={<Clock />} text={schedule.join(" / ")} />
            </div>
            <a
              className="mt-8 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-brand-primary px-6 py-3 font-bold text-white transition hover:bg-brand-ink sm:w-auto"
              href={whatsappUrl}
              rel="noreferrer"
              target="_blank"
            >
              <MessageCircle className="h-5 w-5" />
              {whatsappLabel}
            </a>
          </div>

          <div className="min-h-[320px] overflow-hidden rounded-lg bg-white shadow-soft">
            <iframe
              className="h-full min-h-[320px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src={mapEmbedUrl}
              title={address}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactRow({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <div className="flex gap-3 text-brand-ink">
      <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-primary/10 text-brand-primary [&_svg]:h-5 [&_svg]:w-5">
        {icon}
      </span>
      <p className="leading-7">{text}</p>
    </div>
  );
}
