import { assetUrl } from '../utils/assetUrl';

const projectImages = {
  'ai-assistant': [
    { src: assetUrl('assets/images/projects/ai-assistant/a.webp'), alt: 'AI Code Review Assistant — tampilan utama' },
    { src: assetUrl('assets/images/projects/ai-assistant/b.webp'), alt: 'AI Code Review Assistant — fitur interaksi' },
    { src: assetUrl('assets/images/projects/ai-assistant/c.webp'), alt: 'AI Code Review Assistant — output analisis' },
    { src: assetUrl('assets/images/projects/ai-assistant/d.webp'), alt: 'AI Code Review Assistant — dashboard' },
  ],
  'intelligent-search': [
    { src: assetUrl('assets/images/projects/intelligent-search/a.webp'), alt: 'Intelligent Search & Recommendation Engine — tampilan utama' },
    { src: assetUrl('assets/images/projects/intelligent-search/b.webp'), alt: 'Intelligent Search & Recommendation Engine — visualisasi hasil' },
    { src: assetUrl('assets/images/projects/intelligent-search/c.webp'), alt: 'Intelligent Search & Recommendation Engine — panel metrik' },
    { src: assetUrl('assets/images/projects/intelligent-search/d.webp'), alt: 'Intelligent Search & Recommendation Engine — konfigurasi' },
    { src: assetUrl('assets/images/projects/intelligent-search/e.webp'), alt: 'Intelligent Search & Recommendation Engine — laporan' },
    { src: assetUrl('assets/images/projects/intelligent-search/f.webp'), alt: 'Intelligent Search & Recommendation Engine — detail metrik' },
    { src: assetUrl('assets/images/projects/intelligent-search/g.webp'), alt: 'Intelligent Search & Recommendation Engine — ringkasan' },
  ],
};

const projects = [
  {
    id: 'ai-assistant',
    tags: ['Python', 'FastAPI', 'AI/LLM'],
    title: 'AI Code Review Assistant (v1.5)',
    desc: 'AI-powered code review dan automation dashboard yang mengintegrasikan Gemini 2.5 Flash dengan backend FastAPI untuk diagnosis kode secara otonom.',
    details: [
      'Diagnosis otomatis: security review, performance, code style, complexity',
      'AST Python untuk validasi sintaks lokal sebelum analisis AI',
      'Pipeline API & CORS aman untuk .py, .js, .jsx',
    ],
    metric: { value: '4', label: 'jenis review otomatis' },
    github: 'https://github.com/Bule2365/AI-code-review-assistant',
  },
  {
    id: 'intelligent-search',
    tags: ['Python', 'FastAPI', 'Machine Learning'],
    title: 'Intelligent Search & Recommendation Engine',
    desc: 'Search engine dan recommendation system e-commerce hybrid yang menggabungkan BM25, semantic search, dan collaborative filtering.',
    details: [
      'Hybrid search atasi vocabulary mismatch',
      'Cold start fallback tanpa error atau hasil kosong',
      '4 metode pencarian: BM25, semantic, collaborative filtering, dan rekomendasi',
    ],
    metric: { value: '4', label: 'metode pencarian' },
    github: 'https://github.com/Bule2365/intelligent-search-recommendation-engine',
  },
  {
    id: 'perpustakaan',
    tags: ['Laravel', 'PHP', 'SQL'],
    title: 'Sistem Manajemen Perpustakaan',
    desc: 'Proyek kuliah semester 2 untuk manajemen perpustakaan dengan pencarian buku, pengurangan stok otomatis saat peminjaman, dan pengingat email/WhatsApp.',
    details: [
      'Pencarian buku dalam katalog perpustakaan',
      'Pengurangan stok secara otomatis saat buku dipinjam',
      'Pengingat peminjaman melalui email dan WhatsApp',
    ],
  },
];

