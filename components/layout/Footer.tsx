import Link from "next/link";
import { RiFireFill, RiMapPin2Line, RiPhoneLine, RiMailLine, RiInstagramFill, RiFacebookCircleFill } from "@remixicon/react";

export function Footer() {
  return (
    <footer className="bg-neutral-950 border-t border-neutral-900 mt-auto">
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4 lg:grid-cols-5">
          {/* Brand & Info */}
          <div className="md:col-span-2 lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <RiFireFill className="h-8 w-8 text-primary-500" />
              <span className="font-heading text-xl font-bold uppercase tracking-wider text-white">
                Sanggar <span className="text-primary-500">Karate</span>
              </span>
            </Link>
            <p className="mt-4 text-sm text-neutral-400 max-w-sm">
              Membangun karakter disiplin, tangguh, dan berprestasi melalui seni beladiri Karate. Bergabunglah dengan kami sekarang!
            </p>
            <div className="flex gap-4 mt-6">
              <a href="#" className="text-neutral-400 hover:text-primary-500">
                <span className="sr-only">Instagram</span>
                <RiInstagramFill className="h-6 w-6" />
              </a>
              <a href="#" className="text-neutral-400 hover:text-primary-500">
                <span className="sr-only">Facebook</span>
                <RiFacebookCircleFill className="h-6 w-6" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-lg font-semibold tracking-wide text-white uppercase mb-4">Links</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/tentang" className="text-sm text-neutral-400 hover:text-primary-500">
                  Tentang Kami
                </Link>
              </li>
              <li>
                <Link href="/program" className="text-sm text-neutral-400 hover:text-primary-500">
                  Program Latihan
                </Link>
              </li>
              <li>
                <Link href="/galeri" className="text-sm text-neutral-400 hover:text-primary-500">
                  Galeri
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-1 lg:col-span-2">
            <h3 className="font-heading text-lg font-semibold tracking-wide text-white uppercase mb-4">Kontak Kami</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <RiMapPin2Line className="h-5 w-5 text-primary-500 mr-3 mt-0.5 shrink-0" />
                <span className="text-sm text-neutral-400">
                  Gedung Olahraga XYZ, Jl. Merdeka No. 123, Kota Anda, 12345
                </span>
              </li>
              <li className="flex items-center">
                <RiPhoneLine className="h-5 w-5 text-primary-500 mr-3 shrink-0" />
                <span className="text-sm text-neutral-400">+62 812-3456-7890</span>
              </li>
              <li className="flex items-center">
                <RiMailLine className="h-5 w-5 text-primary-500 mr-3 shrink-0" />
                <span className="text-sm text-neutral-400">info@sanggarkarate.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 border-t border-neutral-900 pt-8 text-center md:flex md:items-center md:justify-between md:text-left">
          <p className="text-sm text-neutral-500">
            &copy; {new Date().getFullYear()} Sanggar Karate XYZ. All rights reserved.
          </p>
          <div className="mt-4 text-sm text-neutral-500 md:mt-0">
            Designed for Excellence
          </div>
        </div>
      </div>
    </footer>
  );
}
