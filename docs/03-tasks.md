# Rencana Tugas Implementasi KokGitu

## Daftar isi

- [Aturan pengerjaan](#aturan-pengerjaan)
- [MVP wajib](#mvp-wajib)
- [Nice-to-have](#nice-to-have)
- [Future improvement](#future-improvement)
- [Urutan dua jam pertama](#urutan-dua-jam-pertama)

## Aturan pengerjaan

- Setiap tugas menghasilkan satu perubahan yang dapat diperiksa.
- Gunakan React hooks; jangan menambah state manager.
- Jangan membuat autentikasi atau database.
- Jangan memasang router sampai History dan About benar-benar dibuat.
- Jangan menggabungkan integrasi AI, reveal meme, dan audio dalam satu perubahan besar.
- Meme/audio adalah progressive enhancement: hasil AI harus tetap berguna tanpa keduanya.

## MVP wajib

### Fase 1 — Project setup

#### [ ] T01 — Inisialisasi React + Vite

- **Deskripsi:** Buat proyek React, script dev/build/lint, `.gitignore`, dan struktur awal secukupnya.
- **Hasil:** Aplikasi kosong dapat dijalankan dan dibangun.
- **Prioritas:** P0
- **Dependensi:** Tidak ada.
- **Checklist selesai:**
  - [ ] Dev server berjalan.
  - [ ] Production build berhasil.
  - [ ] Tidak ada dependency di luar kebutuhan dasar.

#### [ ] T02 — Siapkan environment dan kontrak endpoint

- **Deskripsi:** Tambahkan `.env.example`, dokumentasikan `GEMINI_API_KEY`, dan tentukan request/response `/api/analyze`.
- **Hasil:** Secret tidak dibutuhkan oleh bundle frontend.
- **Prioritas:** P0
- **Dependensi:** T01.
- **Checklist selesai:**
  - [ ] `.env.local` diabaikan Git.
  - [ ] Secret tidak memakai awalan `VITE_`.
  - [ ] Contoh environment tidak berisi key asli.

### Fase 2 — Base layout

#### [ ] T03 — Bangun shell dan token visual

- **Deskripsi:** Buat navbar, area main dua kolom, footer, serta token warna/border/shadow neobrutalis.
- **Hasil:** Kerangka Home tampil konsisten tanpa fitur bisnis.
- **Prioritas:** P0
- **Dependensi:** T01.
- **Checklist selesai:**
  - [ ] Struktur landmark semantic tersedia.
  - [ ] Fokus keyboard terlihat.
  - [ ] Layout tidak overflow pada lebar desktop umum.

### Fase 3 — Error input form

#### [ ] T04 — Buat form analisis terkontrol

- **Deskripsi:** Tambahkan textarea error wajib, konteks opsional, pemilih mode, dan tombol submit.
- **Hasil:** Nilai form tersimpan di state hooks dan dapat divalidasi.
- **Prioritas:** P0
- **Dependensi:** T03.
- **Checklist selesai:**
  - [ ] Mode default ditentukan.
  - [ ] Input kosong menampilkan pesan dan fokus yang benar.
  - [ ] Batas panjang input diterapkan.
  - [ ] Tidak ada submit ganda saat loading.

### Fase 4 — AI integration

#### [ ] T05 — Buat Vercel Function Gemini

- **Deskripsi:** Implementasikan `/api/analyze` sebagai fungsi terpisah yang membaca secret server-side, memvalidasi payload, menyusun prompt, memanggil Gemini, dan menormalkan kegagalan.
- **Hasil:** Frontend memperoleh respons tanpa mengekspos API key.
- **Prioritas:** P0
- **Dependensi:** T02.
- **Checklist selesai:**
  - [ ] Hanya metode yang diperlukan diterima.
  - [ ] Ukuran input dibatasi.
  - [ ] Key tidak dikirim ke browser atau log.
  - [ ] Timeout/rate limit/provider error punya status aman.

#### [ ] T06 — Hubungkan frontend ke endpoint

- **Deskripsi:** Buat `aiService` dan `useAnalysis` untuk mengirim error, konteks, serta mode.
- **Hasil:** Form memiliki state idle, loading, success, dan error.
- **Prioritas:** P0
- **Dependensi:** T04, T05.
- **Checklist selesai:**
  - [ ] Tombol dan input merespons loading.
  - [ ] Request ganda dicegah.
  - [ ] Input dipertahankan setelah gagal.

### Fase 5 — AI response parsing

#### [ ] T07 — Validasi keluaran AI secara defensif

- **Deskripsi:** Ekstrak JSON, validasi field/tipe/kategori, batasi panjang, dan isi fallback aman.
- **Hasil:** UI selalu menerima bentuk data yang stabil.
- **Prioritas:** P0
- **Dependensi:** T05.
- **Checklist selesai:**
  - [ ] Code fence JSON dapat ditangani.
  - [ ] Kategori tak dikenal menjadi `default`.
  - [ ] `fixes` kosong mendapat fallback.
  - [ ] HTML mentah tidak dirender.
  - [ ] Respons rusak tidak membuat page crash.

### Fase 6 — Result display

#### [ ] T08 — Tampilkan hasil debugging

- **Deskripsi:** Buat kartu ringkasan, penyebab, perbaikan, reaksi, dan status kosong/error.
- **Hasil:** Informasi utama mudah dipindai dan tetap berguna tanpa aset hiburan.
- **Prioritas:** P0
- **Dependensi:** T06, T07.
- **Checklist selesai:**
  - [ ] Urutan heading logis.
  - [ ] Daftar fixes terbaca untuk teks panjang.
  - [ ] Reaction tidak menggantikan informasi inti.

#### [ ] T09 — Tambah aksi salin dan coba lagi

- **Deskripsi:** Format hasil sebagai teks bersih, gunakan Clipboard API, dan tangani kegagalan.
- **Hasil:** Pengguna dapat menyalin atau mengulang analisis dengan jelas.
- **Prioritas:** P1
- **Dependensi:** T08.
- **Checklist selesai:**
  - [ ] Ada feedback “Tersalin”.
  - [ ] Kegagalan clipboard tidak memengaruhi hasil.
  - [ ] Aksi tidak aktif sebelum ada hasil.

### Fase 7 — Meme catalog

#### [ ] T10 — Definisikan katalog dan pemilih meme

- **Deskripsi:** Petakan kategori ke aset lokal, pilih secara acak, dan catat pilihan terakhir per sesi.
- **Hasil:** Setiap kategori valid menghasilkan path atau fallback yang stabil.
- **Prioritas:** P0
- **Dependensi:** T07; aset manual dari pemilik proyek.
- **Checklist selesai:**
  - [ ] Semua kategori memiliki array katalog.
  - [ ] Kategori kosong jatuh ke `default`.
  - [ ] Meme sama dihindari berturut-turut bila ada alternatif.
  - [ ] Setiap meme memiliki alt text.

### Fase 8 — Surprise stage

#### [ ] T11 — Buat blank stage dan meme reveal

- **Deskripsi:** Tampilkan frame misterius saat idle/loading, lalu ganti dengan meme setelah hasil sukses dan delay singkat.
- **Hasil:** Reveal mengejutkan tanpa menghambat hasil debugging.
- **Prioritas:** P0
- **Dependensi:** T08, T10.
- **Checklist selesai:**
  - [ ] Tidak ada gambar/label yang membocorkan meme sebelum sukses.
  - [ ] Meme lama dibersihkan ketika analisis baru dimulai.
  - [ ] Delay 200–500 ms mudah disetel.
  - [ ] Animasi 300–600 ms dan reduced motion didukung.
  - [ ] Aset gagal menampilkan fallback teks.

### Fase 9 — MP3 sound integration

#### [ ] T12 — Implementasikan audio reveal dan mute

- **Deskripsi:** Putar MP3 satu kali ketika reveal terjadi, sediakan toggle, dan simpan preferensi mute.
- **Hasil:** Audio menambah komedi tanpa menjadi dependency hasil.
- **Prioritas:** P0
- **Dependensi:** T11; aset MP3 lokal.
- **Checklist selesai:**
  - [ ] Audio lama dihentikan dan di-reset sebelum audio baru.
  - [ ] `play()` rejection ditangani tanpa crash.
  - [ ] Tidak ada suara pada page load.
  - [ ] Toggle dapat diakses keyboard dan statusnya jelas.
  - [ ] Mute bertahan setelah refresh.

### Fase 10 — Local history

#### [ ] T13 — Simpan riwayat analisis lokal

- **Deskripsi:** Simpan input, mode, hasil tervalidasi, dan timestamp dengan batas entri.
- **Hasil:** Analisis terbaru dapat dipulihkan pada browser yang sama.
- **Prioritas:** P1
- **Dependensi:** T08.
- **Checklist selesai:**
  - [ ] Data tidak menyertakan secret.
  - [ ] Storage error tidak menggagalkan analisis.
  - [ ] Jumlah/ukuran entri dibatasi.
  - [ ] Pengguna dapat menghapus riwayat.

#### [ ] T14 — Buat History dan About bila masuk increment MVP

- **Deskripsi:** Tambahkan dua halaman sederhana dan baru kemudian router/navigation aktif.
- **Hasil:** Navigasi tidak mengarah ke placeholder kosong.
- **Prioritas:** P1
- **Dependensi:** T13.
- **Checklist selesai:**
  - [ ] History memiliki empty state dan aksi hapus.
  - [ ] About menjelaskan batas AI dan privasi.
  - [ ] Router hanya ditambahkan karena minimal dua view tambahan ada.

### Fase 11 — Responsive styling

#### [ ] T15 — Rapikan desktop dan mobile

- **Deskripsi:** Uji dua kolom desktop, tumpukan mobile, touch target, wrapping, dan ukuran gambar.
- **Hasil:** UI nyaman pada layar besar maupun kecil.
- **Prioritas:** P0
- **Dependensi:** T03, T08, T11.
- **Checklist selesai:**
  - [ ] Tidak ada scroll horizontal pada 320 px.
  - [ ] Surprise stage berada setelah hasil berguna di mobile.
  - [ ] Tombol mudah disentuh.
  - [ ] Dekorasi dikurangi pada layar kecil.

### Fase 12 — Testing

#### [ ] T16 — Uji logika dan alur kritis

- **Deskripsi:** Tambahkan test proporsional untuk parser, pemilih meme, state submit, dan audio; lakukan uji manual browser.
- **Hasil:** Jalur sukses dan kegagalan utama terverifikasi.
- **Prioritas:** P0
- **Dependensi:** T07–T15.
- **Checklist selesai:**
  - [ ] Parser diuji dengan JSON valid/rusak/field hilang.
  - [ ] Pemilih meme diuji untuk kategori kosong dan anti-repeat.
  - [ ] Submit ganda tidak membuat dua request.
  - [ ] Audio gagal tidak merusak hasil.
  - [ ] Keyboard, mobile, mute, dan reduced motion diuji manual.

### Fase 13 — Deployment

#### [ ] T17 — Deploy preview Vercel dengan aman

- **Deskripsi:** Konfigurasi build, serverless function, dan environment Vercel; lakukan smoke test.
- **Hasil:** Preview publik berfungsi tanpa secret bocor.
- **Prioritas:** P0
- **Dependensi:** T05, T16.
- **Checklist selesai:**
  - [ ] Environment disetel di dashboard Vercel.
  - [ ] Source map/bundle diperiksa dari key.
  - [ ] Endpoint hanya menerima payload yang valid.
  - [ ] Refresh dan route yang dirilis tidak 404.
  - [ ] Analisis, reveal, mute, dan fallback diuji di HTTPS.

### Fase 14 — Polish

#### [ ] T18 — Final copy, visual, dan asset audit

- **Deskripsi:** Konsistenkan istilah, kompres aset, cek kredit/hak pakai, dan hilangkan layout shift besar.
- **Hasil:** MVP terasa sengaja dirancang dan siap didemokan.
- **Prioritas:** P1
- **Dependensi:** T17.
- **Checklist selesai:**
  - [ ] Tidak ada label yang membocorkan surprise.
  - [ ] Tone tetap membantu dan tidak menyerang pengguna.
  - [ ] Meme/audio terkompresi dan fallback tersedia.
  - [ ] Console bebas error pada alur normal.

## Nice-to-have

#### [ ] N01 — Tombol replay reveal eksplisit

- **Deskripsi:** Beri replay tanpa memanggil AI lagi.
- **Hasil:** Pengguna dapat mengulang meme/suara secara sadar.
- **Prioritas:** P2
- **Dependensi:** T11, T12.
- **Checklist selesai:**
  - [ ] Tidak autoplay berulang.
  - [ ] Replay menghormati mute dan menghentikan audio sebelumnya.

#### [ ] N02 — Variasi loading copy

- **Deskripsi:** Rotasi kalimat loading dari katalog kecil tanpa interval agresif.
- **Hasil:** Waktu tunggu terasa lebih hidup.
- **Prioritas:** P2
- **Dependensi:** T06.
- **Checklist selesai:**
  - [ ] Copy tetap terbaca screen reader.
  - [ ] Pergantian tidak menyebabkan layout shift.

#### [ ] N03 — Filter kategori History

- **Deskripsi:** Filter lokal sederhana bila jumlah entri cukup banyak.
- **Hasil:** Riwayat lebih mudah dipindai.
- **Prioritas:** P2
- **Dependensi:** T14.
- **Checklist selesai:**
  - [ ] Filter bekerja tanpa database.
  - [ ] Empty state per filter tersedia.

## Future improvement

#### [ ] F01 — Share card hasil

- **Deskripsi:** Buat format berbagi yang menyamarkan input sensitif dan menampilkan ringkasan terpilih.
- **Hasil:** Hasil dapat dibagikan secara sengaja.
- **Prioritas:** P3
- **Dependensi:** MVP stabil dan kebutuhan pengguna tervalidasi.
- **Checklist selesai:**
  - [ ] Ada preview sebelum dibagikan.
  - [ ] Data sensitif tidak ikut otomatis.

#### [ ] F02 — Katalog aset yang dapat dikonfigurasi

- **Deskripsi:** Pisahkan metadata aset bila katalog manual sudah sulit dikelola.
- **Hasil:** Penambahan kategori/aset lebih mudah tanpa mengubah pemilih.
- **Prioritas:** P3
- **Dependensi:** Katalog MVP terbukti terlalu besar.
- **Checklist selesai:**
  - [ ] Tidak menambah database tanpa kebutuhan.
  - [ ] Validasi path dan fallback tetap ada.

## Urutan dua jam pertama

| Waktu | Fokus | Target |
|---|---|---|
| 0–15 menit | T01 | Vite berjalan, build awal lolos. |
| 15–35 menit | T03 | Token CSS dan shell dua kolom terlihat. |
| 35–60 menit | T04 | Form terkontrol, validasi, tiga mode. |
| 60–80 menit | T02 + kontrak T05 | Environment aman dan bentuk payload disepakati. |
| 80–105 menit | T07 dengan fixture lokal | Parser/fallback dapat diuji tanpa menunggu Gemini. |
| 105–120 menit | Awal T08 | Hasil fixture tampil sebagai kartu yang berguna. |

Integrasi API nyata, reveal, dan audio dilanjutkan setelah jalur data lokal stabil. Urutan ini bukan alasan untuk memasukkan key ke frontend sementara.
