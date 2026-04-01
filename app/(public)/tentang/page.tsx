import Image from "next/image";
import { RiTargetLine, RiEyeLine, RiUserStarLine } from "@remixicon/react";

export const metadata = {
  title: "Tentang Kami | Sanggar Karate",
  description: "Profil, Visi, Misi, dan Susunan Pelatih Sanggar Karate XYZ",
};

export default function TentangPage() {
  const coaches = [
    {
      name: "Sensei Budi S.",
      role: "Pelatih Kepala (DAN IV)",
      description: "Mantan atlet nasional dengan pengalaman melatih lebih dari 15 tahun.",
      image: "https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=400&h=400",
    },
    {
      name: "Senpai Andi M.",
      role: "Asisten Pelatih (DAN II)",
      description: "Spesialis kelas Kumite, peraih medali emas tingkat provinsi 2021.",
      image: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&q=80&w=400&h=400",
    },
    {
      name: "Senpai Rina K.",
      role: "Pelatih Kelas Anak (DAN II)",
      description: "Fokus pada pembentukan karakter dan dasar Kata untuk anak-anak.",
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=400&h=400",
    },
  ];

  return (
    <div className="bg-neutral-950 pb-24">
      {/* Header */}
      <div className="relative overflow-hidden bg-primary-950 py-24 sm:py-32">
        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-10 mix-blend-overlay"></div>
        <div className="container relative z-10 mx-auto px-4 text-center sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold uppercase tracking-tight text-white sm:text-6xl font-heading">
            TENTANG <span className="text-primary-500">KAMI</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-100">
            Mengenal lebih dekat Sanggar Karate XYZ, tempat berkumpulnya para juara.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        {/* Profil Section */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 items-center mb-24">
          <div>
            <h2 className="text-3xl font-bold uppercase tracking-wide text-white font-heading mb-6 border-l-4 border-primary-500 pl-4">
              Profil Sanggar
            </h2>
            <div className="space-y-4 text-neutral-400 text-lg leading-relaxed">
              <p>
                Berdiri sejak tahun 2010, Sanggar Karate XYZ didedikasikan untuk melestarikan seni beladiri Karate tradisional dengan pendekatan modern. Ruang latihan (Dojo) kami dirancang untuk mendukung fokus penuh Anda pada perkembangan fisik maupun mental.
              </p>
              <p>
                Bagi kami, Karate bukan sekadar tentang memukul atau menendang, melainkan menemukan kedamaian, rasa hormat terhadap sesama (Osh!), dan disiplin diri yang kuat dalam kehidupan sehari-hari.
              </p>
            </div>
          </div>
          <div className="relative h-80 lg:h-full min-h-[400px] overflow-hidden rounded-2xl border border-neutral-800">
            <div className="absolute inset-0 bg-neutral-900 animate-pulse"></div>
            {/* Menggunakan Unsplash URL sementara sebagai placeholder ilustrasi ruang latihan */}
            <Image
              src="https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80"
              alt="Dojo Sanggar Karate"
              fill
              className="object-cover opacity-80 mix-blend-luminosity hover:mix-blend-normal transition-all duration-700"
            />
          </div>
        </div>

        {/* Visi & Misi */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          <div className="rounded-2xl border border-neutral-800 bg-neutral-900/50 p-8 hover:border-primary-500/30 transition-colors">
            <div className="mb-6 inline-flex rounded-lg bg-primary-500/10 p-3 text-primary-500">
              <RiEyeLine className="h-8 w-8" />
            </div>
            <h3 className="mb-4 text-2xl font-bold text-white font-heading uppercase tracking-wide">Visi Kami</h3>
            <p className="text-neutral-400 text-lg leading-relaxed">
              Menjadi wadah pembinaan beladiri Karate terdepan yang mampu mencetak atlet-atlet berprestasi tingkat nasional dan internasional, serta membentuk generasi muda yang memiliki karakter tangguh dan berakhlak mulia.
            </p>
          </div>
          
          <div className="rounded-2xl border border-neutral-800 bg-neutral-900/50 p-8 hover:border-primary-500/30 transition-colors">
            <div className="mb-6 inline-flex rounded-lg bg-primary-500/10 p-3 text-primary-500">
              <RiTargetLine className="h-8 w-8" />
            </div>
            <h3 className="mb-4 text-2xl font-bold text-white font-heading uppercase tracking-wide">Misi Kami</h3>
            <ul className="text-neutral-400 text-lg leading-relaxed space-y-3 list-disc pl-5">
              <li>Menyelenggarakan program latihan berkualitas dan berstandar FORKI.</li>
              <li>Membangun kedisiplinan dan rasa percaya diri anggota sejak usia dini.</li>
              <li>Berpartisipasi aktif dalam berbagai kejuaraan Karate baik tingkat daerah maupun nasional.</li>
              <li>Membina hubungan kekeluargaan yang erat antar anggota dan pelatih.</li>
            </ul>
          </div>
        </div>

        {/* Pelatih Section */}
        <div>
          <div className="text-center mb-16 border-b border-neutral-800 pb-8 inline-block mx-auto">
            <h2 className="text-3xl font-bold uppercase tracking-wide text-white font-heading inline-flex items-center gap-3">
              <RiUserStarLine className="h-8 w-8 text-primary-500" />
              Susunan Pelatih
            </h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {coaches.map((coach, i) => (
              <div key={i} className="group overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900 hover:border-primary-500/50 transition-all">
                <div className="relative h-72 w-full overflow-hidden">
                  <div className="absolute inset-0 bg-neutral-800 animate-pulse"></div>
                  <Image
                    src={coach.image}
                    alt={coach.name}
                    fill
                    className="object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500 grayscale group-hover:grayscale-0"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-neutral-900 to-transparent"></div>
                </div>
                <div className="p-6 relative">
                  <div className="absolute -top-6 right-6 bg-primary-600 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider text-white">
                    {coach.role}
                  </div>
                  <h3 className="text-xl font-bold text-white mt-2 mb-3 font-heading uppercase tracking-wide">{coach.name}</h3>
                  <p className="text-neutral-400 leading-relaxed text-sm">
                    {coach.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
