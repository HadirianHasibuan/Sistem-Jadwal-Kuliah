import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { STATIC_MATA_KULIAH, STATIC_PERTEMUAN, STATIC_JADWAL_SECTIONS } from '../data';
import { FlatList } from './FlatList';
import { SectionList } from './SectionList';
import { MataKuliah, Pertemuan } from '../types';
import { 
  Wifi, 
  Battery, 
  Search, 
  Filter, 
  Calendar, 
  BookOpen, 
  Users, 
  MapPin, 
  Clock, 
  Trash2, 
  RotateCcw,
  Sparkles,
  ChevronRight,
  X
} from 'lucide-react';

export default function MobileSimulator() {
  const [activeTab, setActiveTab] = useState<'ringkasan' | 'pertemuan' | 'jadwal'>('ringkasan');
  const [searchQuery, setSearchQuery] = useState('');
  const [pertemuanData, setPertemuanData] = useState<Pertemuan[]>(STATIC_PERTEMUAN);
  const [selectedCourse, setSelectedCourse] = useState<MataKuliah | null>(null);

  // Time stamp for simulator
  const currentTime = "08:18"; // Matches system date/time hour format

  // Handlers
  const handleClearPertemuan = () => {
    setPertemuanData([]);
  };

  const handleResetPertemuan = () => {
    setPertemuanData(STATIC_PERTEMUAN);
    setSearchQuery('');
  };

  // Filtered Pertemuan
  const filteredPertemuan = pertemuanData.filter(item => 
    item.namaMataKuliah.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.topik.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // ==========================================
  // RENDER SCREEN A: RINGKASAN MATA KULIAH (.map)
  // ==========================================
  const renderRingkasanScreen = () => {
    return (
      <div className="flex-1 flex flex-col overflow-y-auto px-4 py-4">
        <div className="mb-4">
          <h2 className="text-xl font-bold text-slate-800">Ringkasan Mata Kuliah</h2>
          <p className="text-xs text-slate-500">Mata kuliah yang diambil semester ini</p>
        </div>

        {/* .map() list rendering */}
        <div className="space-y-3">
          {STATIC_MATA_KULIAH.map((item) => (
            <motion.div
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              key={item.id} // Unique Key Requirement
              onClick={() => setSelectedCourse(item)}
              className="bg-white rounded-xl p-4 shadow-sm border border-slate-100 hover:border-blue-200 cursor-pointer transition-all flex flex-col relative overflow-hidden group"
            >
              <div className="absolute right-0 top-0 w-1.5 h-full bg-blue-500 rounded-r-xl" />
              
              <div className="flex justify-between items-center mb-2">
                <span className="text-[10px] font-bold uppercase tracking-wider bg-blue-50 text-blue-600 px-2 py-0.5 rounded-md">
                  {item.kode}
                </span>
                <span className="text-[10px] font-bold bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded-md">
                  {item.sks} SKS
                </span>
              </div>
              
              <h3 className="font-semibold text-sm text-slate-800 leading-snug mb-1.5 group-hover:text-blue-600 transition-colors">
                {item.nama}
              </h3>
              
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <Users className="w-3.5 h-3.5 text-slate-400" />
                <span className="truncate">{item.dosen}</span>
              </div>

              <div className="mt-2 pt-2 border-t border-slate-50 flex items-center justify-between text-[10px] text-slate-400">
                <span>Klik untuk detail silabus</span>
                <ChevronRight className="w-3 h-3 text-slate-300" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer info explaining map is used */}
        <div className="mt-6 p-3 bg-blue-50/50 border border-blue-100 rounded-xl text-[11px] text-blue-700 leading-relaxed">
          💡 <strong className="font-semibold">Teknik .map():</strong> Seluruh item di atas dirender langsung menggunakan perulangan <code className="bg-white px-1 py-0.5 rounded font-mono border border-blue-200">STATIC_MATA_KULIAH.map()</code> dengan atribut <code className="bg-white px-1 py-0.5 rounded font-mono border border-blue-200">key={"{"}item.id{"}"}</code> yang unik.
        </div>
      </div>
    );
  };

  // ==========================================
  // RENDER SCREEN B: DAFTAR PERTEMUAN (FlatList)
  // ==========================================
  
  // 1. keyExtractor
  const keyExtractorPertemuan = (item: Pertemuan) => item.id;

  // 2. ItemSeparatorComponent (Pemisah visual antar item)
  const ItemSeparatorComponent = () => (
    <div className="h-3 bg-transparent" />
  );

  // 3. ListHeaderComponent (Judul halaman di atas daftar)
  const ListHeaderComponent = () => (
    <div className="mb-4">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Daftar Pertemuan</h2>
          <p className="text-xs text-slate-500">Timeline tatap muka & materi kuliah</p>
        </div>
        
        {/* Controls inside header */}
        <div className="flex gap-1.5">
          {pertemuanData.length > 0 ? (
            <button
              onClick={handleClearPertemuan}
              className="p-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-lg transition-colors border border-rose-100"
              title="Kosongkan Data"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              onClick={handleResetPertemuan}
              className="p-1.5 bg-violet-50 hover:bg-violet-100 text-violet-600 rounded-lg transition-colors border border-violet-100 flex items-center gap-1 text-[10px] font-semibold"
            >
              <RotateCcw className="w-3 h-3" /> Reset
            </button>
          )}
        </div>
      </div>

      {/* Search Bar inside Header */}
      {pertemuanData.length > 0 && (
        <div className="relative mt-3">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 w-3.5 h-3.5" />
          <input
            type="text"
            placeholder="Cari topik atau nama matkul..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 bg-slate-100 hover:bg-slate-200/70 focus:bg-white text-xs text-slate-800 placeholder-slate-400 border border-transparent focus:border-violet-300 rounded-lg focus:outline-none transition-all"
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              <X className="w-3 h-3" />
            </button>
          )}
        </div>
      )}
    </div>
  );

  // 4. ListEmptyComponent (Muncul jika data kosong)
  const ListEmptyComponent = () => (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-xl p-8 border border-slate-100 text-center shadow-sm flex flex-col items-center justify-center my-6"
    >
      <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mb-3">
        <Filter className="w-6 h-6 text-slate-400" />
      </div>
      <h3 className="font-semibold text-sm text-slate-800">Data Tidak Ditemukan</h3>
      <p className="text-xs text-slate-400 max-w-[200px] mt-1">
        {searchQuery ? "Topik pencarian tidak cocok dengan materi manapun." : "Data pertemuan kosong setelah disimulasikan."}
      </p>
      
      <button
        onClick={handleResetPertemuan}
        className="mt-4 px-3 py-1.5 bg-violet-600 hover:bg-violet-700 text-white rounded-lg text-xs font-semibold shadow-sm transition-all flex items-center gap-1.5"
      >
        <RotateCcw className="w-3 h-3" />
        Pulihkan Data Asli
      </button>
    </motion.div>
  );

  // renderItem function
  const renderItemPertemuan = ({ item }: { item: Pertemuan; index: number }) => (
    <div className="bg-white border border-slate-100 shadow-sm rounded-xl p-3.5 flex flex-col relative overflow-hidden">
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-[10px] font-bold text-violet-600 bg-violet-50 px-2 py-0.5 rounded-md">
          Pertemuan {item.pertemuanKe}
        </span>
        <span className="text-[9px] text-slate-400 flex items-center gap-1">
          <Calendar className="w-3 h-3 text-slate-300" />
          {item.tanggal}
        </span>
      </div>
      <h4 className="font-bold text-xs text-slate-700 truncate mb-1">
        {item.namaMataKuliah}
      </h4>
      <p className="text-xs text-slate-600 font-medium line-clamp-2">
        📌 {item.topik}
      </p>
    </div>
  );

  const renderPertemuanScreen = () => {
    return (
      <div className="flex-1 flex flex-col overflow-y-auto px-4 py-4 bg-slate-50/50">
        <FlatList
          data={filteredPertemuan}
          renderItem={renderItemPertemuan}
          keyExtractor={keyExtractorPertemuan}
          ItemSeparatorComponent={ItemSeparatorComponent}
          ListHeaderComponent={ListHeaderComponent}
          ListEmptyComponent={ListEmptyComponent}
        />

        {/* Informational footer detailing FlatList Props */}
        <div className="mt-4 p-3 bg-violet-50/50 border border-violet-100 rounded-xl text-[11px] text-violet-700 leading-relaxed space-y-1">
          <div className="font-semibold flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-violet-500" />
            4 Props FlatList Teruji:
          </div>
          <ul className="list-disc list-inside space-y-0.5 text-[10px] text-violet-600 pl-1">
            <li><strong className="text-violet-800">keyExtractor:</strong> id unik tiap pertemuan.</li>
            <li><strong className="text-violet-800">ItemSeparatorComponent:</strong> sekat pembatas item.</li>
            <li><strong className="text-violet-800">ListHeaderComponent:</strong> judul & kolom pencarian.</li>
            <li><strong className="text-violet-800">ListEmptyComponent:</strong> klik tombol sampah di pojok kanan atas untuk uji coba state kosong!</li>
          </ul>
        </div>
      </div>
    );
  };

  // ==========================================
  // RENDER SCREEN C: JADWAL PER HARI (SectionList)
  // ==========================================
  
  // renderSectionHeader
  const renderSectionHeaderJadwal = ({ section }: { section: { title: string } }) => (
    <div className="bg-slate-800 text-slate-100 px-3.5 py-1.5 rounded-lg font-bold text-xs tracking-wider uppercase flex items-center justify-between mb-2 shadow-sm border border-slate-700 mt-4">
      <span>📅 {section.title}</span>
      <span className="text-[10px] bg-slate-700 text-slate-300 px-1.5 py-0.5 rounded font-medium">
        Hari Kuliah
      </span>
    </div>
  );

  // renderItem
  const renderItemJadwal = ({ item }: { item: any }) => (
    <div className="bg-white rounded-xl p-3.5 shadow-sm border border-slate-100 mb-2.5 flex flex-col relative overflow-hidden">
      <div className="absolute left-0 top-0 w-1 h-full bg-emerald-500 rounded-l-xl" />
      <div className="flex justify-between items-center mb-1.5 text-xs text-emerald-600 font-bold">
        <span className="flex items-center gap-1">
          <Clock className="w-3.5 h-3.5" />
          {item.jamMulai} - {item.jamSelesai}
        </span>
        <span className="flex items-center gap-1 text-slate-500 font-medium">
          <MapPin className="w-3 h-3 text-slate-400" />
          {item.ruangan}
        </span>
      </div>
      <h4 className="font-bold text-sm text-slate-800 mb-1 leading-snug">
        {item.namaMataKuliah}
      </h4>
      <p className="text-xs text-slate-500">
        👨‍🏫 {item.dosen}
      </p>
    </div>
  );

  const renderJadwalScreen = () => {
    return (
      <div className="flex-1 flex flex-col overflow-y-auto px-4 py-4 bg-slate-50/50">
        <div className="mb-2">
          <h2 className="text-xl font-bold text-slate-800">Jadwal per Hari</h2>
          <p className="text-xs text-slate-500">Urutan kuliah mingguan terorganisir</p>
        </div>

        <SectionList
          sections={STATIC_JADWAL_SECTIONS}
          keyExtractor={(item) => item.id}
          renderItem={renderItemJadwal}
          renderSectionHeader={renderSectionHeaderJadwal}
        />

        {/* SectionList explanation */}
        <div className="mt-4 p-3 bg-emerald-50/50 border border-emerald-100 rounded-xl text-[11px] text-emerald-700 leading-relaxed">
          🎯 <strong className="font-semibold">Teknik SectionList:</strong> Jadwal dikelompokkan berdasarkan hari kuliah. Visual header hari sengaja dibuat gelap tebal (<code className="bg-white px-1 py-0.5 rounded font-mono border border-emerald-200">bg-slate-800</code>) agar kontras dari item kuliah ber-border hijau.
        </div>
      </div>
    );
  };

  return (
    <div className="relative w-full max-w-[360px] h-[700px] bg-slate-950 rounded-[44px] p-3 shadow-2xl border-4 border-slate-800 flex flex-col mx-auto select-none">
      {/* Phone Notch & Ear Piece */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-950 rounded-b-xl z-50 flex items-center justify-center">
        <div className="w-12 h-1 bg-slate-800 rounded-full mb-1" />
        <div className="w-2.5 h-2.5 bg-slate-900 rounded-full mb-1 ml-3" />
      </div>

      {/* Internal Phone Screen Container */}
      <div className="flex-1 bg-[#F9FAFB] rounded-[36px] overflow-hidden flex flex-col relative border border-slate-900">
        {/* StatusBar */}
        <div className="h-10 bg-slate-950 text-white flex items-center justify-between px-6 text-xs font-semibold select-none">
          <span className="text-[11px] font-medium text-slate-300">{currentTime}</span>
          <div className="flex items-center gap-1.5 text-slate-300">
            <span className="text-[9px] bg-slate-800 px-1 rounded border border-slate-700 text-[10px] scale-90">Expo Go</span>
            <Wifi className="w-3.5 h-3.5" />
            <Battery className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* App Top Brand Header Bar */}
        <div className="h-12 bg-white border-b border-slate-100 flex items-center justify-between px-4 shrink-0">
          <div className="flex items-center gap-1.5">
            <div className="w-6 h-6 bg-blue-600 rounded-lg flex items-center justify-center text-white text-xs font-bold font-serif shadow-sm">
              S
            </div>
            <span className="font-extrabold text-xs text-slate-800 tracking-wide uppercase">SIADKAD Mobile</span>
          </div>
          <div className="flex items-center gap-1 bg-slate-100 px-2 py-0.5 rounded-full text-[9px] text-slate-500 font-semibold border border-slate-200">
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
            v54.0.8
          </div>
        </div>

        {/* Dynamic Display Screens */}
        <div className="flex-1 flex flex-col overflow-hidden relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.15 }}
              className="flex-1 flex flex-col overflow-hidden"
            >
              {activeTab === 'ringkasan' && renderRingkasanScreen()}
              {activeTab === 'pertemuan' && renderPertemuanScreen()}
              {activeTab === 'jadwal' && renderJadwalScreen()}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Tab Navigator Bottom (Mockup React Native TabBar) */}
        <div className="h-14 bg-white border-t border-slate-100 flex items-center justify-around px-2 py-1 shrink-0">
          <button
            onClick={() => setActiveTab('ringkasan')}
            className={`flex-1 flex flex-col items-center justify-center py-1 transition-all ${
              activeTab === 'ringkasan' ? 'text-blue-600 font-bold scale-105' : 'text-slate-400 font-medium'
            }`}
          >
            <BookOpen className="w-4 h-4 mb-0.5" />
            <span className="text-[9px]">.map()</span>
          </button>

          <button
            onClick={() => setActiveTab('pertemuan')}
            className={`flex-1 flex flex-col items-center justify-center py-1 transition-all ${
              activeTab === 'pertemuan' ? 'text-violet-600 font-bold scale-105' : 'text-slate-400 font-medium'
            }`}
          >
            <Calendar className="w-4 h-4 mb-0.5" />
            <span className="text-[9px]">FlatList</span>
          </button>

          <button
            onClick={() => setActiveTab('jadwal')}
            className={`flex-1 flex flex-col items-center justify-center py-1 transition-all ${
              activeTab === 'jadwal' ? 'text-emerald-600 font-bold scale-105' : 'text-slate-400 font-medium'
            }`}
          >
            <Clock className="w-4 h-4 mb-0.5" />
            <span className="text-[9px]">SectionList</span>
          </button>
        </div>
      </div>

      {/* Clickable Course Detail Drawer / Modal Overlay */}
      <AnimatePresence>
        {selectedCourse && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-slate-950/60 z-50 rounded-[38px] overflow-hidden flex items-end p-3"
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="w-full bg-white rounded-2xl p-4 flex flex-col shadow-2xl max-h-[85%]"
            >
              <div className="flex justify-between items-start mb-3">
                <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-md">
                  {selectedCourse.kode}
                </span>
                <button
                  onClick={() => setSelectedCourse(null)}
                  className="p-1 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <h3 className="font-bold text-base text-slate-800 leading-snug mb-3">
                {selectedCourse.nama}
              </h3>

              <div className="space-y-2.5 my-1 text-xs">
                <div className="flex items-center gap-2 text-slate-600 bg-slate-50 p-2 rounded-lg">
                  <Users className="w-4 h-4 text-slate-400" />
                  <div>
                    <p className="text-[10px] text-slate-400 font-medium leading-none">Dosen Pengampu</p>
                    <p className="font-semibold text-slate-700 mt-0.5">{selectedCourse.dosen}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-slate-600 bg-slate-50 p-2 rounded-lg">
                  <MapPin className="w-4 h-4 text-slate-400" />
                  <div>
                    <p className="text-[10px] text-slate-400 font-medium leading-none">Lokasi Ruangan</p>
                    <p className="font-semibold text-slate-700 mt-0.5">{selectedCourse.ruanganDefault || 'Lab Komputer 3'}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-slate-600 bg-slate-50 p-2 rounded-lg">
                  <Clock className="w-4 h-4 text-slate-400" />
                  <div>
                    <p className="text-[10px] text-slate-400 font-medium leading-none">Waktu Kuliah</p>
                    <p className="font-semibold text-slate-700 mt-0.5">{selectedCourse.waktuDefault || '08:00 - 10:30'}</p>
                  </div>
                </div>
              </div>

              <div className="mt-4 p-3 bg-blue-50 border border-blue-100 rounded-xl text-[11px] text-blue-700">
                ⭐ <strong className="font-semibold">Beban Mata Kuliah:</strong> Mata kuliah ini setara dengan {selectedCourse.sks} SKS, memerlukan minimal 3 jam perkuliahan mandiri per minggu.
              </div>

              <button
                onClick={() => setSelectedCourse(null)}
                className="mt-4 w-full py-2 bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold rounded-xl shadow-sm transition-all text-center"
              >
                Tutup Detail
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
