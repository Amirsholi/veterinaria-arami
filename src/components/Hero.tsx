import Image from "next/image";
import Link from "next/link";
import { MapPin, MessageCircle } from "lucide-react";

type HeroProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  primaryCta: string;
  locationCta: string;
  whatsappUrl: string;
};

export function Hero({
  eyebrow,
  title,
  subtitle,
  image,
  imageAlt,
  primaryCta,
  locationCta,
  whatsappUrl
}: HeroProps) {
  return (
    <section
      className="soft-violet-section relative overflow-hidden px-4 py-14 sm:px-6 lg:px-8 lg:py-20"
      id="inicio"
    >
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.92fr_1.08fr]">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-brand-primary">
            {eyebrow}
          </p>
          <h1 className="mt-4 text-4xl font-bold leading-tight text-brand-ink sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-6 text-lg leading-8 text-brand-muted sm:text-xl">
            {subtitle}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-brand-primary px-6 py-3 font-bold text-white shadow-soft transition hover:bg-brand-ink"
              href={whatsappUrl}
              rel="noreferrer"
              target="_blank"
            >
              <MessageCircle className="h-5 w-5" />
              {primaryCta}
            </a>
            <Link
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-brand-accent/25 bg-white px-6 py-3 font-bold text-brand-ink transition hover:border-brand-accent hover:text-brand-accent"
              href="#contacto"
            >
              <MapPin className="h-5 w-5" />
              {locationCta}
            </Link>
          </div>
        </div>

        <div className="relative">
          <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-brand-primary/10 bg-white p-2 shadow-soft lg:aspect-[4/3]">
            <Image
              alt={imageAlt}
              className="rounded-md object-cover"
              fill
              priority
              sizes="(min-width: 1024px) 45vw, 100vw"
              src={image}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
