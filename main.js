/**
 * PelitaNext LMS - Universitas Pelita Bangsa (UPB) Cikarang
 * Learning Management System
 * Author & Creator: Puput Novela (NIM: 312410470) & Choi Hyunsuk
 * Mata Kuliah: Pemrograman Visual Desktop (Semester 5)
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================================
     1. STUDENT REPOSITORY & STATE
     ========================================================================== */

  const STUDENTS = {
    puput: {
      id: 'puput',
      name: 'Puput Novela',
      nim: '312410470',
      prodi: 'Teknik Informatika S1',
      semester: 5,
      ipk: '3.92 (Dengan Pujian)',
      sks: 22,
      avatar: 'assets/puput-novela.jpeg',
      roleLabel: 'Mahasiswi Aktif UPB',
      khs: [
        { code: 'TI-501', title: 'Pemrograman Visual Desktop', sks: 3, grade: 'A', point: '4.00' },
        { code: 'TI-502', title: 'Kecerdasan Buatan & Machine Learning', sks: 3, grade: 'A', point: '4.00' },
        { code: 'TI-503', title: 'Pemrograman Web Berbasis Komponen', sks: 3, grade: 'A-', point: '3.75' },
        { code: 'TI-504', title: 'Rekayasa Perangkat Lunak & Agile', sks: 3, grade: 'A', point: '4.00' },
        { code: 'DK-505', title: 'UI/UX & Interaksi Manusia Komputer', sks: 2, grade: 'A', point: '4.00' },
        { code: 'MB-506', title: 'Technopreneurship & Inovasi Bisnis', sks: 2, grade: 'A-', point: '3.75' },
        { code: 'MK-507', title: 'Metodologi Penelitian & Penulisan Ilmiah', sks: 2, grade: 'A', point: '4.00' }
      ]
    },
    hyunsuk: {
      id: 'hyunsuk',
      name: 'Choi Hyunsuk (Treasure)',
      nim: '312410499',
      prodi: 'Global IT Exchange Student (TI)',
      semester: 5,
      ipk: '3.88 (Sangat Memuaskan)',
      sks: 22,
      avatar: 'assets/hyunsuk-treasure.jpg',
      roleLabel: 'Mahasiswa Pertukaran Pelajar',
      khs: [
        { code: 'TI-501', title: 'Pemrograman Visual Desktop', sks: 3, grade: 'A', point: '4.00' },
        { code: 'TI-502', title: 'Kecerdasan Buatan & Machine Learning', sks: 3, grade: 'A-', point: '3.75' },
        { code: 'TI-503', title: 'Pemrograman Web Berbasis Komponen', sks: 3, grade: 'A', point: '4.00' },
        { code: 'TI-504', title: 'Rekayasa Perangkat Lunak & Agile', sks: 3, grade: 'A-', point: '3.75' },
        { code: 'DK-505', title: 'UI/UX & Interaksi Manusia Komputer', sks: 2, grade: 'A', point: '4.00' },
        { code: 'MB-506', title: 'Technopreneurship & Inovasi Bisnis', sks: 2, grade: 'A', point: '4.00' },
        { code: 'MK-507', title: 'Metodologi Penelitian & Penulisan Ilmiah', sks: 2, grade: 'A', point: '4.00' }
      ]
    }
  };

  let activeStudentKey = 'puput';

  /* ==========================================================================
     2. COURSES DATA
     ========================================================================== */

  const COURSES_DATA = [
    {
      id: 'course-1',
      code: 'TI-501',
      title: 'Pemrograman Visual Desktop',
      category: 'ti',
      categoryLabel: 'Teknik Informatika UPB',
      sks: 3,
      semester: 5,
      type: 'Teori & Praktikum Lab',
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
      type: 'Teori & Studi Riset',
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
        { meeting: 1, title: 'Pengenalan Kecerdasan Buatan & Agen Cerdas', status: 'completed' },
        { meeting: 2, title: 'Algoritma Pencarian Heuristik (A* Search)', status: 'completed' },
        { meeting: 3, title: 'Machine Learning Workflow & Preprocessing Data', status: 'completed' },
        { meeting: 4, title: 'Regresi Linier & Logistik', status: 'completed' },
        { meeting: 5, title: 'Klasifikasi: Decision Tree & Random Forest', status: 'completed' },
        { meeting: 6, title: 'Clustering: K-Means & Hierarchical', status: 'completed' },
        { meeting: 7, title: 'Evaluasi Model: Confusion Matrix, ROC-AUC', status: 'completed' },
        { meeting: 8, title: 'Ujian Tengah Semester (UTS)', status: 'completed' },
        { meeting: 9, title: 'Pengenalan Artificial Neural Network (ANN)', status: 'completed' },
        { meeting: 10, title: 'Convolutional Neural Networks (CNN) untuk Visi Komputer', status: 'current' }
      ]
    },
    {
      id: 'course-3',
      code: 'TI-503',
      title: 'Pemrograman Web Berbasis Komponen & Cloud',
      category: 'ti',
      categoryLabel: 'Teknik Informatika UPB',
      sks: 3,
      semester: 5,
      type: 'Praktikum Komputer',
      lecturer: {
        name: 'Rian Pratama, M.Kom.',
        title: 'Dosen Pemrograman Web & Cloud Architect',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
        email: 'rian.pratama@pelitabangsa.ac.id'
      },
      description: 'Membangun aplikasi web full-stack modern menggunakan arsitektur REST API, microservices, containerization Docker, dan integrasi cloud storage kampus.',
      progress: 85,
      completedMeetings: 14,
      totalMeetings: 16,
      syllabus: [
        { meeting: 1, title: 'Arsitektur Web Modern & Serverless', status: 'completed' },
        { meeting: 2, title: 'RESTful API Design & OpenAPI Spec', status: 'completed' },
        { meeting: 3, title: 'State Management & Client Side Rendering', status: 'completed' },
        { meeting: 4, title: 'Otentikasi JWT & OAuth 2.0 Security', status: 'completed' }
      ]
    },
    {
      id: 'course-4',
      code: 'TI-504',
      title: 'Rekayasa Perangkat Lunak & Agile',
      category: 'si',
      categoryLabel: 'Sistem Informasi UPB',
      sks: 3,
      semester: 5,
      type: 'Teori & Studi Kasus',
      lecturer: {
        name: 'Budi Santoso, M.Kom.',
        title: 'Senior Scrum Master & Dosen TI UPB',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80',
        email: 'budi.santoso@pelitabangsa.ac.id'
      },
      description: 'Metodologi Agile Scrum, pembuatan Use Case & User Story, pemodelan UML, estimasi biaya proyek perangkat lunak, dan manajemen resiko.',
      progress: 50,
      completedMeetings: 8,
      totalMeetings: 16,
      syllabus: [
        { meeting: 1, title: 'Pengenalan Siklus SDLC & Transformasi Agile', status: 'completed' },
        { meeting: 2, title: 'Sprint Planning, Backlog & User Stories', status: 'completed' }
      ]
    },
    {
      id: 'course-5',
      code: 'DK-505',
      title: 'UI/UX Design & Desain Interaksi',
      category: 'dkv',
      categoryLabel: 'Desain Komunikasi Visual',
      sks: 2,
      semester: 5,
      type: 'Studio Desain Grafis',
      lecturer: {
        name: 'Nadia Putri, M.Ds.',
        title: 'Lead Product Designer & Dosen Multimedia',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80',
        email: 'nadia.putri@pelitabangsa.ac.id'
      },
      description: 'Prinsip desain pengalaman pengguna (UX), user research, wireframing, perancangan design system, prototyping interaktif, dan usability testing aplikasi.',
      progress: 90,
      completedMeetings: 14,
      totalMeetings: 16,
      syllabus: [
        { meeting: 1, title: 'Fondasi Design Thinking: Empathize & Define', status: 'completed' },
        { meeting: 2, title: 'Wireframing, Information Architecture & User Flow', status: 'completed' }
      ]
    },
    {
      id: 'course-6',
      code: 'MB-506',
      title: 'Technopreneurship & Bisnis Digital',
      category: 'bisnis',
      categoryLabel: 'Fakultas Ekonomi & Bisnis UPB',
      sks: 2,
      semester: 5,
      type: 'Studi Kasus & Analisis',
      lecturer: {
        name: 'Anisa Rahmawati, S.E., M.M.',
        title: 'Dosen Manajemen Bisnis & Startup Mentor',
        avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&auto=format&fit=crop&q=80',
        email: 'anisa.rahmawati@pelitabangsa.ac.id'
      },
      description: 'Model bisnis digital, inovasi technopreneur mahasiswa Pelita Bangsa, monetisasi platform, akuisisi pelanggan (CAC/LTV), dan metrik analitik bisnis.',
      progress: 80,
      completedMeetings: 13,
      totalMeetings: 16,
      syllabus: [
        { meeting: 1, title: 'Landscape Bisnis Digital & Startup di Kawasan Industri Cikarang', status: 'completed' },
        { meeting: 2, title: 'Customer Journey Mapping & Omni-channel Marketing', status: 'completed' }
      ]
    }
  ];

  /* ==========================================================================
     3. SCHEDULE DATA
     ========================================================================== */

  const SCHEDULE_DATA = {
    senin: [
      {
        time: '08:00 - 10:30 WIB',
        type: 'lab',
        typeLabel: 'Praktikum Lab',
        code: 'TI-501',
        title: 'Pemrograman Visual Desktop',
        room: 'Lab Komputer 3 (Gedung B Lt. 2) UPB',
        lecturer: 'Dr. Ir. Hendra Wijaya, M.T.',
        link: 'https://zoom.us/demo-lab'
      },
      {
        time: '13:00 - 15:30 WIB',
        type: 'teori',
        typeLabel: 'Tatap Muka',
        code: 'TI-502',
        title: 'Kecerdasan Buatan & Machine Learning',
        room: 'Ruang Teori 402 (Gedung A) UPB',
        lecturer: 'Prof. Siti Aminah, Ph.D.',
        link: 'https://zoom.us/demo-ai'
      }
    ],
    selasa: [
      {
        time: '09:00 - 11:30 WIB',
        type: 'online',
        typeLabel: 'Daring (Zoom)',
        code: 'DK-505',
        title: 'UI/UX Design & Desain Interaksi',
        room: 'Live Streaming Zoom PelitaLMS',
        lecturer: 'Nadia Putri, M.Ds.',
        link: 'https://zoom.us/demo-uiux'
      },
      {
        time: '14:00 - 16:30 WIB',
        type: 'teori',
        typeLabel: 'Tatap Muka',
        code: 'TI-504',
        title: 'Rekayasa Perangkat Lunak & Agile',
        room: 'Ruang Teori 301 (Gedung A) UPB',
        lecturer: 'Budi Santoso, M.Kom.',
        link: 'https://zoom.us/demo-rpl'
      }
    ],
    rabu: [
      {
        time: '08:30 - 11:00 WIB',
        type: 'lab',
        typeLabel: 'Praktikum Lab',
        code: 'TI-503',
        title: 'Pemrograman Web Berbasis Komponen',
        room: 'Lab Jaringan Komputer (Gedung B) UPB',
        lecturer: 'Rian Pratama, M.Kom.',
        link: 'https://zoom.us/demo-cloud'
      }
    ],
    kamis: [
      {
        time: '10:00 - 12:30 WIB',
        type: 'teori',
        typeLabel: 'Tatap Muka',
        code: 'MB-506',
        title: 'Technopreneurship & Bisnis Digital',
        room: 'Ruang Teori 205 (Gedung FEB) UPB',
        lecturer: 'Anisa Rahmawati, S.E., M.M.',
        link: 'https://zoom.us/demo-bisnis'
      }
    ],
    jumat: [
      {
        time: '08:00 - 10:30 WIB',
        type: 'online',
        typeLabel: 'Daring (Webinar)',
        code: 'MK-507',
        title: 'Metodologi Penelitian & Penulisan Ilmiah',
        room: 'Auditorium Virtual Pelita Bangsa',
        lecturer: 'Tim Dosen Pembimbing Skripsi UPB',
        link: 'https://zoom.us/demo-metopen'
      }
    ],
    sabtu: [
      {
        time: '09:00 - 12:00 WIB',
        type: 'online',
        typeLabel: 'Workshop Kampus',
        code: 'WS-508',
        title: 'Workshop Sertifikasi Kompetensi Desktop & Web Dev',
        room: 'Pusat Karir & Inkubator Bisnis UPB',
        lecturer: 'Narasumber Industri Teknologi Nasional',
        link: 'https://zoom.us/demo-workshop'
      }
    ]
  };

  /* ==========================================================================
     4. ANNOUNCEMENTS DATA
     ========================================================================== */

  const ANNOUNCEMENTS_DATA = [
    {
      id: 'ann-1',
      category: 'ujian',
      badgeLabel: 'UTS & KRS UPB',
      date: '27 November 2026',
      title: 'Pelaksanaan Ujian Tengah Semester (UTS) Ganjil 2026/2027 Kampus Cikarang',
      summary: 'Diberitahukan kepada seluruh mahasiswa Universitas Pelita Bangsa bahwa pelaksanaan UTS akan berlangsung mulai 8 s.d 20 Desember 2026 secara hybrid melalui portal PelitaNext.',
      content: `Yth. Seluruh Sivitas Akademika Universitas Pelita Bangsa,<br><br>
      Berdasarkan Kalender Akademik Tahun Ajaran 2026/2027 Universitas Pelita Bangsa, pelaksanaan <strong>Ujian Tengah Semester (UTS) Ganjil</strong> diselenggarakan dengan ketentuan:
      <ul>
        <li>Periode Ujian: <strong>8 - 20 Desember 2026</strong>.</li>
        <li>Syarat Mengikuti Ujian: Kehadiran kuliah minimal 75% terhitung pada sistem presensi PelitaNext.</li>
        <li>Seluruh kartu ujian digital dapat diunduh langsung melalui dashboard mahasiswa terhitung mulai 1 Desember.</li>
        <li>Tugas project pengganti UTS Pemrograman Visual Desktop wajib dikumpulkan melalui portal dropzone sebelum batas waktu 14 Desember 2026.</li>
      </ul>`
    },
    {
      id: 'ann-2',
      category: 'beasiswa',
      badgeLabel: 'Beasiswa Yayasan',
      date: '24 November 2026',
      title: 'Pembukaan Pendaftaran Beasiswa Talenta Prestasi Pelita Bangsa Batch II',
      summary: 'Dapatkan bantuan biaya kuliah penuh dan sertifikasi internasional bidang Artificial Intelligence dan Software Engineering bagi mahasiswa berprestasi.',
      content: `Yayasan Pendidikan Pelita Bangsa membuka pendaftaran:
      <br><br>
      <strong>Beasiswa Prestasi Unggulan MEGAH 2026/2027 Batch II</strong>
      <ul>
        <li>Cakupan: Bebas biaya SPP/SKS selama 2 semester dan voucher ujian sertifikasi internasional senilai \$300.</li>
        <li>Kriteria: Mahasiswa aktif semester 3 s.d 7 dengan IPK minimal 3.50 dan portofolio proyek/karya digital.</li>
        <li>Batas Akhir Pendaftaran: <strong>22 Desember 2026 Pk 23:59 WIB</strong>.</li>
      </ul>`
    },
    {
      id: 'ann-3',
      category: 'akademik',
      badgeLabel: 'Akademik UPB',
      date: '19 November 2026',
      title: 'Jadwal Libur Nasional & Penyesuaian Sesi Perkuliahan Pengganti',
      summary: 'Pengaturan jadwal kelas daring pengganti bagi mata kuliah yang bertepatan dengan tanggal merah nasional di lingkungan kampus UPB Cikarang.',
      content: `Diumumkan bahwa perkuliahan yang terjadwal pada hari libur nasional akan dialihkan ke sesi kelas asynchronous mandiri atau jadwal pengganti yang disepakati bersama dosen pengampu.`
    },
    {
      id: 'ann-4',
      category: 'kegiatan',
      badgeLabel: 'Seminar Nasional',
      date: '15 November 2026',
      title: 'Kuliah Tamu: Transformasi AI & Desktop Engineering di Industri Cikarang',
      summary: 'Menghadirkan Lead Software Engineer dari Perusahaan Multinasional Kawasan Industri GIIC Cikarang. Terbuka untuk seluruh mahasiswa Fakultas Teknik UPB.',
      content: `Ikuti kuliah tamu bergengsi dengan pembicara ahli industri pada hari Sabtu, 5 Desember 2026 di Auditorium Utama Kampus Cikarang. Dapatkan sertifikat berbobot 2 poin SKPI.`
    }
  ];

  /* ==========================================================================
     5. STATE INITIALIZATION
     ========================================================================== */

  let currentUser = JSON.parse(localStorage.getItem('nusa_user')) || {
    name: STUDENTS.puput.name,
    nim: STUDENTS.puput.nim,
    role: 'mahasiswa',
    roleLabel: STUDENTS.puput.roleLabel,
    avatar: STUDENTS.puput.avatar,
    semester: STUDENTS.puput.semester
  };

  let activeCategory = 'all';
  let activeScheduleDay = 'senin';
  let activeAnnCategory = 'all';

  /* ==========================================================================
     6. DOM REFERENCES
     ========================================================================== */

  const themeToggle = document.getElementById('themeToggle');
  const notifToggle = document.getElementById('notifToggle');
  const notifDropdown = document.getElementById('notifDropdown');
  const notifBadge = document.getElementById('notifBadge');
  const markAllReadBtn = document.getElementById('markAllReadBtn');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navMenu = document.getElementById('navMenu');
  const authContainer = document.getElementById('authContainer');
  const openLoginBtn = document.getElementById('openLoginBtn');
  const heroLoginBtn = document.getElementById('heroLoginBtn');
  const bottomLoginBtn = document.getElementById('bottomLoginBtn');

  // Floating Watermark
  const puputFloatingWatermark = document.getElementById('puputFloatingWatermark');
  const watermarkToggleBtn = document.getElementById('watermarkToggleBtn');


  // Hero Profile Switcher
  const btnSwitchPuput = document.getElementById('btnSwitchPuput');
  const btnSwitchHyunsuk = document.getElementById('btnSwitchHyunsuk');
  const heroStudentAvatar = document.getElementById('heroStudentAvatar');
  const heroStudentName = document.getElementById('heroStudentName');
  const heroStudentMeta = document.getElementById('heroStudentMeta');
  const heroStudentIpk = document.getElementById('heroStudentIpk');

  // Courses
  const coursesGrid = document.getElementById('coursesGrid');
  const courseSearchInput = document.getElementById('courseSearchInput');
  const clearSearchBtn = document.getElementById('clearSearchBtn');
  const categoryTabs = document.getElementById('categoryTabs');
  const emptyCoursesState = document.getElementById('emptyCoursesState');
  const resetFilterBtn = document.getElementById('resetFilterBtn');

  // Schedules
  const scheduleDaysNav = document.getElementById('scheduleDaysNav');
  const scheduleCardContainer = document.getElementById('scheduleCardContainer');

  // Announcements
  const announcementTabs = document.getElementById('announcementTabs');
  const announcementsGrid = document.getElementById('announcementsGrid');

  // Modals
  const loginModal = document.getElementById('loginModal');
  const closeLoginModal = document.getElementById('closeLoginModal');
  const loginForm = document.getElementById('loginForm');
  const loginIdentifier = document.getElementById('loginIdentifier');
  const loginPassword = document.getElementById('loginPassword');
  const togglePasswordBtn = document.getElementById('togglePasswordBtn');
  const demoPuputBtn = document.getElementById('demoPuputBtn');
  const demoHyunsukBtn = document.getElementById('demoHyunsukBtn');
  const demoLecturerBtn = document.getElementById('demoLecturerBtn');
  const forgotPasswordBtn = document.getElementById('forgotPasswordBtn');
  const roleTabs = document.querySelectorAll('.role-tab');

  const courseModal = document.getElementById('courseModal');
  const closeCourseModal = document.getElementById('closeCourseModal');
  const courseModalContent = document.getElementById('courseModalContent');

  const announcementModal = document.getElementById('announcementModal');
  const closeAnnouncementModal = document.getElementById('closeAnnouncementModal');
  const announcementModalContent = document.getElementById('announcementModalContent');

  // KTM Modal
  const ktmModal = document.getElementById('ktmModal');
  const closeKtmModal = document.getElementById('closeKtmModal');
  const ktmPhotoImg = document.getElementById('ktmPhotoImg');
  const ktmNameDisplay = document.getElementById('ktmNameDisplay');
  const ktmNimDisplay = document.getElementById('ktmNimDisplay');
  const btnSwitchKtmStudent = document.getElementById('btnSwitchKtmStudent');

  // Attendance Modal
  const attendanceModal = document.getElementById('attendanceModal');
  const closeAttendanceModal = document.getElementById('closeAttendanceModal');
  const btnSubmitAttendance = document.getElementById('btnSubmitAttendance');
  const liveAttendClock = document.getElementById('liveAttendClock');
  const attendStudentDisplay = document.getElementById('attendStudentDisplay');

  // KHS Modal
  const khsModal = document.getElementById('khsModal');
  const closeKhsModal = document.getElementById('closeKhsModal');
  const khsModalBody = document.getElementById('khsModalBody');

  // Task Upload Modal
  const taskUploadModal = document.getElementById('taskUploadModal');
  const closeTaskUploadModal = document.getElementById('closeTaskUploadModal');
  const fileUploadInput = document.getElementById('fileUploadInput');
  const fileNamePreview = document.getElementById('fileNamePreview');
  const btnSubmitTaskFile = document.getElementById('btnSubmitTaskFile');

  // Study Tools: Quiz & Pomodoro
  const quizOptions = document.getElementById('quizOptions');
  const quizFeedback = document.getElementById('quizFeedback');
  const quizPointsBadge = document.getElementById('quizPointsBadge');
  const btnStartPomo = document.getElementById('btnStartPomo');
  const btnPausePomo = document.getElementById('btnPausePomo');
  const btnResetPomo = document.getElementById('btnResetPomo');
  const pomodoroClock = document.getElementById('pomodoroClock');

  // FAQ
  const faqItems = document.querySelectorAll('.faq-item');

  // Toast
  const toastContainer = document.getElementById('toastContainer');

  /* ==========================================================================
     7. TOAST NOTIFICATION HELPER
     ========================================================================== */

  function showToast(message, type = 'success') {
    if (!toastContainer) return;
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;

    let icon = '✅';
    if (type === 'error') icon = '❌';
    if (type === 'info') icon = 'ℹ️';

    toast.innerHTML = `
      <span class="toast-icon">${icon}</span>
      <span class="toast-message">${message}</span>
    `;

    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      setTimeout(() => toast.remove(), 300);
    }, 3800);
  }

  // Export to window
  window.nusaLMS = {
    showToast: showToast,
    openCourseModal: openCourseModal,
    openAnnouncementModal: openAnnouncementModal,
    handleContinueLearning: handleContinueLearning,
    openAttendanceModal: openAttendanceModal,
    openKhsModal: openKhsModal,
    openTaskUploadModal: openTaskUploadModal,
    openKtmModal: openKtmModal
  };

  /* ==========================================================================
     8. WATERMARK TOGGLE (PUPUT NOVELA)
     ========================================================================== */

  if (watermarkToggleBtn && puputFloatingWatermark) {
    watermarkToggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      puputFloatingWatermark.classList.toggle('minimized');
      watermarkToggleBtn.textContent = puputFloatingWatermark.classList.contains('minimized') ? '👩‍💻' : '✦';
    });
  }

  /* ==========================================================================
     10. THEME MANAGER (Dark / Light Mode)
     ========================================================================== */

  function initTheme() {
    const savedTheme = localStorage.getItem('nusa_theme');
    if (savedTheme) {
      document.documentElement.setAttribute('data-theme', savedTheme);
    } else {
      document.documentElement.setAttribute('data-theme', 'dark'); // Default to modern cyber dark
    }
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('nusa_theme', newTheme);
      showToast(`Beralih ke mode ${newTheme === 'dark' ? 'Gelap (Dark Mode)' : 'Terang (Light Mode)'}`, 'info');
    });
  }

  /* ==========================================================================
     11. STUDENT PROFILE SWITCHER
     ========================================================================== */

  function switchStudentProfile(key) {
    activeStudentKey = key;
    const student = STUDENTS[key];
    if (!student) return;

    if (key === 'puput') {
      btnSwitchPuput?.classList.add('active');
      btnSwitchHyunsuk?.classList.remove('active');
    } else {
      btnSwitchHyunsuk?.classList.add('active');
      btnSwitchPuput?.classList.remove('active');
    }

    if (heroStudentAvatar) heroStudentAvatar.src = student.avatar;
    if (heroStudentName) heroStudentName.textContent = student.name;
    if (heroStudentMeta) heroStudentMeta.textContent = `${student.prodi} • NIM: ${student.nim}`;
    if (heroStudentIpk) heroStudentIpk.textContent = `IPK: ${student.ipk}`;

    // Also update logged in state
    currentUser = {
      name: student.name,
      nim: student.nim,
      role: 'mahasiswa',
      roleLabel: student.roleLabel,
      avatar: student.avatar,
      semester: student.semester
    };
    localStorage.setItem('nusa_user', JSON.stringify(currentUser));
    renderAuthUI();

    showToast(`Beralih ke profil: ${student.name} (${student.nim})`, 'info');
  }

  if (btnSwitchPuput) btnSwitchPuput.addEventListener('click', () => switchStudentProfile('puput'));
  if (btnSwitchHyunsuk) btnSwitchHyunsuk.addEventListener('click', () => switchStudentProfile('hyunsuk'));

  /* ==========================================================================
     12. NOTIFICATIONS & MOBILE MENU
     ========================================================================== */

  if (notifToggle && notifDropdown) {
    notifToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      notifDropdown.classList.toggle('show');
    });

    document.addEventListener('click', (e) => {
      if (!notifDropdown.contains(e.target) && !notifToggle.contains(e.target)) {
        notifDropdown.classList.remove('show');
      }
    });
  }

  if (markAllReadBtn) {
    markAllReadBtn.addEventListener('click', () => {
      const unreadItems = document.querySelectorAll('.notif-item.unread');
      unreadItems.forEach(item => item.classList.remove('unread'));
      if (notifBadge) {
        notifBadge.textContent = '0';
        notifBadge.style.display = 'none';
      }
      showToast('Semua notifikasi telah ditandai dibaca.', 'info');
    });
  }

  if (mobileMenuBtn && navMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      navMenu.classList.toggle('show');
    });

    navMenu.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('show');
      });
    });
  }

  /* ==========================================================================
     13. AUTHENTICATION & LOGIN LOGIC
     ========================================================================== */

  function renderAuthUI() {
    if (!authContainer) return;

    if (currentUser) {
      authContainer.innerHTML = `
        <div style="display: flex; align-items: center; gap: 0.65rem;">
          <div class="user-profile-menu" title="Profil ${currentUser.name}" onclick="window.nusaLMS.openKtmModal()">
            <img src="${currentUser.avatar}" alt="${currentUser.name}" class="user-avatar-mini">
            <div class="user-meta-mini">
              <div class="user-name-mini">${currentUser.name}</div>
              <div class="user-role-badge">UPB S1 • Smt ${currentUser.semester || 5}</div>
            </div>
          </div>
          <button class="btn-logout" id="logoutBtn" title="Keluar Akun">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
              <polyline points="16 17 21 12 16 7"></polyline>
              <line x1="21" y1="12" x2="9" y2="12"></line>
            </svg>
            <span>Keluar</span>
          </button>
        </div>
      `;

      const logoutBtn = document.getElementById('logoutBtn');
      if (logoutBtn) logoutBtn.addEventListener('click', handleLogout);
    } else {
      authContainer.innerHTML = `
        <button class="btn btn-primary" id="openLoginBtn">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path>
            <polyline points="10 17 15 12 10 7"></polyline>
            <line x1="15" y1="12" x2="3" y2="12"></line>
          </svg>
          <span>Masuk LMS</span>
        </button>
      `;

      const newOpenLoginBtn = document.getElementById('openLoginBtn');
      if (newOpenLoginBtn) newOpenLoginBtn.addEventListener('click', openLoginModalDialog);
    }
  }

  function openLoginModalDialog() {
    if (loginModal) loginModal.classList.add('active');
  }

  function closeLoginModalDialog() {
    if (loginModal) loginModal.classList.remove('active');
  }

  if (openLoginBtn) openLoginBtn.addEventListener('click', openLoginModalDialog);
  if (heroLoginBtn) heroLoginBtn.addEventListener('click', () => {
    if (currentUser) {
      document.querySelector('#courses').scrollIntoView({ behavior: 'smooth' });
      showToast(`Halo ${currentUser.name}! Silakan akses modul kuliah Anda.`, 'info');
    } else {
      openLoginModalDialog();
    }
  });
  if (bottomLoginBtn) bottomLoginBtn.addEventListener('click', openLoginModalDialog);
  if (closeLoginModal) closeLoginModal.addEventListener('click', closeLoginModalDialog);

  if (loginModal) {
    loginModal.addEventListener('click', (e) => {
      if (e.target === loginModal) closeLoginModalDialog();
    });
  }

  if (togglePasswordBtn && loginPassword) {
    togglePasswordBtn.addEventListener('click', () => {
      const type = loginPassword.getAttribute('type') === 'password' ? 'text' : 'password';
      loginPassword.setAttribute('type', type);
      togglePasswordBtn.textContent = type === 'password' ? '👁️' : '🔒';
    });
  }

  roleTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      roleTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const role = tab.getAttribute('data-role');
      const idLabel = document.getElementById('loginIdLabel');
      if (idLabel) {
        if (role === 'mahasiswa') idLabel.textContent = 'NIM / Email Mahasiswa UPB';
        else if (role === 'dosen') idLabel.textContent = 'NIDN / Email Dosen UPB';
        else idLabel.textContent = 'NIP / Email Staf BAAK';
      }
    });
  });

  // Demo Quick-Fills
  if (demoPuputBtn && loginIdentifier && loginPassword) {
    demoPuputBtn.addEventListener('click', () => {
      loginIdentifier.value = STUDENTS.puput.nim;
      loginPassword.value = 'puput2026';
      showToast(`Data demo Puput Novela (${STUDENTS.puput.nim}) diisi otomatis!`, 'info');
    });
  }

  if (demoHyunsukBtn && loginIdentifier && loginPassword) {
    demoHyunsukBtn.addEventListener('click', () => {
      loginIdentifier.value = STUDENTS.hyunsuk.nim;
      loginPassword.value = 'hyunsuk2026';
      showToast(`Data demo Choi Hyunsuk (${STUDENTS.hyunsuk.nim}) diisi otomatis!`, 'info');
    });
  }

  if (demoLecturerBtn && loginIdentifier && loginPassword) {
    demoLecturerBtn.addEventListener('click', () => {
      loginIdentifier.value = 'hendra.wijaya@pelitabangsa.ac.id';
      loginPassword.value = 'dosen2026';
      showToast('Data demo Dosen Pengampu diisi otomatis!', 'info');
    });
  }

  if (forgotPasswordBtn) {
    forgotPasswordBtn.addEventListener('click', () => {
      showToast('Tautan pemulihan kata sandi telah dikirim ke email kampus Anda.', 'info');
    });
  }

  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const identifier = loginIdentifier.value.trim();
      const activeRole = document.querySelector('.role-tab.active')?.getAttribute('data-role') || 'mahasiswa';

      if (!identifier) {
        showToast('Silakan masukkan NIM atau Email akun Anda.', 'error');
        return;
      }

      if (activeRole === 'dosen') {
        currentUser = {
          name: 'Dr. Ir. Hendra Wijaya, M.T.',
          role: 'dosen',
          roleLabel: 'Dosen Pengampu UPB',
          idNumber: 'NIDN: 0412088501',
          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'
        };
      } else if (identifier === STUDENTS.hyunsuk.nim || identifier.toLowerCase().includes('hyunsuk')) {
        currentUser = {
          name: STUDENTS.hyunsuk.name,
          nim: STUDENTS.hyunsuk.nim,
          role: 'mahasiswa',
          roleLabel: STUDENTS.hyunsuk.roleLabel,
          avatar: STUDENTS.hyunsuk.avatar,
          semester: 5
        };
        switchStudentProfile('hyunsuk');
      } else {
        currentUser = {
          name: STUDENTS.puput.name,
          nim: identifier.length >= 8 ? identifier : STUDENTS.puput.nim,
          role: 'mahasiswa',
          roleLabel: STUDENTS.puput.roleLabel,
          avatar: STUDENTS.puput.avatar,
          semester: 5
        };
        switchStudentProfile('puput');
      }

      localStorage.setItem('nusa_user', JSON.stringify(currentUser));
      renderAuthUI();
      closeLoginModalDialog();
      showToast(`Berhasil masuk! Selamat datang, ${currentUser.name}.`, 'success');
    });
  }

  function handleLogout() {
    currentUser = null;
    localStorage.removeItem('nusa_user');
    renderAuthUI();
    showToast('Anda telah keluar dari akun PelitaNext.', 'info');
  }

  /* ==========================================================================
     14. DIGITAL KTM MODAL (HOLOGRAM CARD)
     ========================================================================== */

  let ktmStudentKey = 'puput';

  function updateKtmCardUI() {
    const student = STUDENTS[ktmStudentKey];
    if (!student) return;

    if (ktmPhotoImg) ktmPhotoImg.src = student.avatar;
    if (ktmNameDisplay) ktmNameDisplay.textContent = student.name.toUpperCase();
    if (ktmNimDisplay) ktmNimDisplay.textContent = student.nim;

    const barcodeText = document.querySelector('.barcode-text');
    if (barcodeText) barcodeText.textContent = `UPB-${student.nim}-TI-${student.name.toUpperCase().replace(/\s+/g, '-')}`;

    if (btnSwitchKtmStudent) {
      btnSwitchKtmStudent.textContent = ktmStudentKey === 'puput'
        ? '🔄 Ganti Tampilan: Choi Hyunsuk'
        : '🔄 Ganti Tampilan: Puput Novela';
    }
  }

  function openKtmModal() {
    ktmStudentKey = activeStudentKey;
    updateKtmCardUI();
    if (ktmModal) ktmModal.classList.add('active');
  }

  function closeKtmModalDialog() {
    if (ktmModal) ktmModal.classList.remove('active');
  }

  if (closeKtmModal) closeKtmModal.addEventListener('click', closeKtmModalDialog);
  if (ktmModal) {
    ktmModal.addEventListener('click', (e) => {
      if (e.target === ktmModal) closeKtmModalDialog();
    });
  }

  if (btnSwitchKtmStudent) {
    btnSwitchKtmStudent.addEventListener('click', () => {
      ktmStudentKey = ktmStudentKey === 'puput' ? 'hyunsuk' : 'puput';
      updateKtmCardUI();
      showToast(`KTM berganti ke: ${STUDENTS[ktmStudentKey].name}`, 'info');
    });
  }

  /* ==========================================================================
     15. DAILY CODING CHALLENGE QUIZ
     ========================================================================== */

  let quizAnswered = false;

  if (quizOptions) {
    quizOptions.querySelectorAll('.quiz-opt').forEach(opt => {
      opt.addEventListener('click', () => {
        if (quizAnswered) return;
        quizAnswered = true;

        const selected = opt.getAttribute('data-opt');
        if (selected === 'B') {
          opt.classList.add('correct');
          if (quizFeedback) {
            quizFeedback.className = 'quiz-feedback';
            quizFeedback.style.background = 'rgba(16, 185, 129, 0.2)';
            quizFeedback.style.color = '#10b981';
            quizFeedback.textContent = '🎉 BENAR! Event Form_Load dipicu otomatis saat form pertama kali dimuat ke memori.';
            quizFeedback.classList.remove('hidden');
          }
          if (quizPointsBadge) {
            quizPointsBadge.textContent = '✅ +50 XP Diterima!';
          }
          showToast('Selamat! Jawaban kuis Anda benar (+50 Poin XP)', 'success');
        } else {
          opt.classList.add('wrong');
          const correctBtn = quizOptions.querySelector('[data-opt="B"]');
          correctBtn?.classList.add('correct');
          if (quizFeedback) {
            quizFeedback.className = 'quiz-feedback';
            quizFeedback.style.background = 'rgba(244, 63, 94, 0.2)';
            quizFeedback.style.color = '#f43f5e';
            quizFeedback.textContent = '❌ Kurang tepat. Jawaban yang benar adalah B (Form_Load).';
            quizFeedback.classList.remove('hidden');
          }
          showToast('Jawaban kurang tepat. Coba lagi di kuis berikutnya!', 'info');
        }
      });
    });
  }

  /* ==========================================================================
     16. POMODORO STUDY TIMER
     ========================================================================== */

  let pomoTime = 25 * 60;
  let pomoTimer = null;
  let isPomoRunning = false;

  function updatePomoDisplay() {
    const mins = Math.floor(pomoTime / 60);
    const secs = pomoTime % 60;
    if (pomodoroClock) {
      pomodoroClock.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }
  }

  if (btnStartPomo) {
    btnStartPomo.addEventListener('click', () => {
      if (isPomoRunning) return;
      isPomoRunning = true;
      pomoTimer = setInterval(() => {
        if (pomoTime > 0) {
          pomoTime--;
          updatePomoDisplay();
        } else {
          clearInterval(pomoTimer);
          isPomoRunning = false;
          showToast('Waktu belajar 25 menit selesai! Silakan istirahat 5 menit.', 'success');
        }
      }, 1000);
      showToast('Pomodoro Timer dimulai: 25 Menit Fokus Belajar.', 'info');
    });
  }

  if (btnPausePomo) {
    btnPausePomo.addEventListener('click', () => {
      clearInterval(pomoTimer);
      isPomoRunning = false;
      showToast('Pomodoro dijeda.', 'info');
    });
  }

  if (btnResetPomo) {
    btnResetPomo.addEventListener('click', () => {
      clearInterval(pomoTimer);
      isPomoRunning = false;
      pomoTime = 25 * 60;
      updatePomoDisplay();
      showToast('Pomodoro direset ke 25:00.', 'info');
    });
  }

  /* ==========================================================================
     17. COURSES RENDERING, SEARCH & FILTERS
     ========================================================================== */

  function renderCourses() {
    if (!coursesGrid) return;

    const searchTerm = courseSearchInput ? courseSearchInput.value.toLowerCase().trim() : '';

    const filtered = COURSES_DATA.filter(course => {
      const matchCategory = activeCategory === 'all' || course.category === activeCategory;
      const matchSearch = course.title.toLowerCase().includes(searchTerm) ||
        course.code.toLowerCase().includes(searchTerm) ||
        course.lecturer.name.toLowerCase().includes(searchTerm) ||
        course.categoryLabel.toLowerCase().includes(searchTerm);
      return matchCategory && matchSearch;
    });

    if (filtered.length === 0) {
      coursesGrid.innerHTML = '';
      if (emptyCoursesState) emptyCoursesState.classList.remove('hidden');
      return;
    }

    if (emptyCoursesState) emptyCoursesState.classList.add('hidden');

    coursesGrid.innerHTML = filtered.map(course => {
      return `
        <div class="course-card" id="card-${course.id}">
          <div class="course-card-top">
            <div class="course-badges-row">
              <span class="badge-code">${course.code}</span>
              <span class="badge-sks">${course.sks} SKS • Smt ${course.semester}</span>
            </div>
            <h3 class="course-title">${course.title}</h3>
            <p class="course-desc">${course.description}</p>
            
            <div class="course-lecturer-row">
              <img src="${course.lecturer.avatar}" alt="${course.lecturer.name}" class="lecturer-avatar">
              <div class="lecturer-info">
                <h5>${course.lecturer.name}</h5>
                <span>${course.categoryLabel}</span>
              </div>
            </div>
          </div>

          <div class="course-progress-block">
            <div class="progress-header">
              <span>Progres Perkuliahan UPB</span>
              <span class="progress-percent" id="prog-val-${course.id}">${course.progress}%</span>
            </div>
            <div class="progress-track">
              <div class="progress-bar-inner" id="prog-bar-${course.id}" style="width: ${course.progress}%"></div>
            </div>
            <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 0.35rem;">
              <span id="prog-meetings-${course.id}">${course.completedMeetings}</span> dari ${course.totalMeetings} Pertemuan Selesai
            </div>
          </div>

          <div class="course-card-footer">
            <button class="btn btn-secondary btn-sm" onclick="window.nusaLMS.openCourseModal('${course.id}')">
              Silabus & Detail
            </button>
            <button class="btn btn-primary btn-sm" onclick="window.nusaLMS.handleContinueLearning('${course.id}')">
              Lanjut Belajar
            </button>
          </div>
        </div>
      `;
    }).join('');
  }

  if (categoryTabs) {
    categoryTabs.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        categoryTabs.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeCategory = btn.getAttribute('data-category');
        renderCourses();
      });
    });
  }

  if (courseSearchInput) {
    courseSearchInput.addEventListener('input', () => {
      if (clearSearchBtn) {
        clearSearchBtn.style.display = courseSearchInput.value.length > 0 ? 'block' : 'none';
      }
      renderCourses();
    });
  }

  if (clearSearchBtn && courseSearchInput) {
    clearSearchBtn.addEventListener('click', () => {
      courseSearchInput.value = '';
      clearSearchBtn.style.display = 'none';
      renderCourses();
    });
  }

  if (resetFilterBtn) {
    resetFilterBtn.addEventListener('click', () => {
      activeCategory = 'all';
      if (courseSearchInput) courseSearchInput.value = '';
      if (clearSearchBtn) clearSearchBtn.style.display = 'none';
      if (categoryTabs) {
        categoryTabs.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        categoryTabs.querySelector('[data-category="all"]')?.classList.add('active');
      }
      renderCourses();
    });
  }

  /* ==========================================================================
     18. INTERACTIVE "LANJUT BELAJAR" ACTION
     ========================================================================== */

  function handleContinueLearning(courseId) {
    const course = COURSES_DATA.find(c => c.id === courseId);
    if (!course) return;

    if (course.completedMeetings < course.totalMeetings) {
      course.completedMeetings += 1;
      course.progress = Math.min(100, Math.round((course.completedMeetings / course.totalMeetings) * 100));

      const valElem = document.getElementById(`prog-val-${course.id}`);
      const barElem = document.getElementById(`prog-bar-${course.id}`);
      const meetElem = document.getElementById(`prog-meetings-${course.id}`);

      if (valElem) valElem.textContent = `${course.progress}%`;
      if (barElem) barElem.style.width = `${course.progress}%`;
      if (meetElem) meetElem.textContent = course.completedMeetings;

      showToast(`Progres diperbarui! Pertemuan ${course.completedMeetings} mata kuliah "${course.title}" telah diselesaikan.`, 'success');
    } else {
      showToast(`Mata kuliah "${course.title}" sudah 100% selesai. Luar biasa!`, 'info');
    }
  }

  /* ==========================================================================
     19. COURSE DETAIL MODAL
     ========================================================================== */

  function openCourseModal(courseId) {
    const course = COURSES_DATA.find(c => c.id === courseId);
    if (!course || !courseModal || !courseModalContent) return;

    courseModalContent.innerHTML = `
      <span class="modal-course-badge">${course.code} • ${course.categoryLabel}</span>
      <h2 class="modal-course-title">${course.title}</h2>
      
      <div class="modal-course-meta">
        <span>👨‍🏫 <strong>Dosen:</strong> ${course.lecturer.name}</span>
        <span>⚖️ <strong>Bobot:</strong> ${course.sks} SKS (${course.type})</span>
        <span>📅 <strong>Semester:</strong> ${course.semester}</span>
        <span>🎯 <strong>Progres:</strong> ${course.progress}% Selesai</span>
      </div>

      <div class="modal-tabs">
        <button class="modal-tab-btn active" data-mod-tab="syllabus">Rencana 16 Pertemuan & Silabus</button>
        <button class="modal-tab-btn" data-mod-tab="tasks">Tugas & Dropzone</button>
        <button class="modal-tab-btn" data-mod-tab="lecturer">Kontak Dosen UPB</button>
      </div>

      <div id="modalTabSyllabus" class="modal-tab-content">
        <div class="syllabus-timeline">
          ${course.syllabus.map(item => `
            <div class="syllabus-item">
              <div class="syllabus-num">${item.meeting}</div>
              <div class="syllabus-info">
                <h5>Pertemuan ${item.meeting}: ${item.title}</h5>
                <p>Status: ${item.status === 'completed' ? '✅ Selesai' : (item.status === 'current' ? '⏳ Sedang Berlangsung' : '🔒 Belum Terbuka')}</p>
              </div>
              <div class="syllabus-actions">
                <button class="btn btn-secondary btn-sm" onclick="window.nusaLMS.showToast('Mengunduh materi Pertemuan ${item.meeting} (Modul PDF/Slide)...', 'info')">
                  📥 Unduh Modul
                </button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <div id="modalTabTasks" class="modal-tab-content hidden">
        <div style="background: var(--bg-surface-subtle); border: 1px solid var(--border); border-radius: var(--radius-md); padding: 1.25rem; margin-bottom: 1rem;">
          <h4 style="color: var(--text-main); margin-bottom: 0.35rem;">📌 Tugas Besar: Prototipe Aplikasi Desktop GUI Modern</h4>
          <p style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 0.75rem;">
            Rancang antarmuka desktop modern, hubungkan ke database, sertakan file laporan PDF dan repositori GitHub.
          </p>
          <div style="display: flex; justify-content: space-between; align-items: center; font-size: 0.8rem; font-weight: 700;">
            <span style="color: var(--flame-red);">Batas Pengumpulan: 14 Desember 2026, 23:59 WIB</span>
            <button class="btn btn-primary btn-sm" onclick="window.nusaLMS.openTaskUploadModal('${course.code}')">
              📤 Buka Dropzone Tugas
            </button>
          </div>
        </div>
      </div>

      <div id="modalTabLecturer" class="modal-tab-content hidden">
        <div style="display: flex; gap: 1.25rem; align-items: center; background: var(--bg-surface-subtle); padding: 1.25rem; border-radius: var(--radius-md); border: 1px solid var(--border);">
          <img src="${course.lecturer.avatar}" alt="${course.lecturer.name}" style="width: 72px; height: 72px; border-radius: var(--radius-md); object-fit: cover;">
          <div>
            <h4 style="font-size: 1.1rem; color: var(--text-main);">${course.lecturer.name}</h4>
            <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 0.5rem;">${course.lecturer.title}</p>
            <p style="font-size: 0.85rem; color: var(--cyan);">✉️ ${course.lecturer.email}</p>
            <div style="margin-top: 0.75rem;">
              <button class="btn btn-secondary btn-sm" onclick="window.nusaLMS.showToast('Membuka sesi konsultasi akademik daring UPB...', 'info')">
                Kirim Pesan Konsultasi
              </button>
            </div>
          </div>
        </div>
      </div>
    `;

    const tabBtns = courseModalContent.querySelectorAll('.modal-tab-btn');
    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const tabKey = btn.getAttribute('data-mod-tab');
        courseModalContent.querySelector('#modalTabSyllabus').classList.toggle('hidden', tabKey !== 'syllabus');
        courseModalContent.querySelector('#modalTabTasks').classList.toggle('hidden', tabKey !== 'tasks');
        courseModalContent.querySelector('#modalTabLecturer').classList.toggle('hidden', tabKey !== 'lecturer');
      });
    });

    courseModal.classList.add('active');
  }

  function closeCourseModalDialog() {
    if (courseModal) courseModal.classList.remove('active');
  }

  if (closeCourseModal) closeCourseModal.addEventListener('click', closeCourseModalDialog);
  if (courseModal) {
    courseModal.addEventListener('click', (e) => {
      if (e.target === courseModal) closeCourseModalDialog();
    });
  }

  /* ==========================================================================
     20. PRESENSI DIGITAL CEPAT
     ========================================================================== */

  function openAttendanceModal() {
    const student = STUDENTS[activeStudentKey] || STUDENTS.puput;
    if (attendStudentDisplay) {
      attendStudentDisplay.textContent = `${student.name} (NIM: ${student.nim})`;
    }
    if (liveAttendClock) {
      const now = new Date();
      liveAttendClock.textContent = now.toLocaleDateString('id-ID', {
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
        hour: '2-digit', minute: '2-digit'
      }) + ' WIB';
    }
    if (attendanceModal) attendanceModal.classList.add('active');
  }

  function closeAttendanceModalDialog() {
    if (attendanceModal) attendanceModal.classList.remove('active');
  }

  if (closeAttendanceModal) closeAttendanceModal.addEventListener('click', closeAttendanceModalDialog);
  if (attendanceModal) {
    attendanceModal.addEventListener('click', (e) => {
      if (e.target === attendanceModal) closeAttendanceModalDialog();
    });
  }

  if (btnSubmitAttendance) {
    btnSubmitAttendance.addEventListener('click', () => {
      const student = STUDENTS[activeStudentKey] || STUDENTS.puput;
      showToast(`Presensi Berhasil! Kehadiran ${student.name} tercatat resmi di BAAK UPB untuk kelas hari ini.`, 'success');
      closeAttendanceModalDialog();
    });
  }

  /* ==========================================================================
     21. TRANSKRIP & KHS MODAL
     ========================================================================== */

  function openKhsModal() {
    const student = STUDENTS[activeStudentKey] || STUDENTS.puput;
    if (!khsModal || !khsModalBody) return;

    khsModalBody.innerHTML = `
      <div style="background: var(--bg-surface-subtle); border: 1px solid var(--border); border-radius: var(--radius-md); padding: 1rem 1.25rem; margin-bottom: 1.25rem; display: flex; align-items: center; gap: 1rem;">
        <img src="${student.avatar}" alt="${student.name}" style="width: 56px; height: 56px; border-radius: var(--radius-md); object-fit: cover; border: 2px solid var(--cyan);">
        <div>
          <h4 style="margin: 0; color: var(--text-main); font-size: 1.1rem;">${student.name}</h4>
          <p style="margin: 2px 0 0; color: var(--text-muted); font-size: 0.85rem;">NIM: <strong>${student.nim}</strong> • ${student.prodi}</p>
          <span style="font-size: 0.775rem; color: var(--cyan); font-weight: 700;">Universitas Pelita Bangsa (UPB) Cikarang</span>
        </div>
      </div>

      <table class="khs-table">
        <thead>
          <tr>
            <th>Kode</th>
            <th>Mata Kuliah</th>
            <th>SKS</th>
            <th>Nilai</th>
            <th>Bobot</th>
          </tr>
        </thead>
        <tbody>
          ${student.khs.map(item => `
            <tr>
              <td><strong>${item.code}</strong></td>
              <td>${item.title}</td>
              <td>${item.sks} SKS</td>
              <td><span class="badge-grade ${item.grade.startsWith('A') ? 'grade-a' : 'grade-b'}">${item.grade}</span></td>
              <td>${item.point}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>

      <div class="khs-summary-box">
        <div class="khs-sum-item">
          <h5>Total SKS Lulus</h5>
          <strong>${student.sks} SKS</strong>
        </div>
        <div class="khs-sum-item">
          <h5>Indeks Prestasi (IPK)</h5>
          <strong>${student.ipk.split(' ')[0]}</strong>
        </div>
        <div class="khs-sum-item">
          <h5>Predikat</h5>
          <strong style="color: var(--emerald);">CUMLAUDE</strong>
        </div>
      </div>

      <div style="display: flex; justify-content: flex-end; gap: 0.75rem; margin-top: 1.5rem;">
        <button class="btn btn-secondary btn-sm" onclick="window.nusaLMS.showToast('Mengunduh KHS resmi bertanda tangan digital BAAK UPB (PDF)...', 'info')">
          📥 Cetak / Unduh KHS (PDF)
        </button>
        <button class="btn btn-primary btn-sm" onclick="document.getElementById('khsModal').classList.remove('active')">
          Tutup
        </button>
      </div>
    `;

    khsModal.classList.add('active');
  }

  function closeKhsModalDialog() {
    if (khsModal) khsModal.classList.remove('active');
  }

  if (closeKhsModal) closeKhsModal.addEventListener('click', closeKhsModalDialog);
  if (khsModal) {
    khsModal.addEventListener('click', (e) => {
      if (e.target === khsModal) closeKhsModalDialog();
    });
  }

  /* ==========================================================================
     22. TASK UPLOAD DROPZONE MODAL
     ========================================================================== */

  function openTaskUploadModal(courseCode) {
    const taskSub = document.getElementById('taskModalSubject');
    if (taskSub) taskSub.textContent = `Mata Kuliah: Pemrograman Visual Desktop (${courseCode || 'TI-501'})`;
    if (fileNamePreview) fileNamePreview.textContent = '';
    if (taskUploadModal) taskUploadModal.classList.add('active');
  }

  function closeTaskUploadModalDialog() {
    if (taskUploadModal) taskUploadModal.classList.remove('active');
  }

  if (closeTaskUploadModal) closeTaskUploadModal.addEventListener('click', closeTaskUploadModalDialog);
  if (taskUploadModal) {
    taskUploadModal.addEventListener('click', (e) => {
      if (e.target === taskUploadModal) closeTaskUploadModalDialog();
    });
  }

  if (fileUploadInput) {
    fileUploadInput.addEventListener('change', (e) => {
      if (e.target.files && e.target.files[0]) {
        if (fileNamePreview) {
          fileNamePreview.textContent = `📄 File terpilih: ${e.target.files[0].name} (${(e.target.files[0].size / 1024).toFixed(1)} KB)`;
        }
      }
    });
  }

  if (btnSubmitTaskFile) {
    btnSubmitTaskFile.addEventListener('click', () => {
      const student = STUDENTS[activeStudentKey] || STUDENTS.puput;
      showToast(`Tugas berhasil dikirim oleh ${student.name}! Bukti tanda terima telah diterbitkan.`, 'success');
      closeTaskUploadModalDialog();
    });
  }

  /* ==========================================================================
     23. SCHEDULE SECTION LOGIC
     ========================================================================== */

  function renderSchedule() {
    if (!scheduleCardContainer) return;

    const items = SCHEDULE_DATA[activeScheduleDay] || [];

    if (items.length === 0) {
      scheduleCardContainer.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">☕</div>
          <h3>Tidak Ada Jadwal Kuliah</h3>
          <p>Tidak ada agenda kelas perkuliahan di hari ${activeScheduleDay.toUpperCase()}. Manfaatkan untuk belajar mandiri!</p>
        </div>
      `;
      return;
    }

    scheduleCardContainer.innerHTML = items.map(item => {
      return `
        <div class="schedule-item">
          <div class="schedule-time-box">
            <span class="schedule-time">${item.time}</span>
            <span class="schedule-type-badge ${item.type}">${item.typeLabel}</span>
          </div>

          <div class="schedule-details">
            <h4>${item.title} (${item.code})</h4>
            <div class="schedule-meta-line">
              <span>📍 ${item.room}</span>
              <span>👨‍🏫 ${item.lecturer}</span>
            </div>
          </div>

          <div>
            <button class="btn btn-primary btn-sm" onclick="window.nusaLMS.showToast('Menghubungkan ke ruang kelas virtual ${item.code} UPB...', 'info')">
              Masuk Kelas
            </button>
          </div>
        </div>
      `;
    }).join('');
  }

  if (scheduleDaysNav) {
    scheduleDaysNav.querySelectorAll('.day-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        scheduleDaysNav.querySelectorAll('.day-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        activeScheduleDay = tab.getAttribute('data-day');
        renderSchedule();
      });
    });
  }

  /* ==========================================================================
     24. ANNOUNCEMENTS RENDERING & MODAL
     ========================================================================== */

  function renderAnnouncements() {
    if (!announcementsGrid) return;

    const filtered = ANNOUNCEMENTS_DATA.filter(ann => {
      return activeAnnCategory === 'all' || ann.category === activeAnnCategory;
    });

    announcementsGrid.innerHTML = filtered.map(ann => {
      return `
        <div class="announcement-card" onclick="window.nusaLMS.openAnnouncementModal('${ann.id}')">
          <div class="ann-header-row">
            <span class="ann-badge ${ann.category}">${ann.badgeLabel}</span>
            <span class="ann-date">${ann.date}</span>
          </div>
          <h3 class="ann-title">${ann.title}</h3>
          <p class="ann-summary">${ann.summary}</p>
          <span class="ann-read-more">
            Baca Selengkapnya
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </span>
        </div>
      `;
    }).join('');
  }

  if (announcementTabs) {
    announcementTabs.querySelectorAll('.ann-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        announcementTabs.querySelectorAll('.ann-tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeAnnCategory = btn.getAttribute('data-ann-category');
        renderAnnouncements();
      });
    });
  }

  function openAnnouncementModal(annId) {
    const ann = ANNOUNCEMENTS_DATA.find(a => a.id === annId);
    if (!ann || !announcementModal || !announcementModalContent) return;

    announcementModalContent.innerHTML = `
      <div style="margin-bottom: 1rem;">
        <span class="ann-badge ${ann.category}">${ann.badgeLabel}</span>
        <span style="font-size: 0.8rem; color: var(--text-muted); margin-left: 0.75rem;">📅 ${ann.date}</span>
      </div>
      <h2 style="font-size: 1.5rem; font-weight: 800; color: var(--text-main); margin-bottom: 1rem; line-height: 1.3;">${ann.title}</h2>
      <div style="font-size: 0.95rem; color: var(--text-secondary); line-height: 1.7; margin-bottom: 1.5rem;">
        ${ann.content}
      </div>
      <div style="display: flex; justify-content: flex-end; gap: 0.75rem; border-top: 1px solid var(--border); padding-top: 1.25rem;">
        <button class="btn btn-secondary btn-sm" onclick="window.nusaLMS.showToast('Tautan pengumuman resmi UPB disalin ke clipboard!', 'info')">
          Bagikan Pengumuman
        </button>
        <button class="btn btn-primary btn-sm" onclick="document.getElementById('announcementModal').classList.remove('active')">
          Tutup
        </button>
      </div>
    `;

    announcementModal.classList.add('active');
  }

  function closeAnnouncementModalDialog() {
    if (announcementModal) announcementModal.classList.remove('active');
  }

  if (closeAnnouncementModal) closeAnnouncementModal.addEventListener('click', closeAnnouncementModalDialog);
  if (announcementModal) {
    announcementModal.addEventListener('click', (e) => {
      if (e.target === announcementModal) closeAnnouncementModalDialog();
    });
  }

  /* ==========================================================================
     25. FAQ ACCORDION
     ========================================================================== */

  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    if (questionBtn) {
      questionBtn.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        faqItems.forEach(i => i.classList.remove('active'));
        if (!isActive) item.classList.add('active');
      });
    }
  });

  /* ==========================================================================
     26. INITIALIZATION
     ========================================================================== */

  initTheme();
  renderAuthUI();
  renderCourses();
  renderSchedule();
  renderAnnouncements();

  // Scroll active nav link
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');
      const targetNav = document.querySelector(`.nav-link[href*="${sectionId}"]`);

      if (targetNav) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
          targetNav.classList.add('active');
        }
      }
    });
  });

});
