# PelitaNext LMS (v3.0 Cyber Multi-Page Edition)
### Universitas Pelita Bangsa (UPB) - Kampus Cikarang

> **Tugas Mata Kuliah:** Pemrograman Visual Desktop (Semester 5)  
> **Tema:** Desain & Pengembangan Halaman Depan & Sistem Multi-Halaman Learning Management System (LMS) Kampus yang Modern, Menarik, Futuristik, dan Sangat Mudah Digunakan Mahasiswa.  
> **Original Creator & Watermark:** **Puput Novela (NIM: 312410470)** - S1 Teknik Informatika, Fakultas Teknik, Universitas Pelita Bangsa  
> **International Guest Student Profile:** **Choi Hyunsuk (Treasure)** (NIM: 312410499)  
> **Falsafah Budaya Kampus UPB:** **MEGAH** *(Mandiri • Edukatif • Gigih • Adaptif • Harmonis)*

---

## 📌 Ringkasan Pembaruan Arsitektur Multi-Halaman

Sesuai dengan instruksi terbaru, seluruh fitur **tidak lagi ditumpuk dalam 1 halaman tunggal**. Sistem telah dikembangkan dan dipecah menjadi **arsitektur multi-halaman mandiri (*dedicated subpages*)**, di mana setiap menu dan kartu pada portal beranda berfungsi untuk **masuk langsung ke halaman khusus yang memiliki fitur interaktif lengkap**:

```text
Homepage LMS/
│
├── index.html                   # 🏠 Portal Dashboard Utama (Hub Navigasi Layanan Akademik)
├── courses.html                 # 📚 Halaman Katalog Mata Kuliah & Silabus 16 Pertemuan
├── jadwal.html                  # 📅 Halaman Jadwal Kuliah Mingguan & Kelas Zoom Virtual
├── presensi.html                # 📝 Halaman Presensi Kehadiran Digital (Jam Live & GPS Cikarang)
├── tugas.html                   # 📤 Halaman Portal Pengumpulan Tugas & Dropzone Berkas
├── transkrip.html               # 📊 Halaman Kartu Hasil Studi (KHS) & Simulator IPK
├── ktm.html                     # 🎴 Halaman KTM Digital 3D Holografik (Flip Depan/Belakang)
├── tools.html                   # ⏱️ Halaman Study Hub (Pomodoro Timer & Kuis Visual Desktop)
├── login.html                   # 🔐 Halaman Portal Masuk SSO Sivitas Akademika
│
├── css/
│   └── style.css                # Desain Cyber-Glassmorphism, Dark/Light Mode, Responsif, Cetak PDF
│
├── js/
│   ├── shared.js                # Core State Management (Mahasiswa, Tema, Lo-Fi Synth, Watermark)
│   └── main.js                  # Logika komponen & repositori data
│
└── assets/                      # Aset Gambar Resmi
    ├── logo-pelita-bangsa.png   # Logo Resmi Universitas Pelita Bangsa (Globe + Api Obor MEGAH)
    ├── puput-novela.jpeg        # Foto profil asli Puput Novela (NIM: 312410470)
    └── hyunsuk-treasure.jpg     # Foto profil Choi Hyunsuk (Treasure)
```

---

## 🚀 Rincian Fitur Setiap Halaman

### 1. 🏠 Beranda Portal Utama (`index.html`)
- **Executive Student Dashboard**: Menyapa mahasiswa aktif, menampilkan ringkasan IPK 3.92, 114 SKS, dan tingkat kehadiran 96%.
- **Portal Navigasi Grid**: Kartu interaktif berdesain *Cyber-Glassmorphism* dengan efek glow untuk langsung melompat ke 8 halaman layanan lainnya.
- **Student Switcher Cepat**: Pilihan beralih akun mahasiswa antara **Puput Novela** dan **Choi Hyunsuk**.
- **Ringkasan Aktivitas Terkini**: Menampilkan pengingat tenggat tugas terdekat dan pengumuman terbaru BAAK UPB.

### 2. 📚 Mata Kuliah & Silabus (`courses.html`)
- **Pencarian Real-Time**: Cari mata kuliah berdasarkan nama, kode (misal `TI-501`), atau nama dosen pengampu.
- **Filter Program Studi**: Kategori Teknik Informatika, Desain UI/UX, dan Bisnis Digital.
- **Interactive Progress Tracker**: Tombol **"Lanjut Belajar +"** untuk menambah progres pertemuan perkuliahan secara real-time.
- **Modal Silabus 16 Pertemuan**: Menampilkan silabus komprehensif mulai dari pertemuan 1 hingga 16 dengan tombol unduh modul materi (.PDF).

### 3. 📅 Jadwal Perkuliahan & Ruangan (`jadwal.html`)
- **Filter Hari Interaktif**: Navigasi hari Senin s/d Sabtu.
- **Informasi Ruang Kampus Cikarang**: Lab Komputer 3 Gedung B (Praktikum Desktop), Ruang Teori Gedung A, Studio Multimedia Gedung C.
- **Simulasi Kelas Live Zoom**: Tombol *Join Zoom Meeting* resmi UPB yang memicu modal telekonferensi virtual.
- **Agenda Kalender Akademik**: Jadwal UTS, batas akhir pengumpulan tugas, dan periode UAS Ganjil.

