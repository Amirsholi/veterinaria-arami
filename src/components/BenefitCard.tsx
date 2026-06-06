import { Icon } from "@/components/Icon";
import type { IconName } from "@/data/siteConfig";

type BenefitCardProps = {
  title: string;
  description: string;
  icon: IconName;
};

export function BenefitCard({ title, description, icon }: BenefitCardProps) {
  return (
    <article className="rounded-lg border border-brand-primary/10 bg-white p-6 shadow-sm transition hover:shadow-soft">
      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-brand-secondary text-brand-primary">
        <Icon name={icon} className="h-6 w-6" />
      </div>
      <h3 className="mt-5 text-xl font-bold text-brand-ink">{title}</h3>
      <p className="mt-3 leading-7 text-brand-muted">{description}</p>
    </article>
  );
}
