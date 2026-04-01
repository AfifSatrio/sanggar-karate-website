import Link from "next/link";
import { RiCalendarCheckLine, RiMoneyCnyCircleLine, RiGroupLine } from "@remixicon/react";

export const metadata = {
  title: "Program Latihan | Sanggar Karate",
  description: "Jenis Kelas, Jadwal Latihan, dan Rincian Biaya di Sanggar Karate XYZ",
};

export default function ProgramPage() {
  const classes = [
    {
      title: "Kelas Anak-Anak",
      age: "Usia 6 - 12 Tahun",
      desc: "Dirancang khusus untuk melatih motorik dasar, kedisiplinan dini, dan pembentukan karakter anak sejak kecil dengan metode menyenangkan namun tegas.",
      icon: RiGroupLine,
    },
    {
      title: "Kelas Remaja & Dewasa",
      age: "Usia 13 Tahun ke Atas",
      desc: "Latihan fisik intensif yang mengutamakan self-defense, kelincahan, kekuatan, serta persiapan turnamen kumite atau kata.",
      icon: RiGroupLine,
    },
    {
      title: "Kelas Prestasi",
      age: "Seleksi Khusus",
      desc: "Diperuntukkan bagi atlet sabuk cokelat dan hitam (TC Khusus) untuk persiapan kejuaraan daerah, nasional, dan internasional.",
      icon: RiGroupLine,
    },
  ];

  const schedules = [
    { day: "Selasa", time: "16:00 - 18:00 WIB", type: "Semua Umur / Sabuk Putih - Biru" },
    { day: "Kamis", time: "16:00 - 18:00 WIB", type: "Semua Umur / Sabuk Putih - Biru" },
    { day: "Sabtu", time: "15:00 - 17:30 WIB", type: "Kelas Prestasi / Sabuk Cokelat - Hitam" },
    { day: "Minggu", time: "08:00 - 10:30 WIB", type: "Latihan Fisik Gabungan" },
  ];

  const fees = [
    {
      name: "Sabuk Putih - Biru",
      price: "Rp 150.000",
      period: "/ Bulan",
      features: [
        "2x Latihan per minggu",
        "Sertifikat Ujian Sabuk",
        "Akses Modul Dasar FORKI",
        "Konsultasi Pelatih"
      ],
      popular: true,
    },
    {
      name: "Kelas Prestasi",
      price: "Rp 250.000",
      period: "/ Bulan",
      features: [
        "4x Latihan per minggu",
        "Sesi TC (Training Center)",
        "Nutrisi dan Gizi Dukungan",
        "Peluang Beasiswa Atlet",
        "Sparring Terjadwal"
      ],
      popular: false,
    },
    {
      name: "Biaya Pendaftaran",
      price: "Rp 350.000",
      period: "Sekali Bayar",
      features: [
        "Baju Seragam Karate (Dogi)",
        "Lambang/Insignia Dojo",
        "Buku Saku Karateka",
        "Iuran Induk FORKI"
      ],
      popular: false,
    }
  ];

  return (
    <div className="bg-neutral-950 pb-24">
      {/* Header */}
      <div className="relative overflow-hidden bg-primary-950 py-24 sm:py-32">
        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-10 mix-blend-overlay"></div>
        <div className="container relative z-10 mx-auto px-4 text-center sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold uppercase tracking-tight text-white sm:text-6xl font-heading">
            PROGRAM <span className="text-primary-500">LATIHAN</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-100">
            Kami menyediakan program berjenjang untuk semua usia dengan metode pelatihan bersertifikasi standar nasional.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-16 space-y-32">
        
        {/* Jenis Kelas */}
        <section>
          <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold uppercase tracking-wide text-white font-heading">Jenis Kelas</h2>
            <div className="h-1 w-20 bg-primary-500 mt-4 rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {classes.map((item, i) => (
              <div key={i} className="group p-8 rounded-2xl border border-neutral-800 bg-neutral-900/50 hover:bg-neutral-900 transition-colors">
                <div className="flex items-center gap-4 mb-6 border-b border-neutral-800 pb-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-500/10 text-primary-500 group-hover:scale-110 transition-transform">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold uppercase tracking-wide text-white font-heading">{item.title}</h3>
                    <p className="text-primary-500 text-sm font-semibold">{item.age}</p>
                  </div>
                </div>
                <p className="text-neutral-400 leading-relaxed text-[15px]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Jadwal Latihan */}
        <section className="rounded-3xl border border-neutral-800 bg-[linear-gradient(to_bottom_right,var(--tw-gradient-stops))] from-neutral-900 via-neutral-900 to-primary-950/20 p-8 sm:p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 -mr-20 -mt-20 h-64 w-64 rounded-full bg-primary-600/10 blur-3xl" />
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-1">
              <div className="inline-flex rounded-lg bg-primary-500/10 p-3 text-primary-500 mb-6">
                <RiCalendarCheckLine className="h-8 w-8" />
              </div>
              <h2 className="text-3xl font-bold uppercase tracking-wide text-white font-heading mb-4">Jadwal Latihan Rutin</h2>
              <p className="text-neutral-400 leading-relaxed mb-8">
                Jadwal ini merupakan standar wajib bagi seluruh anggota. Latihan tambahan (TC) akan dijadwalkan secara terpisah menjelang kejuaraan.
              </p>
              <Link
                href="/pendaftaran"
                className="inline-flex items-center justify-center rounded-md bg-white px-6 py-3 font-heading text-sm font-bold uppercase tracking-wider text-black transition-all hover:bg-neutral-200 w-full sm:w-auto"
              >
                Pilih Jadwal & Daftar
              </Link>
            </div>
            
            <div className="lg:col-span-2 space-y-4">
              {schedules.map((schedule, i) => (
                <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between p-5 rounded-xl border border-neutral-800 bg-neutral-950/50 hover:border-primary-500/30 transition-colors gap-4">
                  <div className="flex items-center gap-4">
                    <div className="text-xl font-bold text-white font-heading uppercase min-w-[100px]">{schedule.day}</div>
                    <div className="hidden sm:block h-8 w-px bg-neutral-800"></div>
                    <div className="text-primary-400 font-mono font-medium">{schedule.time}</div>
                  </div>
                  <div className="text-neutral-300 text-sm sm:text-right border-l-2 sm:border-l-0 border-primary-500/50 pl-3 sm:pl-0">
                    {schedule.type}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Biaya */}
        <section>
          <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-16">
            <RiMoneyCnyCircleLine className="h-12 w-12 text-primary-500 mb-4" />
            <h2 className="text-3xl font-bold uppercase tracking-wide text-white font-heading">Rincian Biaya</h2>
            <p className="mt-4 text-neutral-400">
              Investasi masa depan melalui kedisiplinan dan kekuatan fisik. Biaya yang sangat terjangkau dengan fasilitas pelatihan 
              yang lengkap dan terjamin mutunya.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            {fees.map((fee, i) => (
              <div 
                key={i} 
                className={`relative rounded-2xl border p-8 ${
                  fee.popular 
                    ? "border-primary-500 bg-neutral-900 shadow-xl shadow-primary-500/10 md:-translate-y-4" 
                    : "border-neutral-800 bg-neutral-950"
                }`}
              >
                {fee.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-primary-500 px-4 py-1 text-xs font-bold uppercase tracking-widest text-white shadow-lg shadow-primary-500/30">
                    Paling Banyak Diminati
                  </div>
                )}
                
                <h3 className="text-xl font-bold text-white mb-2 font-heading uppercase">{fee.name}</h3>
                <div className="flex items-end gap-1 mb-8">
                  <span className="text-4xl font-extrabold text-white tracking-tight">{fee.price}</span>
                  <span className="text-sm font-medium text-neutral-500 mb-1">{fee.period}</span>
                </div>
                
                <div className="space-y-4 border-t border-neutral-800 pt-8 mb-8">
                  {fee.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="flex-shrink-0 mt-0.5 rounded-full bg-primary-500/20 p-1 text-primary-500">
                        <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-neutral-300 text-sm leading-tight">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <Link
                  href="/pendaftaran"
                  className={`block w-full rounded-md py-3 text-center font-heading text-sm font-bold uppercase tracking-wider transition-all ${
                    fee.popular 
                      ? "bg-primary-600 text-white hover:bg-primary-500" 
                      : "bg-neutral-800 text-white hover:bg-neutral-700 hover:text-white"
                  }`}
                >
                  {fee.name === "Biaya Pendaftaran" ? "Bayar Sekali" : "Daftar Paket"}
                </Link>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
