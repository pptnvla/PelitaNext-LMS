/**
 * PelitaNext LMS (v3.0 Cyber-Edition)
 * Universitas Pelita Bangsa (UPB) Cikarang
 * Shared Core System & State Management
 * 
 * Original Creator & Watermark: Puput Novela (NIM: 312410470)
 * S1 Teknik Informatika - Semester 5
 */

// =============================================================================
// 1. DATA REPOSITORY (CENTRALIZED STORE)
// =============================================================================

const PELITA_STORE = {
  // Profil Mahasiswa
  students: {
    puput: {
      id: 'puput',
      name: 'Puput Novela',
      nim: '312410470',
      prodi: 'Teknik Informatika (S1)',
      fakultas: 'Fakultas Teknik',
      kampus: 'Universitas Pelita Bangsa - Kampus Cikarang',
      kelas: 'TI.22.C.5',
      semester: 5,
      ipk: '3.92',
      predikat: 'Dengan Pujian (Cumlaude)',
      sksTotal: 114,
      sksSemester: 22,
      avatar: 'assets/puput-novela.jpeg',
      email: 'puput.novela@mhs.pelitabangsa.ac.id',
      status: 'Aktif - Penerima Beasiswa Prestasi',
      roleBadge: 'Mahasiswi Berprestasi',
      attendancePercent: 96,
      tasksPending: 2,
      khs: [
        { code: 'TI-501', title: 'Pemrograman Visual Desktop', sks: 3, grade: 'A', point: '4.00', lecturer: 'Dr. Ir. Hendra Wijaya, M.T.' },
        { code: 'TI-502', title: 'Kecerdasan Buatan & Machine Learning', sks: 3, grade: 'A', point: '4.00', lecturer: 'Prof. Siti Aminah, Ph.D.' },
        { code: 'TI-503', title: 'Pemrograman Web Berbasis Komponen', sks: 3, grade: 'A-', point: '3.75', lecturer: 'Ahmad Fauzi, M.Kom.' },
        { code: 'TI-504', title: 'Rekayasa Perangkat Lunak & Agile', sks: 3, grade: 'A', point: '4.00', lecturer: 'Dr. Rina Wulandari, M.Cs.' },
        { code: 'DK-505', title: 'UI/UX & Interaksi Manusia Komputer', sks: 2, grade: 'A', point: '4.00', lecturer: 'Bambang Pratama, M.Ds.' },
        { code: 'MB-506', title: 'Technopreneurship & Inovasi Bisnis', sks: 2, grade: 'A-', point: '3.75', lecturer: 'Dra. Endang Lestari, M.M.' },
        { code: 'MK-507', title: 'Metodologi Penelitian & Penulisan Ilmiah', sks: 2, grade: 'A', point: '4.00', lecturer: 'Dr. Supriyadi, M.Pd.' }
      ]
    },
    hyunsuk: {
      id: 'hyunsuk',
      name: 'Choi Hyunsuk (Treasure)',
      nim: '312410499',
      prodi: 'Teknik Informatika (S1 - International Exchange)',
      fakultas: 'Fakultas Teknik',
      kampus: 'Universitas Pelita Bangsa - Global Exchange Program',
      kelas: 'TI.22.INT.1',
      semester: 5,
      ipk: '3.88',
      predikat: 'Sangat Memuaskan',
      sksTotal: 110,
      sksSemester: 22,
      avatar: 'assets/hyunsuk-treasure.jpg',
      email: 'hyunsuk.c@mhs.pelitabangsa.ac.id',
      status: 'Aktif - International Scholar Exchange',
      roleBadge: 'Global Exchange Student (TREASURE)',
      attendancePercent: 92,
      tasksPending: 3,
      khs: [
        { code: 'TI-501', title: 'Pemrograman Visual Desktop', sks: 3, grade: 'A', point: '4.00', lecturer: 'Dr. Ir. Hendra Wijaya, M.T.' },
        { code: 'TI-502', title: 'Kecerdasan Buatan & Machine Learning', sks: 3, grade: 'A-', point: '3.75', lecturer: 'Prof. Siti Aminah, Ph.D.' },
        { code: 'TI-503', title: 'Pemrograman Web Berbasis Komponen', sks: 3, grade: 'A', point: '4.00', lecturer: 'Ahmad Fauzi, M.Kom.' },
        { code: 'TI-504', title: 'Rekayasa Perangkat Lunak & Agile', sks: 3, grade: 'A-', point: '3.75', lecturer: 'Dr. Rina Wulandari, M.Cs.' },
        { code: 'DK-505', title: 'UI/UX & Interaksi Manusia Komputer', sks: 2, grade: 'A', point: '4.00', lecturer: 'Bambang Pratama, M.Ds.' },
        { code: 'MB-506', title: 'Technopreneurship & Inovasi Bisnis', sks: 2, grade: 'A', point: '4.00', lecturer: 'Dra. Endang Lestari, M.M.' },
        { code: 'MK-507', title: 'Metodologi Penelitian & Penulisan Ilmiah', sks: 2, grade: 'A', point: '4.00', lecturer: 'Dr. Supriyadi, M.Pd.' }
      ]
    }
  },

  // Daftar Mata Kuliah Lengkap
  courses: [
    {
      id: 'course-1',
      code: 'TI-501',
      title: 'Pemrograman Visual Desktop',
      category: 'ti',
      categoryLabel: 'Teknik Informatika UPB',
      sks: 3,
      semester: 5,
      room: 'Lab Komputer 3 - Gedung B Lt. 2',
      schedule: 'Senin, 08:00 - 10:30 WIB',
      lecturer: {
        name: 'Dr. Ir. Hendra Wijaya, M.T.',
        title: 'Lektor Kepala - Lab Rekayasa Perangkat Lunak UPB',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
        email: 'hendra.wijaya@pelitabangsa.ac.id'
      },
      description: 'Mata kuliah terapan merancang antarmuka grafis desktop modern, integrasi GUI dengan basis data MySQL/PostgreSQL, multithreading, dan arsitektur aplikasi berbasis event-driven.',
      progress: 75,
      completedMeetings: 12,
      totalMeetings: 16,
      syllabus: [
        { meeting: 1, title: 'Pengenalan Arsitektur Visual Desktop & GUI Framework', status: 'completed' },
        { meeting: 2, title: 'Komponen Form, Event Handling, dan Layout Manager', status: 'completed' },
        { meeting: 3, title: 'Desain Antarmuka Pengguna Responsif & Modern UI', status: 'completed' },
        { meeting: 4, title: 'Konektivitas Basis Data Relasional (CRUD)', status: 'completed' },
        { meeting: 5, title: 'Validasi Input, Error Handling & Data Binding', status: 'completed' },
        { meeting: 6, title: 'Reporting & Export Data (PDF/Excel)', status: 'completed' },
        { meeting: 7, title: 'Ujian Tengah Semester (UTS) - Mini Project UI', status: 'completed' },
        { meeting: 8, title: 'Integrasi REST API ke Desktop Client', status: 'completed' },
        { meeting: 9, title: 'Multithreading & Background Worker Processing', status: 'completed' },
        { meeting: 10, title: 'Keamanan Aplikasi Desktop & Enkripsi Data', status: 'completed' },
        { meeting: 11, title: 'Packaging, Setup Installer & Distribution', status: 'completed' },
        { meeting: 12, title: 'Implementasi Modern Theme (Dark/Light Mode) & Glassmorphism', status: 'completed' },
        { meeting: 13, title: 'Testing GUI & Automated Unit Testing', status: 'current' },
        { meeting: 14, title: 'Review Desain Proyek Akhir Kelompok', status: 'locked' },
        { meeting: 15, title: 'Presentasi & Demo Proyek Desktop LMS Pelita Bangsa', status: 'locked' },
        { meeting: 16, title: 'Ujian Akhir Semester (UAS) - Submission & Evaluasi', status: 'locked' }
      ]
    },
    {
      id: 'course-2',
      code: 'TI-502',
      title: 'Kecerdasan Buatan & Machine Learning',
      category: 'ti',
      categoryLabel: 'Teknik Informatika UPB',
      sks: 3,
      semester: 5,
      room: 'Ruang Teori 402 - Gedung A Lt. 4',
      schedule: 'Selasa, 10:45 - 13:15 WIB',
      lecturer: {
        name: 'Prof. Siti Aminah, Ph.D.',
        title: 'Guru Besar Artificial Intelligence UPB',
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&auto=format&fit=crop&q=80',
        email: 'siti.aminah@pelitabangsa.ac.id'
      },
      description: 'Konsep dasar algoritma pencarian kecerdasan buatan, supervised & unsupervised machine learning, deep learning, dan implementasi model klasifikasi data.',
      progress: 60,
      completedMeetings: 9,
      totalMeetings: 16,
      syllabus: [
        { meeting: 1, title: 'Pengantar Artificial Intelligence & Perkembangan Terkini', status: 'completed' },
        { meeting: 2, title: 'Algoritma Pencarian Heuristik (A*, Greedy Best-First)', status: 'completed' },
        { meeting: 3, title: 'Representasi Pengetahuan & Sistem Pakar', status: 'completed' },
        { meeting: 4, title: 'Dasar Matematika Machine Learning (Linear Algebra & Probabilitas)', status: 'completed' },
        { meeting: 5, title: 'Regresi Linier & Logistik dengan Scikit-Learn', status: 'completed' },
        { meeting: 6, title: 'Decision Trees, Random Forest & Ensembles', status: 'completed' },
        { meeting: 7, title: 'UTS - Implementasi Model Klasifikasi Data Kampus', status: 'completed' },
        { meeting: 8, title: 'Support Vector Machine (SVM) & Kernel Tricks', status: 'completed' },
        { meeting: 9, title: 'Clustering (K-Means, DBSCAN) & Segmentasi Data', status: 'completed' },
        { meeting: 10, title: 'Pengenalan Jaringan Syaraf Tiruan (Neural Network)', status: 'current' },
        { meeting: 11, title: 'Convolutional Neural Network (CNN) untuk Penglihatan Komputer', status: 'locked' },
        { meeting: 12, title: 'Natural Language Processing (NLP) & Analisis Sentimen', status: 'locked' },
        { meeting: 13, title: 'Large Language Models (LLM) & Fine-tuning Praktis', status: 'locked' },
        { meeting: 14, title: 'Etika AI & Regulasi Penggunaan Model', status: 'locked' },
        { meeting: 15, title: 'Penyusunan Paper Riset AI Terapan', status: 'locked' },
        { meeting: 16, title: 'UAS - Sidang Proyek Model AI Cerdas', status: 'locked' }
      ]
    },
    {
      id: 'course-3',
      code: 'TI-503',
      title: 'Pemrograman Web Berbasis Komponen',
      category: 'ti',
      categoryLabel: 'Teknik Informatika UPB',
      sks: 3,
      semester: 5,
      room: 'Lab Komputer 2 - Gedung B Lt. 2',
      schedule: 'Rabu, 13:30 - 16:00 WIB',
      lecturer: {
        name: 'Ahmad Fauzi, M.Kom.',
        title: 'Koordinator Web Technologies UPB',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
        email: 'ahmad.fauzi@pelitabangsa.ac.id'
      },
      description: 'Pengembangan aplikasi web modern berskala besar menggunakan arsitektur komponen, state management reaktif, SSR, dan integrasi API microservices.',
      progress: 80,
      completedMeetings: 13,
      totalMeetings: 16,
      syllabus: [
        { meeting: 1, title: 'Evolusi Web & Paradigma Komponen', status: 'completed' },
        { meeting: 2, title: 'Modern JavaScript (ES6+) & DOM Virtual', status: 'completed' },
        { meeting: 3, title: 'State Management & Reaktivitas Data', status: 'completed' },
        { meeting: 4, title: 'Routing, Navigasi & Code Splitting', status: 'completed' },
        { meeting: 5, title: 'Pengelolaan Formulir & Validasi Kompleks', status: 'completed' },
        { meeting: 6, title: 'Komunikasi API dengan Axios & React Query', status: 'completed' },
        { meeting: 7, title: 'UTS - Aplikasi Web Single Page Application (SPA)', status: 'completed' },
        { meeting: 8, title: 'Autentikasi JWT, OAuth & Keamanan Web', status: 'completed' },
        { meeting: 9, title: 'Server-Side Rendering (SSR) & Static Site Gen', status: 'completed' },
        { meeting: 10, title: 'Web Performance Optimization & PWA', status: 'completed' },
        { meeting: 11, title: 'Testing Komponen (Jest & Testing Library)', status: 'completed' },
        { meeting: 12, title: 'CI/CD Pipeline & Deployment Cloud (Vercel/Netlify)', status: 'completed' },
        { meeting: 13, title: 'Arsitektur Micro-Frontends & Monorepo', status: 'completed' },
        { meeting: 14, title: 'Review Kode Proyek Web Komersial', status: 'current' },
        { meeting: 15, title: 'Simulasi Stress Testing & Keamanan', status: 'locked' },
        { meeting: 16, title: 'UAS - Gelar Karya Web Mandiri UPB', status: 'locked' }
      ]
    },
    {
      id: 'course-4',
      code: 'TI-504',
      title: 'Rekayasa Perangkat Lunak & Agile',
      category: 'ti',
      categoryLabel: 'Teknik Informatika UPB',
      sks: 3,
      semester: 5,
      room: 'Ruang Teori 301 - Gedung A Lt. 3',
      schedule: 'Kamis, 08:00 - 10:30 WIB',
      lecturer: {
        name: 'Dr. Rina Wulandari, M.Cs.',
        title: 'Ketua Program Studi Teknik Informatika UPB',
        avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&auto=format&fit=crop&q=80',
        email: 'rina.wulandari@pelitabangsa.ac.id'
      },
      description: 'Prinsip rekayasa perangkat lunak modern, metodologi Agile Scrum, pemodelan UML, manajemen risiko proyek IT, dan jaminan mutu (QA).',
      progress: 50,
      completedMeetings: 8,
      totalMeetings: 16,
      syllabus: [
        { meeting: 1, title: 'Software Engineering Life Cycle & Paradigma Agile', status: 'completed' },
        { meeting: 2, title: 'Analisis Kebutuhan Sistem & User Story Mapping', status: 'completed' },
        { meeting: 3, title: 'Pemodelan Perangkat Lunak dengan UML 2.5', status: 'completed' },
        { meeting: 4, title: 'Perancangan Arsitektur: Monolitik vs Microservices', status: 'completed' },
        { meeting: 5, title: 'Pola Desain Perangkat Lunak (Design Patterns Gang of Four)', status: 'completed' },
        { meeting: 6, title: 'Scrum Sprint Planning, Daily Standup & Burndown Chart', status: 'completed' },
        { meeting: 7, title: 'UTS - Dokumen Spesifikasi Kebutuhan Perangkat Lunak (SKPL)', status: 'completed' },
        { meeting: 8, title: 'Refactoring Kode & Clean Code Principles', status: 'completed' },
        { meeting: 9, title: 'Quality Assurance & Automated Testing Strategy', status: 'current' },
        { meeting: 10, title: 'Manajemen Risiko & Estimasi Biaya Proyek COCOMO', status: 'locked' },
        { meeting: 11, title: 'DevOps Culture, Version Control (Gitflow)', status: 'locked' },
        { meeting: 12, title: 'Dokumentasi API (OpenAPI/Swagger) & Arsitektur', status: 'locked' },
        { meeting: 13, title: 'Audit Keamanan & Kepatuhan Standar ISO/IEC 25010', status: 'locked' },
        { meeting: 14, title: 'Sprint Review & Demo Perangkat Lunak', status: 'locked' },
        { meeting: 15, title: 'Sprint Retrospective & Continuous Improvement', status: 'locked' },
        { meeting: 16, title: 'UAS - Penyerahan Final Produk & Laporan Akhir', status: 'locked' }
      ]
    },
    {
      id: 'course-5',
      code: 'DK-505',
      title: 'UI/UX & Interaksi Manusia Komputer',
      category: 'dkv',
      categoryLabel: 'Desain Komunikasi Visual UPB',
      sks: 2,
      semester: 5,
      room: 'Studio Multimedia - Gedung C Lt. 1',
      schedule: 'Jumat, 09:00 - 11:00 WIB',
      lecturer: {
        name: 'Bambang Pratama, M.Ds.',
        title: 'Praktisi Desain Produk & Dosen UI/UX UPB',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80',
        email: 'bambang.pratama@pelitabangsa.ac.id'
      },
      description: 'Prinsip desain pengalaman pengguna (UX), antarmuka grafis (UI), hierarki visual, micro-interactions, usability testing, dan riset pengguna.',
      progress: 68,
      completedMeetings: 11,
      totalMeetings: 16,
      syllabus: [
        { meeting: 1, title: 'Prinsip Desain Pengalaman Pengguna (UX)', status: 'completed' },
        { meeting: 2, title: 'Metode Riset Pengguna, Personas & Empathy Map', status: 'completed' },
        { meeting: 3, title: 'Arsitektur Informasi & Wireframing', status: 'completed' },
        { meeting: 4, title: 'Sistem Desain (Color Tokens, Typography, Grid)', status: 'completed' },
        { meeting: 5, title: 'Micro-Interactions & Motion Design untuk Web/Desktop', status: 'completed' },
        { meeting: 6, title: 'Prototyping Interaktif Tingkat Tinggi', status: 'completed' },
        { meeting: 7, title: 'UTS - Desain Antarmuka Sistem Kampus UPB', status: 'completed' },
        { meeting: 8, title: 'Aksesibilitas Web (WCAG 2.1 AA Standards)', status: 'completed' },
        { meeting: 9, title: 'Usability Testing (SUS Questionnaire & Eye-tracking)', status: 'completed' },
        { meeting: 10, title: 'Handoff Desain ke Tim Developer Frontend', status: 'completed' },
        { meeting: 11, title: 'Glassmorphism, Neumorphism & Cyber UI Aesthetics', status: 'completed' },
        { meeting: 12, title: 'Desain Responsif untuk Berbagai Rasio Layar', status: 'current' },
        { meeting: 13, title: 'Design Sprint 5-Hari ala Google Ventures', status: 'locked' },
        { meeting: 14, title: 'Audit UI/UX Komprehensif Produk Digital', status: 'locked' },
        { meeting: 15, title: 'Penyusunan Portofolio Desain Profesional', status: 'locked' },
        { meeting: 16, title: 'UAS - Pameran UI/UX Kreatif Kampus Pelita Bangsa', status: 'locked' }
      ]
    },
    {
      id: 'course-6',
      code: 'MB-506',
      title: 'Technopreneurship & Inovasi Bisnis',
      category: 'mb',
      categoryLabel: 'Manajemen Bisnis Digital UPB',
      sks: 2,
      semester: 5,
      room: 'Ruang Seminar 204 - Gedung A Lt. 2',
      schedule: 'Sabtu, 13:00 - 15:00 WIB',
      lecturer: {
        name: 'Dra. Endang Lestari, M.M.',
        title: 'Direktur Inkubator Bisnis Mahasiswa UPB',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80',
        email: 'endang.lestari@pelitabangsa.ac.id'
      },
      description: 'Membangun startup berbasis teknologi, validasi model bisnis (Business Model Canvas), pitching ke investor, dan strategi komersialisasi produk.',
      progress: 88,
      completedMeetings: 14,
      totalMeetings: 16,
      syllabus: [
        { meeting: 1, title: 'Mindset Technopreneur & Identifikasi Peluang Pasar', status: 'completed' },
        { meeting: 2, title: 'Design Thinking untuk Inovasi Produk IT', status: 'completed' },
        { meeting: 3, title: 'Penyusunan Business Model Canvas (BMC) Startup', status: 'completed' },
        { meeting: 4, title: 'Validasi Pasar & Minimum Viable Product (MVP)', status: 'completed' },
        { meeting: 5, title: 'Strategi Penetapan Harga & Model Monetisasi', status: 'completed' },
        { meeting: 6, title: 'Digital Marketing & Growth Hacking Mahasiswa', status: 'completed' },
        { meeting: 7, title: 'UTS - Pitch Deck Proposal Startup Teknologi', status: 'completed' },
        { meeting: 8, title: 'Aspek Hukum, HAKI & Pendirian Badan Usaha PT/CV', status: 'completed' },
        { meeting: 9, title: 'Manajemen Keuangan Startup & Cash Flow Runway', status: 'completed' },
        { meeting: 10, title: 'Membangun Tim Impian (Hacker, Hipster, Hustler)', status: 'completed' },
        { meeting: 11, title: 'Strategi Pitching & Negosiasi Pendanaan Venture Capital', status: 'completed' },
        { meeting: 12, title: 'Inkubasi Bisnis Kampus Pelita Bangsa', status: 'completed' },
        { meeting: 13, title: 'Studi Kasus Startup Sukses Nasional & Global', status: 'completed' },
        { meeting: 14, title: 'Gladi Bersih Demo Day Technopreneur', status: 'completed' },
        { meeting: 15, title: 'Simulasi Pitching di Hadapan Dewan Juri', status: 'current' },
        { meeting: 16, title: 'UAS - Demo Day & Festival Wirausaha Mahasiswa UPB', status: 'locked' }
      ]
    }
  ],

  // Jadwal Kuliah Mingguan
  schedule: {
    senin: [
      {
        id: 'sch-1',
        time: '08:00 - 10:30 WIB',
        subject: 'Pemrograman Visual Desktop',
        code: 'TI-501',
        type: 'Praktikum Lab',
        room: 'Lab Komputer 3 - Gedung B Lt. 2',
        lecturer: 'Dr. Ir. Hendra Wijaya, M.T.',
        status: 'Sedang Berlangsung',
        statusType: 'live',
        zoomLink: 'https://zoom.us/j/upb-ti-501'
      },
      {
        id: 'sch-2',
        time: '13:00 - 15:30 WIB',
        subject: 'Rekayasa Perangkat Lunak & Agile',
        code: 'TI-504',
        type: 'Teori Kelas',
        room: 'Ruang Teori 301 - Gedung A Lt. 3',
        lecturer: 'Dr. Rina Wulandari, M.Cs.',
        status: 'Akan Datang',
        statusType: 'upcoming',
        zoomLink: 'https://zoom.us/j/upb-ti-504'
      }
    ],
    selasa: [
      {
        id: 'sch-3',
        time: '10:45 - 13:15 WIB',
        subject: 'Kecerdasan Buatan & Machine Learning',
        code: 'TI-502',
        type: 'Teori & Diskusi',
        room: 'Ruang Teori 402 - Gedung A Lt. 4',
        lecturer: 'Prof. Siti Aminah, Ph.D.',
        status: 'Akan Datang',
        statusType: 'upcoming',
        zoomLink: 'https://zoom.us/j/upb-ti-502'
      }
    ],
    rabu: [
      {
        id: 'sch-4',
        time: '13:30 - 16:00 WIB',
        subject: 'Pemrograman Web Berbasis Komponen',
        code: 'TI-503',
        type: 'Praktikum Komputer',
        room: 'Lab Komputer 2 - Gedung B Lt. 2',
        lecturer: 'Ahmad Fauzi, M.Kom.',
        status: 'Akan Datang',
        statusType: 'upcoming',
        zoomLink: 'https://zoom.us/j/upb-ti-503'
      }
    ],
    kamis: [
      {
        id: 'sch-5',
        time: '08:00 - 10:30 WIB',
        subject: 'Metodologi Penelitian & Penulisan Ilmiah',
        code: 'MK-507',
        type: 'Kuliah Umum',
        room: 'Auditorium Gedung Utama Lt. 3',
        lecturer: 'Dr. Supriyadi, M.Pd.',
        status: 'Akan Datang',
        statusType: 'upcoming',
        zoomLink: 'https://zoom.us/j/upb-mk-507'
      }
    ],
    jumat: [
      {
        id: 'sch-6',
        time: '09:00 - 11:00 WIB',
        subject: 'UI/UX & Interaksi Manusia Komputer',
        code: 'DK-505',
        type: 'Studio Desain',
        room: 'Studio Multimedia - Gedung C Lt. 1',
        lecturer: 'Bambang Pratama, M.Ds.',
        status: 'Akan Datang',
        statusType: 'upcoming',
        zoomLink: 'https://zoom.us/j/upb-dk-505'
      }
    ],
    sabtu: [
      {
        id: 'sch-7',
        time: '13:00 - 15:00 WIB',
        subject: 'Technopreneurship & Inovasi Bisnis',
        code: 'MB-506',
        type: 'Workshop Startup',
        room: 'Ruang Seminar 204 - Gedung A Lt. 2',
        lecturer: 'Dra. Endang Lestari, M.M.',
        status: 'Akan Datang',
        statusType: 'upcoming',
        zoomLink: 'https://zoom.us/j/upb-mb-506'
      }
    ]
  },

  // Daftar Tugas Mahasiswa
  tasks: [
    {
      id: 'task-1',
      code: 'TI-501',
      subject: 'Pemrograman Visual Desktop',
      title: 'Tugas Praktikum 4: Rancang GUI Desktop LMS Terintegrasi Modern Theme',
      deadline: '2026-12-05T23:59:00',
      deadlineLabel: '5 Desember 2026, 23:59 WIB',
      lecturer: 'Dr. Ir. Hendra Wijaya, M.T.',
      status: 'pending', // pending, submitted, graded
      statusLabel: 'Menunggu Pengumpulan',
      points: '100 Poin',
      weight: 'Bobot 20% Nilai Akhir',
      description: 'Rancanglah antarmuka desktop modern untuk aplikasi LMS kampus Universitas Pelita Bangsa menggunakan konsep responsive layout, modern theme (dark/light), navigasi multi-halaman, dan integrasi data.',
      requirements: [
        'Source code program terstruktur (C#, Java Swing, atau Web-Desktop)',
        'Menerapkan palet warna kampus UPB & mode kontras nyaman',
        'Menyertakan identitas mahasiswa (Nama & NIM) dan watermark keaslian karya',
        'Dokumen laporan PDF singkat (maks 5 halaman) berisikan penjelasan arsitektur'
      ]
    },
    {
      id: 'task-2',
      code: 'TI-502',
      subject: 'Kecerdasan Buatan & Machine Learning',
      title: 'Tugas Riset: Implementasi Klasifikasi Citra dengan Convolutional Neural Network',
      deadline: '2026-12-08T23:59:00',
      deadlineLabel: '8 Desember 2026, 23:59 WIB',
      lecturer: 'Prof. Siti Aminah, Ph.D.',
      status: 'pending',
      statusLabel: 'Menunggu Pengumpulan',
      points: '100 Poin',
      weight: 'Bobot 15% Nilai Akhir',
      description: 'Latih model CNN pada dataset gambar standar dengan akurasi pengujian minimal 85%, sertakan notebook Jupyter (.ipynb) dan evaluasi confusion matrix.',
      requirements: [
        'Berkas Jupyter Notebook (.ipynb) yang sudah dirun',
        'Grafik loss & accuracy kurva pelatihan',
        'Ringkasan insight hasil pengujian model'
      ]
    },
    {
      id: 'task-3',
      code: 'TI-503',
      subject: 'Pemrograman Web Berbasis Komponen',
      title: 'Proyek Mini: Single Page Application Portal Akademik Komponen Dinamis',
      deadline: '2026-11-20T23:59:00',
      deadlineLabel: '20 November 2026, 23:59 WIB',
      lecturer: 'Ahmad Fauzi, M.Kom.',
      status: 'submitted',
      statusLabel: 'Sudah Dikumpulkan (Terverifikasi)',
      points: '95 / 100 Poin',
      weight: 'Bobot 15% Nilai Akhir',
      submittedDate: '19 November 2026, 21:14 WIB',
      submittedFile: 'proyek-web-puput-312410470.zip (4.2 MB)',
      feedback: 'Desain sangat rapi, implementasi routing komponen responsif dan navigasi mulus. Pertahankan!'
    },
    {
      id: 'task-4',
      code: 'DK-505',
      subject: 'UI/UX & Interaksi Manusia Komputer',
      title: 'Studi Kasus Usability Testing Prototipe Mobile Learning Pelita Bangsa',
      deadline: '2026-11-15T23:59:00',
      deadlineLabel: '15 November 2026, 23:59 WIB',
      lecturer: 'Bambang Pratama, M.Ds.',
      status: 'graded',
      statusLabel: 'Selesai Dinilai',
      points: '98 / 100 Poin (Nilai: A)',
      weight: 'Bobot 15% Nilai Akhir',
      submittedDate: '14 November 2026, 17:30 WIB',
      submittedFile: 'usability-report-puput-novela.pdf (2.8 MB)',
      feedback: 'Analisis SUS score sangat komprehensif, rekomendasi micro-interactions inovatif.'
    }
  ],

  // Pengumuman Kampus Resmi
  announcements: [
    {
      id: 'ann-1',
      date: '28 November 2026',
      badge: 'Akademik BAAK',
      badgeColor: 'primary',
      title: 'Jadwal Pelaksanaan Ujian Akhir Semester (UAS) Ganjil T.A. 2026/2027',
      excerpt: 'BAAK Universitas Pelita Bangsa mengumumkan jadwal UAS akan dilaksanakan secara hybrid mulai tanggal 12 Januari 2027.',
      content: 'Diberitahukan kepada seluruh mahasiswa/i Universitas Pelita Bangsa bahwa pelaksanaan Ujian Akhir Semester (UAS) Ganjil Tahun Akademik 2026/2027 akan diselenggarakan mulai 12 Januari s/d 24 Januari 2027. Pastikan presensi kehadiran minimal 75% dan seluruh kewajiban administrasi telah terpenuhi.',
      author: 'BAAK Pelita Bangsa'
    },
    {
      id: 'ann-2',
      date: '25 November 2026',
      badge: 'Beasiswa & Prestasi',
      badgeColor: 'success',
      title: 'Pendaftaran Program Beasiswa Unggulan Mahasiswa Berprestasi UPB 2027',
      excerpt: 'Program beasiswa potongan biaya kuliah 100% untuk mahasiswa ber-IPK di atas 3.75 kini telah dibuka.',
      content: 'Yayasan Pelita Bangsa membuka kembali kesempatan Beasiswa Bintang Prestasi untuk mahasiswa aktif semester 3, 5, dan 7 dengan IPK minimal 3.75. Pendaftaran dapat dilakukan melalui portal SiAkad UPB dengan mengunggah transkrip nilai KHS resmi dan sertifikat kejuaraan.',
      author: 'Bagian Kemahasiswaan UPB'
    },
    {
      id: 'ann-3',
      date: '22 November 2026',
      badge: 'Seminar Nasional',
      badgeColor: 'accent',
      title: 'Seminar Nasional AI & Cloud Computing di Era Industri 5.0 di Gedung Utama',
      excerpt: 'Fakultas Teknik menyelenggarakan seminar teknologi dengan pembicara pakar Google Cloud dan Microsoft.',
      content: 'Fakultas Teknik Universitas Pelita Bangsa mengundang sivitas akademika dalam Seminar Nasional "Next-Gen Intelligent Systems" yang akan digelar pada Sabtu, 6 Desember 2026 di Auditorium Utama Kampus Cikarang. Mahasiswa peserta akan mendapatkan sertifikat berbobot 2 SKPI.',
      author: 'Himpunan Mahasiswa Teknik Informatika (HMTI)'
    }
  ],

  // Kuis Harian Pemrograman Visual Desktop
  quizQuestions: [
    {
      id: 1,
      question: 'Manakah pola arsitektur yang paling umum digunakan pada pengembangan aplikasi desktop GUI modern berbasis komponen?',
      options: [
        'MVVM (Model-View-ViewModel)',
        'Waterfall Sequential Monolith',
        'Command Line Pipeline (CLI)',
        'Serverless Lambda Functions'
      ],
      correctIndex: 0,
      explanation: 'MVVM memisahkan logika presentasi antarmuka (View) dengan logika bisnis (Model) melalui ViewModel secara independen dan mendukung two-way data binding.'
    },
    {
      id: 2,
      question: 'Apa fungsi utama dari mekanisme Multithreading / Background Worker pada aplikasi visual desktop?',
      options: [
        'Mencegah antarmuka UI mengalami "Freeze" (Not Responding) saat proses komputasi berat',
        'Menambah ukuran file instalasi installer agar lebih aman',
        'Mengubah warna tema desktop menjadi otomatis gelap',
        'Menghapus cache database lokal secara berkala'
      ],
      correctIndex: 0,
      explanation: 'Multithreading menjalankan proses komputasi berat di thread latar belakang sehingga Main UI Thread tetap responsif terhadap interaksi klik dan ketik pengguna.'
    },
    {
      id: 3,
      question: 'Dalam konsep desain antarmuka modern, gaya tampilan "Glassmorphism" dicirikan oleh elemen...',
      options: [
        'Efek latar belakang buram (backdrop blur), warna semi-transparan, dan garis batas (border) tipis berkilau',
        'Warna abu-abu monokrom polos tanpa bayangan sama sekali',
        'Tekstur kayu dan logam bergaya skeuomorphic 3D realistis klasik',
        'Tampilan hitam putih berbasis terminal teks konsol'
      ],
      correctIndex: 0,
      explanation: 'Glassmorphism mengandalkan properti CSS backdrop-filter: blur(), saturasi warna bercahaya, dan border semi-transparan untuk menciptakan kedalaman visual elegan.'
    },
    {
      id: 4,
      question: 'Falsafah budaya resmi Universitas Pelita Bangsa disingkat "MEGAH", yang merupakan kepanjangan dari...',
      options: [
        'Mandiri, Edukatif, Gigih, Adaptif, Harmonis',
        'Modern, Efisien, Global, Akurat, Hebat',
        'Maju, Empati, Gigih, Aktif, Humanis',
        'Mandiri, Elektronik, Global, Andal, Harmonis'
      ],
      correctIndex: 0,
      explanation: 'Falsafah MEGAH Pelita Bangsa adalah: Mandiri, Edukatif, Gigih, Adaptif, dan Harmonis.'
    }
  ],

};

