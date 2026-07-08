import { useState } from 'react';
import { Copy, Check, Code, BookOpen, Smartphone, Info } from 'lucide-react';

export default function CodeViewer() {
  const [copiedApp, setCopiedApp] = useState(false);
  const [copiedData, setCopiedData] = useState(false);
  const [activeTab, setActiveTab] = useState<'app' | 'data' | 'guides'>('app');

  const appCode = `import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  FlatList,
  SectionList,
  TouchableOpacity,
  StatusBar,
} from 'react-native';

// Import data statis
import { STATIC_MATA_KULIAH, STATIC_PERTEMUAN, STATIC_JADWAL_SECTIONS } from './data';

export default function App() {
  const [activeTab, setActiveTab] = useState('ringkasan'); // 'ringkasan' | 'pertemuan' | 'jadwal'
  const [pertemuanList, setPertemuanList] = useState(STATIC_PERTEMUAN);

  // ==========================================
  // SCREEN A: RINGKASAN MATA KULIAH (.map)
  // ==========================================
  const renderRingkasanScreen = () => {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Ringkasan Mata Kuliah</Text>
          <Text style={styles.headerSubtitle}>Semester Ganjil 2026/2027</Text>
        </View>
        
        {/* Implementasi rendering dengan .map() */}
        {STATIC_MATA_KULIAH.map((item) => (
          <View key={item.id} style={styles.cardRingkasan}>
            <View style={styles.cardHeader}>
              <Text style={styles.subjectKode}>{item.kode}</Text>
              <View style={styles.sksBadge}>
                <Text style={styles.sksText}>{item.sks} SKS</Text>
              </View>
            </View>
            <Text style={styles.subjectNama}>{item.nama}</Text>
            <Text style={styles.lecturerName}>👨‍🏫 {item.dosen}</Text>
          </View>
        ))}
      </View>
    );
  };

  // ==========================================
  // SCREEN B: DAFTAR PERTEMUAN (FlatList)
  // ==========================================
  
  // 1. keyExtractor prop function
  const keyExtractorPertemuan = (item) => item.id;

  // 2. ItemSeparatorComponent prop function
  const renderSeparatorPertemuan = () => <View style={styles.separator} />;

  // 3. ListHeaderComponent prop function
  const renderHeaderPertemuan = () => (
    <View style={styles.listHeader}>
      <Text style={styles.listHeaderTitle}>Timeline Pertemuan Kuliah</Text>
      <Text style={styles.listHeaderDesc}>Rencana materi perkuliahan tatap muka</Text>
      
      {/* Tombol interaktif untuk demonstrasi ListEmptyComponent */}
      <View style={styles.demoRow}>
        <TouchableOpacity 
          style={styles.demoButtonOutline} 
          onPress={() => setPertemuanList(pertemuanList.length > 0 ? [] : STATIC_PERTEMUAN)}
        >
          <Text style={styles.demoButtonText}>
            {pertemuanList.length > 0 ? "Simulasi List Kosong" : "Reset Data Pertemuan"}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  // 4. ListEmptyComponent prop function
  const renderEmptyPertemuan = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyIcon}>📭</Text>
      <Text style={styles.emptyText}>Tidak ada data pertemuan tersedia.</Text>
      <Text style={styles.emptySubtext}>Coba tekan tombol reset di atas untuk mengembalikan data.</Text>
    </View>
  );

  // render item for FlatList
  const renderItemPertemuan = ({ item }) => (
    <View style={styles.cardPertemuan}>
      <View style={styles.pertemuanBadge}>
        <Text style={styles.pertemuanBadgeText}>Pertemuan {item.pertemuanKe}</Text>
      </View>
      <Text style={styles.pertemuanSubject}>{item.namaMataKuliah}</Text>
      <Text style={styles.pertemuanTopic}>📌 {item.topik}</Text>
      <Text style={styles.pertemuanDate}>📅 {item.tanggal}</Text>
    </View>
  );

  const renderPertemuanScreen = () => {
    return (
      <SafeAreaView style={styles.container}>
        <FlatList
          data={pertemuanList}
          renderItem={renderItemPertemuan}
          keyExtractor={keyExtractorPertemuan}
          ItemSeparatorComponent={renderSeparatorPertemuan}
          ListHeaderComponent={renderHeaderPertemuan}
          ListEmptyComponent={renderEmptyPertemuan}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      </SafeAreaView>
    );
  };

  // ==========================================
  // SCREEN C: JADWAL PER HARI (SectionList)
  // ==========================================
  
  // Section Header render (Visual Header ber-gaya beda)
  const renderSectionHeaderJadwal = ({ section: { title } }) => (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionHeaderTitle}>{title.toUpperCase()}</Text>
    </View>
  );

  // Item render
  const renderItemJadwal = ({ item }) => (
    <View style={styles.cardJadwal}>
      <View style={styles.jadwalTimeRow}>
        <Text style={styles.jadwalTime}>⏰ {item.jamMulai} - {item.jamSelesai}</Text>
        <Text style={styles.jadwalRoom}>📍 {item.ruangan}</Text>
      </View>
      <Text style={styles.jadwalSubject}>{item.namaMataKuliah}</Text>
      <Text style={styles.jadwalLecturer}>👨‍🏫 {item.dosen}</Text>
    </View>
  );

  const renderJadwalScreen = () => {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Jadwal Kuliah</Text>
          <Text style={styles.headerSubtitle}>Dikelompokkan Berdasarkan Hari</Text>
        </View>
        <SectionList
          sections={STATIC_JADWAL_SECTIONS}
          keyExtractor={(item) => item.id}
          renderItem={renderItemJadwal}
          renderSectionHeader={renderSectionHeaderJadwal}
          contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 20 }}
        />
      </SafeAreaView>
    );
  };

  // Navigasi Utama
  return (
    <View style={styles.appContainer}>
      <StatusBar barStyle="light-content" />
      
      {/* Konten Utama Layar Aktif */}
      <View style={styles.mainContent}>
        {activeTab === 'ringkasan' && renderRingkasanScreen()}
        {activeTab === 'pertemuan' && renderPertemuanScreen()}
        {activeTab === 'jadwal' && renderJadwalScreen()}
      </View>

      {/* Tab Navigation Menu */}
      <View style={styles.tabBar}>
        <TouchableOpacity 
          style={[styles.tabItem, activeTab === 'ringkasan' && styles.tabActive]} 
          onPress={() => setActiveTab('ringkasan')}
        >
          <Text style={[styles.tabText, activeTab === 'ringkasan' && styles.tabTextActive]}>
            Map()
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.tabItem, activeTab === 'pertemuan' && styles.tabActive]} 
          onPress={() => setActiveTab('pertemuan')}
        >
          <Text style={[styles.tabText, activeTab === 'pertemuan' && styles.tabTextActive]}>
            FlatList
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.tabItem, activeTab === 'jadwal' && styles.tabActive]} 
          onPress={() => setActiveTab('jadwal')}
        >
          <Text style={[styles.tabText, activeTab === 'jadwal' && styles.tabTextActive]}>
            SectionList
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  mainContent: {
    flex: 1,
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  header: {
    marginBottom: 16,
    paddingVertical: 8,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
  },
  // Ringkasan Screen styles
  cardRingkasan: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
    borderLeftWidth: 5,
    borderLeftColor: '#3B82F6',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  subjectKode: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#3B82F6',
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  sksBadge: {
    backgroundColor: '#10B981',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  sksText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  subjectNama: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 6,
  },
  lecturerName: {
    fontSize: 13,
    color: '#4B5563',
  },
  // FlatList Screen styles
  listHeader: {
    paddingVertical: 16,
    marginBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  listHeaderTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#111827',
  },
  listHeaderDesc: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 2,
  },
  cardPertemuan: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 10,
  },
  pertemuanBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#8B5CF6',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    marginBottom: 8,
  },
  pertemuanBadgeText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  pertemuanSubject: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  pertemuanTopic: {
    fontSize: 13,
    color: '#4B5563',
    marginBottom: 4,
  },
  pertemuanDate: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  separator: {
    height: 12,
    backgroundColor: 'transparent',
  },
  emptyContainer: {
    padding: 32,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginTop: 24,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#374151',
    textAlign: 'center',
  },
  emptySubtext: {
    fontSize: 12,
    color: '#9CA3AF',
    textAlign: 'center',
    marginTop: 4,
  },
  demoRow: {
    marginTop: 12,
  },
  demoButtonOutline: {
    borderWidth: 1,
    borderColor: '#8B5CF6',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
    alignSelf: 'flex-start',
    backgroundColor: '#F5F3FF',
  },
  demoButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#8B5CF6',
  },
  // SectionList Screen styles
  sectionHeader: {
    backgroundColor: '#1E293B',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    marginTop: 16,
    marginBottom: 8,
  },
  sectionHeaderTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#F8FAFC',
    letterSpacing: 1,
  },
  cardJadwal: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 14,
    marginBottom: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#10B981',
  },
  jadwalTimeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  jadwalTime: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#10B981',
  },
  jadwalRoom: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
  },
  jadwalSubject: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  jadwalLecturer: {
    fontSize: 13,
    color: '#4B5563',
  },
  // Tab Bar styles
  tabBar: {
    flexDirection: 'row',
    height: 60,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
  },
  tabActive: {
    backgroundColor: '#F9FAFB',
    borderTopWidth: 2,
    borderTopColor: '#3B82F6',
  },
  tabText: {
    fontSize: 12,
    color: '#9CA3AF',
    fontWeight: '600',
  },
  tabTextActive: {
    color: '#3B82F6',
    fontWeight: 'bold',
  },
});`;

  const dataCode = `export const STATIC_MATA_KULIAH = [
  {
    id: 'MK001',
    kode: 'IF-301',
    nama: 'Pemrograman Mobile (React Native)',
    sks: 3,
    dosen: 'Dr. Eng. Rian Hadi, M.T.',
  },
  {
    id: 'MK002',
    kode: 'IF-302',
    nama: 'Rekayasa Perangkat Lunak',
    sks: 3,
    dosen: 'Prof. Budi Santoso, Ph.D.',
  },
  {
    id: 'MK003',
    kode: 'IF-303',
    nama: 'Desain Antarmuka Pengguna (UI/UX)',
    sks: 2,
    dosen: 'Ibu Amrina Rosada, M.Ds.',
  },
  {
    id: 'MK004',
    kode: 'IF-304',
    nama: 'Basis Data Terdistribusi',
    sks: 3,
    dosen: 'Pak Adi Wijaya, M.Kom.',
  },
  {
    id: 'MK005',
    kode: 'IF-305',
    nama: 'Kecerdasan Buatan (AI)',
    sks: 3,
    dosen: 'Dr. Indah Permata, M.Sc.',
  },
];

export const STATIC_PERTEMUAN = [
  {
    id: 'P01',
    namaMataKuliah: 'Pemrograman Mobile (React Native)',
    pertemuanKe: 1,
    topik: 'Pengenalan React Native & Setup Lingkungan Kerja (Expo)',
    tanggal: '08 September 2026',
  },
  {
    id: 'P02',
    namaMataKuliah: 'Pemrograman Mobile (React Native)',
    pertemuanKe: 2,
    topik: 'Dasar-Dasar Komponen & JSX di React Native',
    tanggal: '15 September 2026',
  },
  {
    id: 'P03',
    namaMataKuliah: 'Pemrograman Mobile (React Native)',
    pertemuanKe: 3,
    topik: 'Teknik Rendering List: Menggunakan .map()',
    tanggal: '22 September 2026',
  },
  {
    id: 'P04',
    namaMataKuliah: 'Pemrograman Mobile (React Native)',
    pertemuanKe: 4,
    topik: 'Rendering List dengan Performa Tinggi: FlatList',
    tanggal: '29 September 2026',
  },
  {
    id: 'P05',
    namaMataKuliah: 'Pemrograman Mobile (React Native)',
    pertemuanKe: 5,
    topik: 'Pengelompokan Data List: SectionList',
    tanggal: '06 Oktober 2026',
  },
  {
    id: 'P06',
    namaMataKuliah: 'Rekayasa Perangkat Lunak',
    pertemuanKe: 1,
    topik: 'Pengantar Rekayasa Perangkat Lunak & SDLC',
    tanggal: '09 September 2026',
  },
  {
    id: 'P07',
    namaMataKuliah: 'Rekayasa Perangkat Lunak',
    pertemuanKe: 2,
    topik: 'Analisis Kebutuhan Sistem & Pembuatan SRS',
    tanggal: '16 September 2026',
  },
  {
    id: 'P08',
    namaMataKuliah: 'Desain Antarmuka Pengguna (UI/UX)',
    pertemuanKe: 1,
    topik: 'Prinsip Dasar Desain UI/UX & Human-Centered Design',
    tanggal: '10 September 2026',
  },
  {
    id: 'P09',
    namaMataKuliah: 'Desain Antarmuka Pengguna (UI/UX)',
    pertemuanKe: 2,
    topik: 'Wireframing & Prototyping menggunakan Figma',
    tanggal: '17 September 2026',
  },
  {
    id: 'P10',
    namaMataKuliah: 'Basis Data Terdistribusi',
    pertemuanKe: 1,
    topik: 'Arsitektur Basis Data Terdistribusi & Replikasi',
    tanggal: '11 September 2026',
  },
];

export const STATIC_JADWAL_SECTIONS = [
  {
    title: 'Senin',
    data: [
      {
        id: 'J01',
        namaMataKuliah: 'Pemrograman Mobile (React Native)',
        ruangan: 'Lab Komputer 3',
        jamMulai: '08:00',
        jamSelesai: '10:30',
        dosen: 'Dr. Eng. Rian Hadi, M.T.',
      },
      {
        id: 'J02',
        namaMataKuliah: 'Rekayasa Perangkat Lunak',
        ruangan: 'Ruang Aula 102',
        jamMulai: '10:45',
        jamSelesai: '13:15',
        dosen: 'Prof. Budi Santoso, Ph.D.',
      },
    ],
  },
  {
    title: 'Selasa',
    data: [
      {
        id: 'J03',
        namaMataKuliah: 'Desain Antarmuka Pengguna (UI/UX)',
        ruangan: 'Studio Desain Kreatif',
        jamMulai: '14:00',
        jamSelesai: '15:40',
        dosen: 'Ibu Amrina Rosada, M.Ds.',
      },
    ],
  },
  {
    title: 'Rabu',
    data: [
      {
        id: 'J04',
        namaMataKuliah: 'Basis Data Terdistribusi',
        ruangan: 'Lab Basis Data',
        jamMulai: '08:00',
        jamSelesai: '10:30',
        dosen: 'Pak Adi Wijaya, M.Kom.',
      },
    ],
  },
  {
    title: 'Kamis',
    data: [
      {
        id: 'J05',
        namaMataKuliah: 'Kecerdasan Buatan (AI)',
        ruangan: 'Ruang Teori 401',
        jamMulai: '13:00',
        jamSelesai: '15:30',
        dosen: 'Dr. Indah Permata, M.Sc.',
      },
    ],
  },
];`;

  const handleCopy = (text: string, type: 'app' | 'data') => {
    navigator.clipboard.writeText(text);
    if (type === 'app') {
      setCopiedApp(true);
      setTimeout(() => setCopiedApp(false), 2000);
    } else {
      setCopiedData(true);
      setTimeout(() => setCopiedData(false), 2000);
    }
  };

  return (
    <div className="bg-slate-900 text-slate-100 rounded-2xl border border-slate-800 shadow-2xl flex flex-col h-[700px] overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/40">
        <div className="flex items-center gap-2">
          <Code className="text-violet-400 w-5 h-5" />
          <div>
            <h3 className="font-semibold text-sm">Kode Sumber React Native (Expo)</h3>
            <p className="text-xs text-slate-400">Siap disalin untuk tugas kuliah Anda</p>
          </div>
        </div>
        <div className="flex bg-slate-800 p-1 rounded-lg">
          <button
            onClick={() => setActiveTab('app')}
            className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
              activeTab === 'app' ? 'bg-violet-600 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            App.js
          </button>
          <button
            onClick={() => setActiveTab('data')}
            className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
              activeTab === 'data' ? 'bg-violet-600 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            data.js
          </button>
          <button
            onClick={() => setActiveTab('guides')}
            className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
              activeTab === 'guides' ? 'bg-violet-600 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <span className="flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5" /> Panduan
            </span>
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-4 font-mono text-xs leading-relaxed select-text">
        {activeTab === 'app' && (
          <div className="relative">
            <button
              onClick={() => handleCopy(appCode, 'app')}
              className="absolute right-2 top-2 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all text-xs z-10 font-sans border border-slate-700"
            >
              {copiedApp ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400 font-medium">Tersalin!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Salin Kode App.js</span>
                </>
              )}
            </button>
            <pre className="p-4 rounded-xl bg-slate-950 overflow-x-auto text-violet-300">
              {appCode}
            </pre>
          </div>
        )}

        {activeTab === 'data' && (
          <div className="relative">
            <button
              onClick={() => handleCopy(dataCode, 'data')}
              className="absolute right-2 top-2 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all text-xs z-10 font-sans border border-slate-700"
            >
              {copiedData ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400 font-medium">Tersalin!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Salin Kode data.js</span>
                </>
              )}
            </button>
            <pre className="p-4 rounded-xl bg-slate-950 overflow-x-auto text-teal-300">
              {dataCode}
            </pre>
          </div>
        )}

        {activeTab === 'guides' && (
          <div className="font-sans text-sm text-slate-300 space-y-5 p-2">
            <div className="bg-slate-950/50 border border-slate-800 rounded-xl p-4 space-y-3">
              <h4 className="font-semibold text-white flex items-center gap-2 text-base">
                <Smartphone className="text-violet-400 w-5 h-5" />
                Dukungan Expo Go Client v54.0.8
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Kode yang kami sediakan di atas sepenuhnya kompatibel dengan **Expo SDK 54** yang berjalan di HP Anda dengan versi client **54.0.8**. Semua library yang digunakan adalah library bawaan <code className="bg-slate-800 px-1 py-0.5 rounded text-violet-300 font-mono text-[11px]">react-native</code> inti tanpa dependensi pihak ketiga yang berat untuk menjamin langsung jalan saat di-load via Expo.
              </p>
            </div>

            <div className="space-y-3">
              <h4 className="font-semibold text-white text-base">📋 Poin Penilaian yang Telah Dipenuhi:</h4>
              
              <div className="space-y-4">
                <div className="border-l-4 border-blue-500 pl-3">
                  <h5 className="font-semibold text-sm text-blue-300">1. Halaman Ringkasan dengan .map()</h5>
                  <p className="text-xs text-slate-400 mt-1">
                    Dirender dari array statis <code className="text-slate-300 font-mono text-[11px]">STATIC_MATA_KULIAH</code>. Wajib memiliki key unik (<code className="text-violet-300 font-mono text-[11px]">key={"{"}item.id{"}"}</code>) dan menampilkan nama matkul, kode, jumlah SKS, dan nama dosen pengampu.
                  </p>
                </div>

                <div className="border-l-4 border-violet-500 pl-3">
                  <h5 className="font-semibold text-sm text-violet-300">2. Halaman Daftar Pertemuan dengan FlatList</h5>
                  <p className="text-xs text-slate-400 mt-1">
                    Menampilkan timeline pertemuan perkuliahan minimal 10 item dengan 4 props wajib:
                  </p>
                  <ul className="list-disc list-inside text-xs text-slate-400 pl-2 mt-1 space-y-1">
                    <li><strong className="text-slate-200">keyExtractor:</strong> Mengembalikan id unik per item.</li>
                    <li><strong className="text-slate-200">ItemSeparatorComponent:</strong> Menampilkan sekat visual yang rapi antar baris.</li>
                    <li><strong className="text-slate-200">ListHeaderComponent:</strong> Berisi judul halaman di atas daftar scrollable.</li>
                    <li><strong className="text-slate-200">ListEmptyComponent:</strong> Tampilan ramah pengguna saat data dikosongkan.</li>
                  </ul>
                </div>

                <div className="border-l-4 border-emerald-500 pl-3">
                  <h5 className="font-semibold text-sm text-emerald-300">3. Halaman Jadwal per Hari dengan SectionList</h5>
                  <p className="text-xs text-slate-400 mt-1">
                    Menampilkan jadwal dikelompokkan per Hari (Senin, Selasa, dll). Bagian Section Header dibuat dengan visual berbeda yang tebal gelap sehingga hari terlihat jelas dan kontras dibanding baris mata kuliah.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-amber-950/20 border border-amber-800/30 rounded-xl p-4 flex items-start gap-3">
              <Info className="text-amber-400 w-5 h-5 shrink-0 mt-0.5" />
              <div>
                <h5 className="font-semibold text-amber-300 text-xs">Cara Menjalankan di Expo Go Anda:</h5>
                <ol className="list-decimal list-inside text-xs text-slate-400 mt-1 space-y-1">
                  <li>Buat folder baru di komputer, jalankan <code className="bg-slate-800 px-1 py-0.5 rounded text-amber-200 font-mono">npx create-expo-app@latest -t expo-template-blank</code></li>
                  <li>Pastikan konfigurasi SDK sesuai versi 54 di <code className="bg-slate-800 px-1 py-0.5 rounded text-amber-200 font-mono">package.json</code></li>
                  <li>Buat file <code className="bg-slate-800 px-1 py-0.5 rounded text-amber-200 font-mono">data.js</code> dan paste kode tab kedua</li>
                  <li>Buka <code className="bg-slate-800 px-1 py-0.5 rounded text-amber-200 font-mono">App.js</code>, hapus isinya dan paste kode tab pertama</li>
                  <li>Jalankan <code className="bg-slate-800 px-1 py-0.5 rounded text-amber-200 font-mono">npx expo start</code> dan scan QR Code melalui aplikasi Expo Go di smartphone Anda!</li>
                </ol>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
