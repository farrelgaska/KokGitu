# KokGitu

**KokGitu** adalah AI debugging assistant berbasis web yang membantu menjelaskan error coding, memperkirakan penyebabnya, dan memberikan langkah perbaikan dengan bahasa yang lebih manusiawi.

Biar proses debugging nggak terlalu menyiksa, pengguna juga bisa memilih gaya jawaban **Santai**, **Roast**, atau **Ragebait**, lengkap dengan video reaksi sebagai elemen kejutan.

## Live Demo

**[Buka KokGitu](https://kokgitu.vercel.app/)**

## Fitur

- Analisis error message dan stack trace menggunakan Gemini
- Penjelasan error dalam bahasa Indonesia yang mudah dipahami
- Kemungkinan penyebab dan langkah perbaikan praktis
- Pilihan mode jawaban:
  - Santai
  - Roast
  - Ragebait
- Video reaksi berdasarkan kategori error
- Kontrol suara video
- Riwayat analisis yang tersimpan secara lokal di browser
- Fitur salin hasil analisis
- Gunakan kembali input dari riwayat
- Desain neobrutalism yang responsif
- Animasi perpindahan halaman
- Tampilan desktop dan mobile

## Cara Kerja

1. Tempel error message, stack trace, atau potongan kode.
2. Tambahkan konteks singkat jika diperlukan.
3. Pilih mode jawaban.
4. Tekan tombol **Kok Bisa?**
5. KokGitu akan menampilkan:
   - ringkasan error;
   - kemungkinan penyebab;
   - langkah perbaikan;
   - reaksi humor;
   - video reaksi sesuai kategori error.

> Hasil AI sebaiknya digunakan sebagai petunjuk awal dan tetap diverifikasi sebelum diterapkan ke project penting.

## Teknologi

- React
- Vite
- React Router
- Gemini API
- Vercel Functions
- Native HTML Video
- Local Storage
- Plain CSS

## Menjalankan Project Secara Lokal

### 1. Clone repository

```bash
git clone https://github.com/farrelgaska/KokGitu.git
cd KokGitu
