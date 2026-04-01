import Link from "next/link";
import { RiArrowRightLine, RiTrophyLine, RiTeamLine, RiShieldStarLine } from "@remixicon/react";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-neutral-950 pt-24 pb-32 sm:pt-32 sm:pb-40 lg:pb-48">
        <div className="absolute inset-0 z-0">
          {/* Background pattern/gradient */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-primary-900/20 via-neutral-950 to-neutral-950" />
          <div className="absolute top-0 right-0 -mr-20 -mt-20 h-96 w-96 rounded-full bg-primary-600/10 blur-3xl" />
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 h-80 w-80 rounded-full bg-primary-800/10 blur-3xl" />
        </div>

        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <div className="inline-flex items-center rounded-full border border-primary-500/30 bg-primary-500/10 px-3 py-1 text-sm font-medium text-primary-400 mb-8 font-heading tracking-wide">
              <span className="flex h-2 w-2 rounded-full bg-primary-500 mr-2 animate-pulse"></span>
              PENDAFTARAN ANGGOTA BARU TELAH DIBUKA
            </div>
            
            <h1 className="text-5xl font-extrabold uppercase tracking-tight text-white sm:text-7xl lg:text-8xl font-heading">
              Bentuk Karakter <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-600">
                Mental Juara
              </span>
            </h1>
            
            <p className="mx-auto mt-6 max-w-2xl text-lg text-neutral-400 sm:text-xl">
              Sanggar Karate XYZ adalah tempat terbaik untuk melatih disiplin, ketangguhan fisik, dan pertahanan diri di bawah bimbingan pelatih profesional.
            </p>
            
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
              <Link
                href="/pendaftaran"
                className="group flex w-full items-center justify-center gap-2 rounded-md bg-primary-600 px-8 py-4 font-heading text-lg font-bold uppercase tracking-wider text-white transition-all hover:bg-primary-500 hover:shadow-[0_0_20px_rgba(225,29,72,0.4)] sm:w-auto"
              >
                Daftar Sekarang
                <RiArrowRightLine className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/program"
                className="flex w-full items-center justify-center rounded-md border-2 border-neutral-700 bg-transparent px-8 py-4 font-heading text-lg font-bold uppercase tracking-wider text-white transition-all hover:border-neutral-500 hover:bg-neutral-800 sm:w-auto"
              >
                Lihat Jadwal
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Keunggulan Section */}
      <section className="border-t border-neutral-900 bg-neutral-950 py-24 sm:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold uppercase tracking-wide text-white font-heading sm:text-4xl">
              Mengapa Memilih Kami?
            </h2>
            <p className="mt-4 text-neutral-400">
              Fasilitas dan metode pelatihan terpadu untuk mencetak atlet berprestasi.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              {
                title: "Pelatih Tersertifikasi",
                description: "Dilatih langsung oleh mantan atlet nasional dan pelatih bersertifikat resmi FORKI.",
                icon: RiTrophyLine,
              },
              {
                title: "Fasilitas Lengkap",
                description: "Dojo luas dengan matras standar pertandingan, alat latihan fisik, dan ruang ganti yang nyaman.",
                icon: RiShieldStarLine,
              },
              {
                title: "Komunitas Positif",
                description: "Lingkungan yang mendukung perkembangan mental dan sosial anak maupun dewasa.",
                icon: RiTeamLine,
              },
            ].map((feature, i) => (
              <div 
                key={i} 
                className="group relative overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900/50 p-8 transition-all hover:border-primary-500/50 hover:bg-neutral-900"
              >
                <div className="mb-6 inline-flex rounded-lg bg-primary-500/10 p-3 text-primary-500 ring-1 ring-primary-500/20 group-hover:bg-primary-500 group-hover:text-white transition-colors">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="mb-3 text-xl font-bold text-white font-heading tracking-wide uppercase">{feature.title}</h3>
                <p className="text-neutral-400 leading-relaxed">{feature.description}</p>
                <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-primary-600 to-primary-400 transition-all duration-300 group-hover:w-full" />
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="relative overflow-hidden py-24 sm:py-32">
        <div className="absolute inset-0 bg-primary-950">
          <div className="absolute inset-0 bg-[url('/noise.png')] opacity-20 mix-blend-overlay"></div>
          <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-primary-600/30 blur-3xl filter" />
        </div>
        <div className="container relative z-10 mx-auto px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold uppercase tracking-wide text-white font-heading sm:text-5xl mb-6">
            Siap Memulai Latihan?
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-primary-100 mb-10">
            Bergabunglah dengan ratusan anggota lainnya dan temukan potensi terbaik di dalam diri Anda.
          </p>
          <Link
            href="/pendaftaran"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-white px-8 py-4 font-heading text-lg font-bold uppercase tracking-wider text-primary-950 transition-all hover:bg-neutral-200 hover:scale-105"
          >
            Daftar Sekarang
            <RiArrowRightLine className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </>
  );
}
