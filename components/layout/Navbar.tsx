"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { RiMenuLine, RiCloseLine, RiFireFill } from "@remixicon/react";
import { useState } from "react";

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: "Beranda", href: "/" },
    { name: "Tentang", href: "/tentang" },
    { name: "Program", href: "/program" },
    { name: "Galeri", href: "/galeri" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-neutral-800 bg-neutral-950/80 backdrop-blur-md">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <RiFireFill className="h-8 w-8 text-primary-500" />
            <span className="font-heading text-xl font-bold uppercase tracking-wider text-white">
              Sanggar <span className="text-primary-500">Karate</span>
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="flex items-center space-x-8">
              {links.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={cn(
                    "text-sm font-medium transition-colors hover:text-primary-400 font-heading tracking-wide uppercase",
                    pathname === link.href ? "text-primary-500" : "text-neutral-300"
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                href="/pendaftaran"
                className="rounded-md bg-primary-600 px-4 py-2 font-heading text-sm font-semibold tracking-wider text-white transition-colors hover:bg-primary-500 uppercase"
              >
                Pendaftaran
              </Link>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-neutral-300 hover:text-white"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? (
                <RiCloseLine className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <RiMenuLine className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-neutral-800 bg-neutral-900">
          <div className="space-y-1 px-2 pb-3 pt-2 sm:px-3">
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "block rounded-md px-3 py-2 text-base font-medium font-heading uppercase tracking-wide",
                  pathname === link.href
                    ? "bg-neutral-800 text-primary-500"
                    : "text-neutral-300 hover:bg-neutral-800 hover:text-white"
                )}
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="/pendaftaran"
              onClick={() => setIsOpen(false)}
              className="block mt-4 rounded-md bg-primary-600 px-3 py-2 text-center text-base font-heading font-semibold uppercase tracking-wide text-white hover:bg-primary-500"
            >
              Pendaftaran
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
