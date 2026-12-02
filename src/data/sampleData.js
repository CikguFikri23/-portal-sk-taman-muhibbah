```js
// ============================================================
// DATA CONTOH — Gantikan dengan data sebenar melalui Supabase
// JANGAN masukkan data peribadi murid sebenar di sini
// ============================================================

export const schoolInfo = {
  name: 'SK Taman Muhibbah',
  code: 'JBA8028',
  address: 'Jalan Jambu Air Saleng, Taman Muhibbah, 81400 Senai, Johor',
  phone: '07-6572851',
  fax: '07-6572852',
  email: 'jba8028@moe.gov.my',
  slogan: 'Berusaha, Berjaya, Berbakti',
  established: 1985,
  operatingHours: 'Isnin – Jumaat: 7:30 pagi – 1:30 petang',
  ppd: 'Pejabat Pendidikan Daerah Kulai',
};

export const stats = [
  { id: 1, label: 'Bilangan Murid',     value: 650,  suffix: '',  icon: 'users'      },
  { id: 2, label: 'Bilangan Guru',      value: 42,   suffix: '',  icon: 'teachers'   },
  { id: 3, label: 'Tahun Ditubuhkan',   value: 1985, suffix: '',  icon: 'established'},
  { id: 4, label: 'Anugerah Diterima',  value: 24,   suffix: '+', icon: 'awards'     },
];

export const news = [
  {
    id: 1,
    title: 'Majlis Anugerah Kecemerlangan Murid Tahun 2025',
    excerpt:
      'SK Taman Muhibbah menganjurkan Majlis Anugerah Kecemerlangan tahunan untuk menghargai pencapaian murid dalam bidang akademik dan kokurikulum.',
    date: '2025-07-15',
    category: 'Pengumuman',
    image: 'https://picsum.photos/seed/sktm-news1/600/400',
  },
  {
    id: 2,
    title: 'Pendaftaran Murid Tahun 1 Sesi 2026 Dibuka',
    excerpt:
      'Pendaftaran mu