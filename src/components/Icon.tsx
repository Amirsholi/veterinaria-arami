import {
  CalendarDays,
  CheckCircle2,
  Clock,
  Cross,
  HeartHandshake,
  Home,
  MapPin,
  MessageCircle,
  Phone,
  Pill,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope,
  Syringe,
  Users
} from "lucide-react";

import type { IconName } from "@/data/siteConfig";

const icons = {
  calendar: CalendarDays,
  check: CheckCircle2,
  clock: Clock,
  cross: Cross,
  heart: HeartHandshake,
  home: Home,
  mapPin: MapPin,
  message: MessageCircle,
  phone: Phone,
  pill: Pill,
  shield: ShieldCheck,
  sparkles: Sparkles,
  star: Star,
  stethoscope: Stethoscope,
  syringe: Syringe,
  users: Users
};

type IconProps = {
  name: IconName;
  className?: string;
};

export function Icon({ name, className }: IconProps) {
  const Component = icons[name];

  return <Component aria-hidden="true" className={className} />;
}
