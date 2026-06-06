import { Icon } from "@/components/Icon";
import type { IconName } from "@/data/siteConfig";

type ServiceCardProps = {
  title: string;
  description: string;
  icon: IconName;
};

export function ServiceCard({ title, description, icon }: ServiceCardProps) {
  return (
    <article className="group rounded-lg border border-brand-primary/10 bg-white/95 p-6 shadow-sm transition hover:-translate-y-1 hover:border-brand-primary/25 hover:shadow-soft">
      <div className="flex h-full flex-col">
        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-brand-primary text-white shadow-sm transition group-hover:bg-brand-accent">
          <Icon name={icon} className="h-6 w-6" />
        </div>
        <h3 className="mt-6 text-xl font-bold text-brand-ink">{title}</h3>
        <p className="mt-3 leading-7 text-brand-muted">{description}</p>
      </div>
    </article>
  );
}