const caseStudies = [
  {
    id: 'its-tennis',
    title: 'Indonesian Tennis Society (ITS)',
    company: 'PT Prima Gemilang Futuristik',
    role: 'Full Stack Developer (Magang, Remote Fleksibel)',
    period: 'September 2026 – Sekarang',
    problem: 'Relasi data tidak sinkron, kolom tidak lengkap, data tidak tampil, dan ranking ditulis manual.',
    decision: [
      'Usul migrasi Firebase ke Supabase (PostgreSQL) yang disetujui tim.',
      'Usul pemindahan hosting Vercel ke Hostinger agar biaya lebih terkendali. (Hanya usulan.)',
    ],
    result: [
      'Skema 51 tabel direkayasa ulang dan relasi diperbaiki.',
      '40+ halaman untuk pemain, wasit, dan admin.',
      'ITS Ranking (match, win rate, poin, lose, medal) dari data database.',
      'Dashboard admin, pembayaran manual dengan unggah bukti, halaman wasit, dan live score publik.',
    ],
  },
];

const certificates = [
  {
    id: 1,
    title: 'AI for Work Productivity',
    issuer: 'MySkill',
    date: '2026-06-12',
    category: 'productivity',
    file: assetUrl('assets/certificates/Muhammad Daffa Aria Firmansyah E-Certificate SC AI for Work Productivity Juni 2026.pdf'),
  },
  {
    id: 2,
    title: 'Introduction to Information Security',
    issuer: 'Cyber Academy (Cyber Army Indonesia)',
    date: '2026-06-17',
    category: 'security',
    note: 'Diterbitkan atas nama panggilan saya, Bul Bul',
    file: assetUrl('assets/certificates/Certificate-of-Completion-Introduction-to-Information-Security.pdf'),
  },
  {
    id: 3,
    title: 'Microsoft Excel Basic',
    issuer: 'MySkill',
    date: '2026-06-03',
    category: 'office',
    file: assetUrl('assets/certificates/muhammad-daffa-aria-firmansyah_microsoft-excel-basic.pdf'),
  },
  {
    id: 4,
    title: 'Microsoft Word',
    issuer: 'MySkill',
    date: '2026-06-17',
    category: 'office',
    file: assetUrl('assets/certificates/muhammad-daffa-aria-firmansyah_microsoft-word.pdf'),
  },
];

const skills = {
  languages: ['JavaScript', 'PHP', 'SQL', 'Python (dasar)'],
  frameworks: ['Node.js', 'Next.js', 'Laravel'],
  databases: ['PostgreSQL', 'Supabase', 'MySQL', 'SQLite', 'desain skema'],
  tools: ['Git & GitHub', 'E2E testing', 'WSL', 'FastAPI (dasar)'],
};

const contactInfo = {
  email: 'ariadaffa127@gmail.com',
  phone: '+62 815-2365-1797',
  whatsapp: 'https://wa.me/6281523651797',
  location: 'Jakarta Selatan, Depok, dan sekitarnya',
  linkedin: 'https://linkedin.com/in/leaddaf',
  github: 'https://github.com/Bule2365',
};

const education = [
  {
    institution: 'Institut Bisnis dan Informatika Kosgoro 1957',
    degree: 'S1 Teknik Informatika',
    period: '2025 – Sekarang',
    note: 'IPK 3,64 (Semester 3). Penerima Beasiswa Prestasi (non-akademik) sebagai atlet pencak silat.',
  },
  {
    institution: 'Sekolah Menengah Kejuruan Informatika Utama',
    degree: 'Pengembangan Perangkat Lunak dan Gim',
    period: '2022 – 2025',
    note: 'Anggota OSIS',
  },
];

const experience = [
  {
    company: 'PT Prima Gemilang Futuristik',
    role: 'Full Stack Developer (Magang, Remote Fleksibel)',
    period: 'September 2026 – Sekarang',
    studiKasus: { label: 'Lihat studi kasus ITS', href: '#studi-kasus' },
    points: [
      'Mengusulkan migrasi Firebase ke Supabase (PostgreSQL) yang disetujui tim; merancang ulang skema dan merelasikan 51 tabel.',
      'Mengembangkan ITS Ranking, dashboard admin, pembayaran manual, halaman wasit, dan live score publik dari data database.',
    ],
  },
  {
    company: "Sanggar Seni Saung Dji'ih",
    role: 'Software Engineer & Pengembang Sistem (Proyek Internal)',
    period: 'Agustus 2026 – Sekarang',
    points: [
      'Merancang arsitektur dan menentukan tech stack untuk digitalisasi manajemen sanggar.',
      'Mengembangkan tampilan kalender kegiatan (tahap awal).',
    ],
  },
];

export { projectImages, projects, caseStudies, certificates, skills, contactInfo, education, experience };
