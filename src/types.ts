export interface MataKuliah {
  id: string;
  kode: string;
  nama: string;
  sks: number;
  dosen: string;
  ruanganDefault?: string;
  waktuDefault?: string;
}

export interface Pertemuan {
  id: string;
  matakuliahId: string; // references MataKuliah id
  namaMataKuliah: string;
  pertemuanKe: number;
  topik: string;
  tanggal: string;
}

export interface JadwalItem {
  id: string;
  matakuliahId: string;
  namaMataKuliah: string;
  ruangan: string;
  jamMulai: string;
  jamSelesai: string;
  dosen: string;
}

export interface JadwalHari {
  title: string; // Nama Hari (e.g., Senin, Selasa, etc.)
  data: JadwalItem[];
}