// =============================================================================
// 2. STATE MANAGER & PERSISTENCE
// =============================================================================

class PelitaState {
  static getActiveStudentId() {
    return localStorage.getItem('pelita_active_student') || 'puput';
  }

  static setActiveStudentId(id) {
    if (PELITA_STORE.students[id]) {
      localStorage.setItem('pelita_active_student', id);
      window.dispatchEvent(new CustomEvent('pelita_student_changed', { detail: { studentId: id } }));
    }
  }

  static getActiveStudent() {
    const id = this.getActiveStudentId();
    return PELITA_STORE.students[id] || PELITA_STORE.students.puput;
  }

  static getTheme() {
    return localStorage.getItem('pelita_theme') || 'dark';
  }

  static setTheme(theme) {
    localStorage.setItem('pelita_theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
    window.dispatchEvent(new CustomEvent('pelita_theme_changed', { detail: { theme } }));
  }

  static toggleTheme() {
    const current = this.getTheme();
    const next = current === 'dark' ? 'light' : 'dark';
    this.setTheme(next);
    return next;
  }
}

// =============================================================================
// 3. TOAST NOTIFICATION SYSTEM
// =============================================================================

function showToast(title, message = '', type = 'info') {
  let toastContainer = document.getElementById('toastContainer');
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.id = 'toastContainer';
    toastContainer.className = 'toast-container';
    document.body.appendChild(toastContainer);
  }

