import Image from "next/image";
import { RiCameraLensLine, RiFilter3Line } from "@remixicon/react";

export const metadata = {
  title: "Galeri | Sanggar Karate",
  description: "Kumpulan Dokumentasi dan Prestasi Sanggar Karate XYZ",
};

export default function GalleryPage() {
  const categories = ["Semua", "Latihan", "Ujian Sabuk", "Kejuaraan", "Lainnya"];
  
  // Data dummy sementara
  const photos = [
    {
      id: 1,
      src: "https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=800",
      category: "Latihan",
      title: "Latihan Rutin Kelas Dewasa",
    },
    {
      id: 2,
      src: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800",
      category: "Latihan",
      title: "Pemantapan Teknik Dasar Anak",
    },
    {
      id: 3,
      src: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&q=80&w=800",
      category: "Kejuaraan",
      title: "Medali Emas Kejurda 2023",
    },
    {
      id: 4,
      src: "https://images.unsplash.com/photo-1583416750470-965b2707b355?auto=format&fit=crop&q=80&w=800",
      category: "Ujian Sabuk",
      title: "Ujian Kenaikan Sabuk Semester I",
    },
    {
      id: 5,
      src: "https://images.unsplash.com/photo-1594883460830-ec02b70bf348?auto=format&fit=crop&q=80&w=800",
      category: "Kejuaraan",
      title: "Tim Kumite Putra Kontingen XYZ",
    },
    {
      id: 6,
      src: "https://images.unsplash.com/photo-1552072092-7f9b8d63efcb?auto=format&fit=crop&q=80&w=800",
      category: "Lainnya",
      title: "Gashuku (Latihan Alam)",
    },
  ];

  return (
    <div className="bg-neutral-950 pb-24 min-h-screen">
      {/* Header */}
      <div className="relative overflow-hidden bg-primary-950 py-24 sm:py-32">
        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-10 mix-blend-overlay"></div>
        <div className="container relative z-10 mx-auto px-4 text-center sm:px-6 lg:px-8">
          <RiCameraLensLine className="h-16 w-16 text-primary-500 mx-auto mb-6 opacity-80" />
          <h1 className="text-4xl font-extrabold uppercase tracking-tight text-white sm:text-6xl font-heading">
            GALERI <span className="text-primary-500">KAMI</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-100">
            Jejak langkah, peluh keringat, dan momen kejayaan yang terabadikan di matras pertandingan.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        {/* Filter Bar (Dummy UI Only) */}
        <div className="flex flex-col sm:flex-row items-center justify-between mb-12 border-b border-neutral-800 pb-6 gap-4">
          <div className="flex items-center gap-2 text-neutral-400">
            <RiFilter3Line className="h-5 w-5" />
            <span className="font-heading uppercase tracking-wide text-sm font-semibold">Filter:</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat, idx) => (
              <button
                key={idx}
                className={`rounded-full px-5 py-2 text-sm font-heading font-semibold uppercase tracking-wider transition-all
                  ${idx === 0 
                    ? "bg-primary-600 text-white hover:bg-primary-500 shadow-[0_0_15px_rgba(225,29,72,0.3)]" 
                    : "bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700"
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {photos.map((photo) => (
            <div 
              key={photo.id}
              className="group relative overflow-hidden rounded-2xl bg-neutral-900 aspect-square sm:aspect-auto sm:h-80 cursor-pointer"
            >
              <Image
                src={photo.src}
                alt={photo.title}
                fill
                className="object-cover transition-all duration-700 group-hover:scale-110 group-hover:opacity-40"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-6 translate-y-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                <span className="inline-block rounded-md bg-primary-600 px-2 py-1 mb-3 text-[10px] font-bold uppercase tracking-widest text-white shadow-lg">
                  {photo.category}
                </span>
                <h3 className="text-xl font-bold uppercase tracking-wide text-white font-heading leading-tight line-clamp-2">
                  {photo.title}
                </h3>
              </div>
              <div className="absolute inset-0 border-2 border-primary-500/0 rounded-2xl transition-all duration-500 group-hover:border-primary-500/50"></div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button className="rounded-md border-2 border-neutral-800 px-8 py-4 font-heading text-sm font-bold uppercase tracking-wider text-neutral-300 transition-all hover:border-neutral-600 hover:bg-neutral-800 hover:text-white">
            Muat Lebih Banyak
          </button>
        </div>
      </div>
    </div>
  );
}
