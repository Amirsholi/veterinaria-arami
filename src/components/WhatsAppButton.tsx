import { MessageCircle } from "lucide-react";

type WhatsAppButtonProps = {
  label: string;
  href: string;
};

export function WhatsAppButton({ label, href }: WhatsAppButtonProps) {
  return (
    <a
      aria-label={label}
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-soft transition hover:scale-105 focus:outline-none focus:ring-4 focus:ring-[#25D366]/30"
      href={href}
      rel="noreferrer"
      target="_blank"
      title={label}
    >
      <MessageCircle className="h-7 w-7" />
    </a>
  );
}
