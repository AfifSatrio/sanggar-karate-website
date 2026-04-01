export type Database = {
  public: {
    Tables: {
      dokumentasi: {
        Row: {
          id: number
          judul: string
          deskripsi: string | null
          url_foto: string
          tanggal: string
          created_at: string
        }
        Insert: {
          id?: number
          judul: string
          deskripsi?: string | null
          url_foto: string
          tanggal: string
          created_at?: string
        }
        Update: {
          id?: number
          judul?: string
          deskripsi?: string | null
          url_foto?: string
          tanggal?: string
          created_at?: string
        }
      }
      jadwal_latihan: {
        Row: {
          id: number
          hari: string
          waktu_mulai: string
          waktu_selesai: string
          tempat: string
          kelas: string
          pelatih_id: number | null
          created_at: string
        }
        Insert: {
          id?: number
          hari: string
          waktu_mulai: string
          waktu_selesai: string
          tempat: string
          kelas: string
          pelatih_id?: number | null
          created_at?: string
        }
        Update: {
          id?: number
          hari?: string
          waktu_mulai?: string
          waktu_selesai?: string
          tempat?: string
          kelas?: string
          pelatih_id?: number | null
          created_at?: string
        }
      }
      profil_pelatih: {
        Row: {
          id: number
          nama: string
          jabatan: string
          bio: string | null
          url_foto: string | null
          pengalaman_tahun: number | null
          peringkat: string | null
          created_at: string
        }
        Insert: {
          id?: number
          nama: string
          jabatan: string
          bio?: string | null
          url_foto?: string | null
          pengalaman_tahun?: number | null
          peringkat?: string | null
          created_at?: string
        }
        Update: {
          id?: number
          nama?: string
          jabatan?: string
          bio?: string | null
          url_foto?: string | null
          pengalaman_tahun?: number | null
          peringkat?: string | null
          created_at?: string
        }
      }
      biaya_kelas: {
        Row: {
          id: number
          nama_kelas: string
          deskripsi: string | null
          harga_bulanan: number
          harga_pendaftaran: number
          created_at: string
        }
        Insert: {
          id?: number
          nama_kelas: string
          deskripsi?: string | null
          harga_bulanan: number
          harga_pendaftaran: number
          created_at?: string
        }
        Update: {
          id?: number
          nama_kelas?: string
          deskripsi?: string | null
          harga_bulanan?: number
          harga_pendaftaran?: number
          created_at?: string
        }
      }
    }
  }
}