  const icons = {
    success: '✓',
    error: '✕',
    warning: '⚠',
    info: 'ℹ'
  };

  const toast = document.createElement('div');
  toast.className = `toast-item toast-${type}`;
  toast.innerHTML = `
    <div class="toast-icon">${icons[type] || 'ℹ'}</div>
    <div class="toast-content">
      <div class="toast-title">${title}</div>
      ${message ? `<div class="toast-message">${message}</div>` : ''}
    </div>
    <button class="toast-close" aria-label="Tutup">&times;</button>
  `;

  toast.querySelector('.toast-close').addEventListener('click', () => {
    toast.classList.add('hide');
    setTimeout(() => toast.remove(), 300);
  });

  toastContainer.appendChild(toast);

  // Auto remove after 4.5 seconds
  setTimeout(() => {
    if (toast.parentNode) {
      toast.classList.add('hide');
      setTimeout(() => toast.remove(), 300);
    }
  }, 4500);
}

// =============================================================================
// 4. FLOATING WATERMARK BADGE (PUPUT NOVELA)
// =============================================================================

function initFloatingWatermark() {
  // Watermark removed per user request
}



// =============================================================================
// 6. GLOBAL NAVBAR & HEADER LOGIC
// =============================================================================

function initGlobalNavigation() {
  // Mobile hamburger toggle
  const mobileToggle = document.getElementById('mobileMenuToggle');
  const navMenu = document.getElementById('navMenu');
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      mobileToggle.classList.toggle('open');
    });
  }

  // Highlight current active page link
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // Theme toggle button
  const themeToggle = document.getElementById('themeToggleBtn');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const newTheme = PelitaState.toggleTheme();
      showToast('Tema Tampilan', `Beralih ke mode ${newTheme === 'dark' ? 'Cyber Dark' : 'Daylight'}`, 'info');
      updateThemeButtonUI(newTheme);
    });
    updateThemeButtonUI(PelitaState.getTheme());
  }

  // Student profile switcher buttons / pills
  document.querySelectorAll('[data-switch-student]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const studentId = btn.getAttribute('data-switch-student');
      PelitaState.setActiveStudentId(studentId);
    });
  });

  // User profile dropdown toggle
  const userProfileBtn = document.getElementById('userProfileDropdownBtn');
  const userDropdownMenu = document.getElementById('userDropdownMenu');
  if (userProfileBtn && userDropdownMenu) {
    userProfileBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      userDropdownMenu.classList.toggle('active');
    });

    document.addEventListener('click', () => {
      userDropdownMenu.classList.remove('active');
    });
  }

  // Synchronize student UI across page
  updatePageStudentUI();
}

