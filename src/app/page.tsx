import Image from "next/image";
import type { CSSProperties } from "react";

import { BenefitCard } from "@/components/BenefitCard";
import { Footer } from "@/components/Footer";
import { GalleryGrid } from "@/components/GalleryGrid";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { SectionTitle } from "@/components/SectionTitle";
import { ServiceCard } from "@/components/ServiceCard";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { getWhatsappUrl, siteConfig } from "@/data/siteConfig";

const themeStyle = {
  "--color-primary": siteConfig.theme.primary,
  "--color-secondary": siteConfig.theme.secondary,
  "--color-accent": siteConfig.theme.accent,
  "--color-ink": siteConfig.theme.ink,
  "--color-muted": siteConfig.theme.muted,
  "--color-surface": siteConfig.theme.surface
} as CSSProperties;

export default function Home() {
  const whatsappUrl = getWhatsappUrl();

  return (
    <div style={themeStyle}>
      <Navbar
        businessName={siteConfig.business.name}
        logo={siteConfig.business.logo}
      />

      <main>
        <Hero
          eyebrow={siteConfig.hero.eyebrow}
          image={siteConfig.hero.image}
          imageAlt={siteConfig.hero.imageAlt}
          locationCta={siteConfig.labels.heroLocationCta}
          primaryCta={siteConfig.labels.primaryCta}
          subtitle={siteConfig.hero.subtitle}
          title={siteConfig.hero.title}
          whatsappUrl={whatsappUrl}
        />

        <section className="bg-white px-4 py-16 sm:px-6 lg:px-8" id="beneficios">
          <div className="mx-auto max-w-7xl">
            <SectionTitle
              description={siteConfig.sections.benefits.description}
              eyebrow={siteConfig.sections.benefits.eyebrow}
              title={siteConfig.sections.benefits.title}
            />
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {siteConfig.benefits.map((benefit) => (
                <BenefitCard
                  description={benefit.description}
                  icon={benefit.icon}
                  key={benefit.title}
                  title={benefit.title}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="lilac-section px-4 py-16 sm:px-6 lg:px-8" id="servicios">
          <div className="mx-auto max-w-7xl">
            <SectionTitle
              description={siteConfig.sections.services.description}
              eyebrow={siteConfig.sections.services.eyebrow}
              title={siteConfig.sections.services.title}
            />
            <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {siteConfig.services.map((service) => (
                <ServiceCard
                  description={service.description}
                  icon={service.icon}
                  key={service.title}
                  title={service.title}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white px-4 py-16 sm:px-6 lg:px-8" id="nosotros">
          <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
            <div>
              <SectionTitle
                align="left"
                description={siteConfig.sections.about.description}
                eyebrow={siteConfig.sections.about.eyebrow}
                title={siteConfig.sections.about.title}
              />
              <h3 className="mt-8 text-2xl font-bold text-brand-ink">
                {siteConfig.about.doctorName}
              </h3>
              <p className="mt-4 max-w-xl leading-8 text-brand-muted">
                {siteConfig.about.doctorDescription}
              </p>
              <p className="mt-8 text-xl font-bold text-brand-ink">
                {siteConfig.about.statementTitle}
              </p>
              <p className="mt-3 max-w-xl leading-8 text-brand-muted">
                {siteConfig.about.statementDescription}
              </p>
              <p className="mt-4 max-w-xl leading-8 text-brand-muted">
                {siteConfig.about.description}
              </p>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg shadow-soft">
              <Image
                alt={siteConfig.about.imageAlt}
                className="object-cover"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                src={siteConfig.about.image}
              />
            </div>
          </div>
        </section>

        <section className="soft-violet-section px-4 py-16 sm:px-6 lg:px-8" id="galeria">
          <div className="mx-auto max-w-7xl">
            <SectionTitle
              description={siteConfig.sections.gallery.description}
              eyebrow={siteConfig.sections.gallery.eyebrow}
              title={siteConfig.sections.gallery.title}
            />
            <div className="mt-12">
              <GalleryGrid
                imageLabel={siteConfig.labels.galleryImage}
                images={siteConfig.gallery}
              />
            </div>
          </div>
        </section>
      </main>

      <Footer
        address={siteConfig.contact.address}
        businessName={siteConfig.business.name}
        description={siteConfig.business.description}
        email={siteConfig.contact.email}
        mapEmbedUrl={siteConfig.contact.mapEmbedUrl}
        phone={siteConfig.contact.phone}
        rightsLabel={siteConfig.labels.footerRights}
        schedule={siteConfig.contact.schedule}
        whatsappLabel={siteConfig.labels.whatsapp}
        whatsappUrl={whatsappUrl}
      />
      <WhatsAppButton href={whatsappUrl} label={siteConfig.labels.whatsapp} />
    </div>
  );
}