### 4. 📝 Presensi Kehadiran Digital (`presensi.html`)
- **Jam Digital Presisi Real-Time**: Detik, menit, jam, hari, dan tanggal live server kampus.
- **Verifikasi Geolocation GPS**: Deteksi otomatis radius koordinat Kampus Cikarang (Jl. Inspeksi Kalimalang).
- **Scanner Kamera / QR Code Simultan**: Simulasi pemindaian kode QR presensi dosen.
- **Tabel Rekapitulasi Kehadiran**: Persentase kehadiran per mata kuliah dan status pemenuhan syarat UAS (&ge; 75%).

### 5. 📤 Pengumpulan Tugas & Proyek (`tugas.html`)
- **Filter Kategori Tugas**: Menunggu Pengumpulan, Sudah Dikumpulkan, dan Selesai Dinilai.
- **Tugas Utama**: *TI-501 Pemrograman Visual Desktop* (Rancang GUI Desktop Terintegrasi Modern Theme).
- **Interactive Drag & Drop Dropzone**: Seret dan lepas berkas ZIP/PDF, progress bar simulasi pengunggahan, dan input catatan dosen.
- **Resi Tanda Terima Digital**: Modal bukti penyerahan tugas resmi lengkap dengan ID Resi, timestamp, dan identitas mahasiswa.

### 6. 📊 Transkrip & KHS Nilai (`transkrip.html`)
- **Format Resmi Lembar KHS**: Dokumen transkrip akademik resmi Fakultas Teknik UPB.
- **Rincian Nilai Semester 5**: Mata kuliah TI-501 (Nilai: A / 4.00), TI-502 (A), TI-503 (A-), TI-504 (A), DK-505 (A), MB-506 (A-), MK-507 (A). Total 22 SKS, IPK 3.92, Predikat *Cumlaude*.
- **Simulator Prediksi IPK Kelulusan**: Slider interaktif untuk memperkirakan perolehan IPK akhir.
- **Tombol Cetak PDF**: Format cetak bersih (`@media print`) yang menghilangkan navbar dan tombol saat dicetak.

### 7. 🎴 KTM Digital 3D Holografik (`ktm.html`)
- **Efek Putar 3D (Flip Card)**: Klik kartu atau tombol balik untuk melihat Tampak Depan dan Tampak Belakang kartu.
- **Elemen Smart Card Modern**: Chip EMV metallic, sensor Contactless NFC, logo hologram UPB, dan kode batang barcode.
- **Watermark Stamp**: Tanda air resmi `"WATERMARKED BY PUPUT NOVELA"`.
- **Cetak / Simpan e-KTM**: Siap cetak sebagai kartu tanda mahasiswa digital resmi.

### 8. ⏱️ Study Tools & Kuis AI (`tools.html`)
- **Focus Pomodoro Timer**: Mode Fokus (25 menit), Istirahat Singkat (5 menit), dan Istirahat Panjang (15 menit).
- **Kuis Harian Pemrograman Visual Desktop**: Evaluasi interaktif seputar konsep GUI, MVVM, event handling, dan falsafah MEGAH UPB dengan perolehan skor XP.
- **Code Scratchpad**: Lembar coretan praktikum untuk mencatat sintaks kode C#/GUI dengan fitur salin dan simpan ke browser.

### 9. 🔐 Portal Masuk SSO (`login.html`)
- **Akses Demo 1-Klik**: Masuk cepat sebagai **Puput Novela** atau **Choi Hyunsuk**.
- Form autentikasi resmi terintegrasi enkripsi SSL.

---

## 💎 Fitur Global Terintegrasi pada Setiap Halaman

1. **State Persistence Lintas Halaman (`js/shared.js`)**:
   - Jika pengguna beralih profil mahasiswa dari Puput Novela ke Choi Hyunsuk di halaman manapun, seluruh halaman lain otomatis menyesuaikan data mahasiswa secara permanen via `localStorage`.
2. **Watermark Khusus Puput Novela**:
   - Floating badge di sudut kanan bawah dengan status online berdenyut, foto asli Puput Novela, NIM `312410470`, dan tombol minimalkan/maksimalkan badge.
3. **PelitaLo-Fi Focus Beats**:
   - Pemutar audio ambient synthesizer bertenaga **HTML5 Web Audio API** murni (tanpa file mp3 eksternal) yang dapat diputar di bagian bawah layar pada seluruh halaman.
4. **Pengalih Mode Gelap / Terang**:
   - Mengubah palet warna tema tampilan dan tersimpan otomatis di browser.

---

## 💻 Cara Menjalankan

Aplikasi ini bersifat *stand-alone* murni (HTML5, CSS3, JavaScript):
1. Buka folder `Homepage LMS`.
2. Klik ganda pada [index.html](file:///D:/TUGAS%20SEM%205/PEMOGRAMAN%20VISUAL%20DESKOP/Homepage%20LMS/index.html) di browser (Chrome, Edge, Firefox).
3. Klik tombol-tombol pada beranda untuk langsung masuk ke masing-masing halaman fungsional.

---

## 🎓 Informasi Akademik Pembuat

- **Nama:** **Puput Novela**
- **NIM:** **312410470**
- **Kelas:** TI.22.C.5
- **Program Studi:** Teknik Informatika (S1)
- **Fakultas:** Teknik
- **Universitas:** Universitas Pelita Bangsa (UPB) Cikarang
- **Mata Kuliah:** Pemrograman Visual Desktop (Semester 5)
- **Tahun Akademik:** 2026/2027
