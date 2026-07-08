import { BookOpen, Calendar, Clock, GraduationCap, Layout, Smartphone, HelpCircle } from 'lucide-react';
import MobileSimulator from './components/MobileSimulator';
import CodeViewer from './components/CodeViewer';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans antialiased flex flex-col">
      {/* Top Banner / Navbar */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-md shadow-indigo-100">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">Sistem Jadwal Kuliah</h1>
              <p className="text-xs text-slate-500 font-medium">Demonstrasi List Rendering (React Native / Expo v54.0.8)</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold bg-indigo-50 text-indigo-700 px-2.5 py-1 rounded-full border border-indigo-100">
              React 19 + Vite
            </span>
            <span className="text-[11px] font-bold bg-slate-100 text-slate-700 px-2.5 py-1 rounded-full border border-slate-200">
              Tailwind v4
            </span>
            <span className="text-[11px] font-bold bg-violet-50 text-violet-700 px-2.5 py-1 rounded-full border border-violet-100">
              Expo Go v54.0.8 Ready
            </span>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 flex flex-col lg:flex-row gap-8 items-start justify-center">
        {/* Left Side: Phone Simulator */}
        <div className="w-full lg:w-[380px] shrink-0 flex flex-col items-center gap-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 bg-white px-3.5 py-1.5 rounded-full border border-slate-200 shadow-sm">
            <Smartphone className="w-3.5 h-3.5 text-indigo-500" />
            <span>Simulator Interaktif Expo Go (v54.0.8)</span>
          </div>
          <MobileSimulator />
          <p className="text-[11px] text-slate-400 text-center max-w-[300px] leading-relaxed">
            Gunakan tombol tab di dalam layar handphone simulator di atas untuk beralih antar halaman.
          </p>
        </div>

        {/* Right Side: Code Viewer & Interactive Explanations */}
        <div className="flex-1 w-full space-y-6">
          {/* Welcome Alert / Info */}
          <div className="bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-2xl p-6 text-white shadow-lg shadow-indigo-100">
            <h2 className="text-lg font-bold flex items-center gap-2">
              👋 Selamat Datang di Portal SIADKAD Mobile
            </h2>
            <p className="text-xs text-indigo-100 leading-relaxed mt-2 max-w-2xl">
              Halaman ini dirancang khusus untuk mempermudah pengerjaan tugas kuliah Sistem Jadwal Kuliah menggunakan React Native. Di sebelah kiri adalah **Simulator HP Interaktif** yang menjalankan render program secara nyata. Di sebelah kanan terdapat **Source Code siap pakai** yang bisa disalin dan langsung dijalankan di aplikasi Expo Go handphone Anda.
            </p>
          </div>

          {/* Source Code Container */}
          <CodeViewer />
        </div>
      </main>

      {/* Educational Footer explaining the Three Rendering Mechanisms */}
      <section className="bg-white border-t border-slate-200 py-12 px-6">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="text-center max-w-xl mx-auto">
            <HelpCircle className="w-8 h-8 text-indigo-500 mx-auto mb-2" />
            <h3 className="text-lg font-bold text-slate-900">Penjelasan Teknis Rendering List</h3>
            <p className="text-xs text-slate-500 leading-relaxed mt-1">
              Ketiga metode rendering list di bawah ini diimplementasikan secara komprehensif dalam satu proyek untuk membandingkan karakteristik dan performanya.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1: .map() */}
            <div className="border border-slate-150 rounded-2xl p-5 space-y-3 bg-slate-50/50 hover:bg-white hover:shadow-xl hover:border-slate-200 transition-all">
              <div className="w-9 h-9 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600">
                <BookOpen className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-sm text-slate-800">1. Perulangan Array .map()</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Digunakan untuk menampilkan daftar statis berukuran kecil. Setiap elemen HTML/komponen yang dirender di dalam perulangan wajib memiliki properti <code className="bg-slate-100 text-slate-700 px-1 py-0.5 rounded font-mono text-[11px]">key</code> yang bernilai unik untuk membantu optimalisasi virtual DOM React saat mendeteksi perubahan state.
              </p>
              <div className="text-[11px] font-semibold text-blue-600 bg-blue-50 p-2.5 rounded-lg border border-blue-100">
                ⭐ Terimplementasi di: <strong>Halaman Ringkasan</strong>
              </div>
            </div>

            {/* Card 2: FlatList */}
            <div className="border border-slate-150 rounded-2xl p-5 space-y-3 bg-slate-50/50 hover:bg-white hover:shadow-xl hover:border-slate-200 transition-all">
              <div className="w-9 h-9 rounded-lg bg-violet-100 flex items-center justify-center text-violet-600">
                <Calendar className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-sm text-slate-800">2. Komponen Inti FlatList</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Sangat efisien untuk merender list dinamis dengan jumlah baris yang banyak atau tak terhingga (lazy-loading). FlatList menghemat memori dengan mendaur ulang (recycle) elemen di luar layar.
              </p>
              <div className="space-y-1.5 pt-1">
                <p className="text-[11px] font-semibold text-slate-700">4 Props Utama FlatList Terpasang:</p>
                <div className="grid grid-cols-2 gap-1 text-[10px] text-slate-500 font-mono">
                  <span className="bg-slate-100 p-1 rounded text-center">keyExtractor</span>
                  <span className="bg-slate-100 p-1 rounded text-center">ItemSeparator</span>
                  <span className="bg-slate-100 p-1 rounded text-center">ListHeader</span>
                  <span className="bg-slate-100 p-1 rounded text-center">ListEmpty</span>
                </div>
              </div>
              <div className="text-[11px] font-semibold text-violet-600 bg-violet-50 p-2.5 rounded-lg border border-violet-100">
                ⭐ Terimplementasi di: <strong>Halaman Pertemuan</strong>
              </div>
            </div>

            {/* Card 3: SectionList */}
            <div className="border border-slate-150 rounded-2xl p-5 space-y-3 bg-slate-50/50 hover:bg-white hover:shadow-xl hover:border-slate-200 transition-all">
              <div className="w-9 h-9 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-600">
                <Clock className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-sm text-slate-800">3. Komponen Inti SectionList</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Mirip dengan FlatList, namun dirancang khusus untuk membagi item menjadi kelompok bagian terpisah (sections) dengan sub-judul/header khusus di atas setiap kelompok data.
              </p>
              <p className="text-xs text-slate-500 leading-relaxed">
                Setiap section header sengaja diberi visual kontras tebal (menggunakan font tebal dan latar belakang gelap) untuk pemisahan navigasi harian yang sangat kentara.
              </p>
              <div className="text-[11px] font-semibold text-emerald-600 bg-emerald-50 p-2.5 rounded-lg border border-emerald-100">
                ⭐ Terimplementasi di: <strong>Halaman Jadwal Hari</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Class Assignment / Identity Footer */}
      <footer className="bg-slate-900 text-slate-400 py-8 px-6 border-t border-slate-800 text-xs mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="space-y-1">
            <p className="font-semibold text-slate-200">Sistem Jadwal Kuliah Mobile - SIADKAD</p>
            <p>Tugas Kuliah Pemrograman Perangkat Bergerak (React Native Expo)</p>
          </div>
          <div className="text-right md:text-right space-y-1">
            <p>Dosen Pengampu: <strong className="text-slate-200">Dr. Eng. Rian Hadi, M.T.</strong></p>
            <p>Expo Client Version Support: <span className="bg-slate-800 px-2 py-0.5 rounded text-indigo-300 font-mono">54.0.8</span></p>
          </div>
        </div>
      </footer>
    </div>
  );
}