function updateThemeButtonUI(theme) {
  const icon = document.querySelector('.theme-toggle-icon');
  if (icon) {
    icon.textContent = theme === 'dark' ? '🌙' : '☀️';
  }
}

function updatePageStudentUI() {
  const student = PelitaState.getActiveStudent();
  const currentId = PelitaState.getActiveStudentId();

  // Update switcher pills
  document.querySelectorAll('[data-switch-student]').forEach(btn => {
    const btnId = btn.getAttribute('data-switch-student');
    btn.classList.toggle('active', btnId === currentId);
  });

  // Update name & info in navbar and other sections
  document.querySelectorAll('.student-name-val').forEach(el => el.textContent = student.name);
  document.querySelectorAll('.student-nim-val').forEach(el => el.textContent = student.nim);
  document.querySelectorAll('.student-prodi-val').forEach(el => el.textContent = student.prodi);
  document.querySelectorAll('.student-semester-val').forEach(el => el.textContent = `Semester ${student.semester}`);
  document.querySelectorAll('.student-ipk-val').forEach(el => el.textContent = student.ipk);
  document.querySelectorAll('.student-sks-val').forEach(el => el.textContent = `${student.sksTotal} SKS`);
  document.querySelectorAll('.student-avatar-img').forEach(el => {
    el.setAttribute('src', student.avatar);
    el.setAttribute('alt', student.name);
  });
  document.querySelectorAll('.student-email-val').forEach(el => el.textContent = student.email);
  document.querySelectorAll('.student-role-badge').forEach(el => el.textContent = student.roleBadge);
}

// Listen to student profile change event across page
window.addEventListener('pelita_student_changed', (e) => {
  updatePageStudentUI();
  const student = PelitaState.getActiveStudent();
  showToast('Profil Mahasiswa Berganti', `Sekarang melihat data: ${student.name} (${student.nim})`, 'success');
});

// =============================================================================
// 7. INITIALIZE ON DOM READY
// =============================================================================

document.addEventListener('DOMContentLoaded', () => {
  // 1. Terapkan tema yang tersimpan
  const currentTheme = PelitaState.getTheme();
  document.documentElement.setAttribute('data-theme', currentTheme);

  // 2. Inisialisasi Watermark Puput Novela
  // initFloatingWatermark(); -- removed per user request

  // 3. Inisialisasi Navigasi & Event Listener
  initGlobalNavigation();
});
