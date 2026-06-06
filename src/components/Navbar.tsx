"use client";

import Image from "next/image";
import Link from "next/link";

type NavbarProps = {
  businessName: string;
  logo: {
    src: string;
    alt: string;
  };
};

export function Navbar({ businessName, logo }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center px-4 py-3 sm:px-6 lg:px-8">
        <Link className="flex items-center gap-3" href="#inicio">
          {logo.src ? (
            <Image
              alt={logo.alt}
              className="h-12 w-12 rounded-lg object-contain"
              height={48}
              src={logo.src}
              width={48}
            />
          ) : (
            <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-brand-primary text-lg font-bold text-white shadow-sm">
              {businessName.charAt(0)}
            </span>
          )}
          <span className="text-lg font-extrabold uppercase tracking-wide text-brand-ink sm:text-xl">
            {businessName.toUpperCase()}
          </span>
        </Link>
      </nav>
    </header>
  );
}
