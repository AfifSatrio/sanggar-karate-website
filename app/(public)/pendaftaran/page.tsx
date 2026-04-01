"use client";

import { RiMapPinLine, RiWhatsappLine, RiMailSendLine, RiSendPlaneFill } from "@remixicon/react";

export default function PendaftaranPage() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Formulir Pendaftaran berhasil dikirim! Silakan tunggu konfirmasi admin.");
  };

  return (
    <div className="bg-neutral-950 pb-24 min-h-screen">
      {/* Header */}
      <div className="relative overflow-hidden bg-primary-950 py-24 sm:py-32">
        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-10 mix-blend-overlay"></div>
        <div className="container relative z-10 mx-auto px-4 text-center sm:px-6 lg:px-8">
          <RiMailSendLine className="h-16 w-16 text-primary-500 mx-auto mb-6 opacity-80" />
          <h1 className="text-4xl font-extrabold uppercase tracking-tight text-white sm:text-6xl font-heading">
            FORM <span className="text-primary-500">PENDAFTARAN</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-100">
            Langkah pertama Anda menuju sabuk hitam. Isi formulir pendaftaran di bawah ini untuk bergabung dengan Dojo kami.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          
          {/* Form Pendaftaran */}
          <div className="rounded-3xl border border-neutral-800 bg-neutral-900/50 p-8 sm:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 -mr-20 -mt-20 h-64 w-64 rounded-full bg-primary-600/10 blur-3xl opacity-50" />
            <div className="relative z-10">
              <h2 className="text-2xl font-bold uppercase tracking-wide text-white font-heading mb-8 border-l-4 border-primary-500 pl-4">
                Data Calon Anggota
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="group relative">
                  <label htmlFor="nama_lengkap" className="block text-sm font-medium text-neutral-400 mb-2 font-heading tracking-wider uppercase">Nama Lengkap</label>
                  <input
                    type="text"
                    id="nama_lengkap"
                    required
                    className="block w-full rounded-md border border-neutral-700 bg-neutral-950 px-4 py-3 text-white focus:border-primary-500 focus:ring-1 focus:ring-primary-500 outline-none transition-colors"
                    placeholder="Sesuai Akte Kelahiran / KTP"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="group relative">
                    <label htmlFor="tempat_lahir" className="block text-sm font-medium text-neutral-400 mb-2 font-heading tracking-wider uppercase">Tempat Lahir</label>
                    <input
                      type="text"
                      id="tempat_lahir"
                      required
                      className="block w-full rounded-md border border-neutral-700 bg-neutral-950 px-4 py-3 text-white focus:border-primary-500 focus:ring-1 focus:ring-primary-500 outline-none transition-colors"
                      placeholder="Jakarta"
                    />
                  </div>
                  <div className="group relative">
                    <label htmlFor="tanggal_lahir" className="block text-sm font-medium text-neutral-400 mb-2 font-heading tracking-wider uppercase">Tanggal Lahir</label>
                    <input
                      type="date"
                      id="tanggal_lahir"
                      required
                      className="block w-full rounded-md border border-neutral-700 bg-neutral-950 px-4 py-3 text-white focus:border-primary-500 focus:ring-1 focus:ring-primary-500 outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="group relative">
                  <label htmlFor="no_whatsapp" className="block text-sm font-medium text-neutral-400 mb-2 font-heading tracking-wider uppercase">No Whatsapp</label>
                  <input
                    type="tel"
                    id="no_whatsapp"
                    required
                    className="block w-full rounded-md border border-neutral-700 bg-neutral-950 px-4 py-3 text-white focus:border-primary-500 focus:ring-1 focus:ring-primary-500 outline-none transition-colors"
                    placeholder="081234567890"
                  />
                </div>

                <div className="group relative">
                  <label htmlFor="alamat" className="block text-sm font-medium text-neutral-400 mb-2 font-heading tracking-wider uppercase">Alamat Domisili</label>
                  <textarea
                    id="alamat"
                    rows={3}
                    required
                    className="block w-full rounded-md border border-neutral-700 bg-neutral-950 px-4 py-3 text-white focus:border-primary-500 focus:ring-1 focus:ring-primary-500 outline-none transition-colors resize-none"
                    placeholder="Alamat lengkap beserta RT/RW"
                  ></textarea>
                </div>

                <div className="group relative">
                  <label htmlFor="program" className="block text-sm font-medium text-neutral-400 mb-2 font-heading tracking-wider uppercase">Program yang Dipilih</label>
                  <select
                    id="program"
                    required
                    className="block w-full rounded-md border border-neutral-700 bg-neutral-950 px-4 py-3 text-white focus:border-primary-500 focus:ring-1 focus:ring-primary-500 outline-none transition-colors appearance-none"
                  >
                    <option value="" disabled selected>Pilih Program...</option>
                    <option value="anak">Kelas Anak-Anak</option>
                    <option value="dewasa">Kelas Remaja & Dewasa</option>
                    <option value="prestasi">Kelas Prestasi (Lanjutan)</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="group flex w-full items-center justify-center gap-2 rounded-md bg-primary-600 px-8 py-4 font-heading text-lg font-bold uppercase tracking-wider text-white transition-all hover:bg-primary-500 hover:shadow-[0_0_20px_rgba(225,29,72,0.4)] mt-8"
                >
                  <RiSendPlaneFill className="h-5 w-5" />
                  Kirim Pendaftaran
                </button>
              </form>
            </div>
          </div>

          {/* Kolom Informasi & Peta */}
          <div className="space-y-8 h-full flex flex-col">
            {/* Info Kotak */}
            <div className="rounded-3xl border border-neutral-800 bg-neutral-900/30 p-8 sm:p-10">
              <h2 className="text-2xl font-bold uppercase tracking-wide text-white font-heading mb-8">
                Informasi Kontak
              </h2>
              
              <ul className="space-y-8">
                <li className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-500/10 text-primary-500 shrink-0 border border-primary-500/20">
                    <RiWhatsappLine className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold font-heading uppercase tracking-wider mb-1">WhatsApp / Telepon</h3>
                    <p className="text-neutral-400 text-sm">Punya pertanyaan seputar jadwal atau biaya?</p>
                    <a href="https://wa.me/6281234567890" target="_blank" rel="noreferrer" className="inline-block mt-2 text-primary-500 hover:text-primary-400 font-bold transition-colors">
                      +62 812-3456-7890
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-500/10 text-primary-500 shrink-0 border border-primary-500/20">
                    <RiMapPinLine className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold font-heading uppercase tracking-wider mb-1">Lokasi Latihan (Dojo)</h3>
                    <p className="text-neutral-400 text-sm mb-2">Gedung Olahraga XYZ, Jl. Merdeka No. 123, Kecamatan ABC, Kota Anda, 12345</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Google Maps Embed */}
            <div className="relative rounded-3xl border border-neutral-800 overflow-hidden flex-grow min-h-[300px] grayscale hover:grayscale-0 transition-all duration-700 opacity-80 hover:opacity-100 bg-neutral-900">
              {/* Dummy Map Placeholder. Replace src with actual specific Google Maps Embed URL */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.3813840788645!2d106.82239461528625!3d-6.186694095521404!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f43059d04225%3A0xc3f58a36c567edfb!2sMonumen%20Nasional!5e0!3m2!1sen!2sid!4v1628182046808!5m2!1sen!2sid"
                width="100%"
                height="100%"
                style={{ border: 0, position: "absolute", top: 0, left: 0 }}
                allowFullScreen={false}
                loading="lazy"
                title="Google Maps Lokasi Sanggar Karate"
              ></iframe>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
