# Product Requirements Document — KokGitu

## Daftar isi

- [Ringkasan produk](#ringkasan-produk)
- [Masalah dan solusi](#masalah-dan-solusi)
- [Tujuan dan non-tujuan](#tujuan-dan-non-tujuan)
- [Pengguna dan use case](#pengguna-dan-use-case)
- [User stories](#user-stories)
- [Layar utama](#layar-utama)
- [Kebutuhan fungsional](#kebutuhan-fungsional)
- [Kebutuhan AI](#kebutuhan-ai)
- [Surprise stage dan audio](#surprise-stage-dan-audio)
- [Kebutuhan non-fungsional](#kebutuhan-non-fungsional)
- [Kegagalan, privasi, dan batas browser](#kegagalan-privasi-dan-batas-browser)
- [Ruang lingkup](#ruang-lingkup)
- [Kriteria sukses](#kriteria-sukses)

## Ringkasan produk

**Nama:** KokGitu

KokGitu adalah asisten debugging berbasis AI yang menjelaskan error, memperkirakan penyebab, memberi langkah perbaikan, lalu menambahkan reaksi lucu sesuai mode pilihan pengguna. Nilai utama tetap bantuan debugging; meme dan suara adalah bonus yang membuat pengalaman lebih berkesan.

## Masalah dan solusi

### Pernyataan masalah

Pesan error dan stack trace sering panjang, teknis, dan sulit diterjemahkan menjadi tindakan—terutama bagi developer pemula atau orang yang sedang terburu-buru. Alat debugging yang ada juga sering terasa kaku dan tidak membantu menurunkan frustrasi.

### Solusi yang diusulkan

Sediakan satu alur sederhana: tempel error, tambahkan konteks bila perlu, pilih nada jawaban, lalu dapatkan penjelasan dan perbaikan terstruktur dari Gemini. Setelah hasil berguna tampil, sebuah meme lokal muncul secara mengejutkan dari surprise stage dengan efek audio opsional.

## Tujuan dan non-tujuan

### Tujuan produk

- Membuat pesan error lebih mudah dipahami dalam waktu singkat.
- Memberi langkah perbaikan yang praktis dan bisa dicoba.
- Menawarkan nada Santai, Roast, atau Ragebait tanpa mengurangi kegunaan hasil.
- Membuat momen reveal lucu yang tidak menghalangi informasi.
- Menyimpan riwayat ringan secara lokal tanpa akun.
- Menyediakan MVP kecil yang realistis untuk dirilis di Vercel.

### Non-tujuan

- Bukan IDE, debugger interaktif, atau pengganti membaca dokumentasi resmi.
- Tidak menjalankan, menyimpan, atau memperbaiki codebase pengguna secara otomatis.
- Tidak menyediakan akun, sinkronisasi lintas perangkat, kolaborasi, atau database.
- Tidak menjamin diagnosis AI selalu benar.
- Tidak mencakup upload repository atau file pada MVP.
- Tidak membangun sistem moderasi atau katalog meme berbasis server.

## Pengguna dan use case

### Target pengguna

- Developer pemula yang butuh terjemahan error dalam bahasa sederhana.
- Pelajar coding yang ingin tahu langkah perbaikan berikutnya.
- Developer berpengalaman yang ingin second opinion cepat dengan pengalaman lebih santai.

### Use case utama

1. Memahami error JavaScript/React yang tidak jelas.
2. Mengurai stack trace dan menemukan kemungkinan akar masalah.
3. Mendapat checklist perbaikan untuk masalah CORS, jaringan, 404, syntax, atau runtime.
4. Menyalin hasil agar dapat dibagikan atau dicoba di editor.
5. Membuka kembali analisis terbaru dari perangkat yang sama.

## User stories

- Sebagai pengguna, saya ingin menempel error agar tidak perlu menjelaskan semuanya dari awal.
- Sebagai pengguna, saya ingin menambah konteks opsional agar analisis lebih relevan.
- Sebagai pengguna, saya ingin memilih gaya respons agar nada jawabannya sesuai suasana.
- Sebagai pengguna, saya ingin penjelasan, penyebab, dan perbaikan dipisah agar cepat dipindai.
- Sebagai pengguna, saya ingin meme muncul setelah hasil agar kejutannya tidak bocor.
- Sebagai pengguna yang sensitif terhadap suara, saya ingin mematikan efek suara kapan saja.
- Sebagai pengguna mobile, saya ingin seluruh konten tetap nyaman dibaca tanpa scroll horizontal.
- Sebagai pengguna, saya ingin input tetap tersimpan di form ketika permintaan gagal agar tidak perlu mengetik ulang.

## Layar utama

### Home

Memuat navbar, heading/hero, textarea error, input konteks opsional, pemilih mode, tombol **Kok Bisa?**, status loading, kartu penjelasan, penyebab, rekomendasi perbaikan, reaksi, surprise stage, sound toggle, serta aksi salin/coba lagi. Sebelum analisis, surprise stage hanya berupa ruang dekoratif kosong dan tidak membocorkan kejutan yang akan muncul.

### History

Menampilkan analisis lokal terbaru, waktu, potongan error, mode, serta aksi buka dan hapus. Data hanya tersedia pada browser/perangkat yang sama. Bila halaman ini belum masuk increment pertama, jangan memasang router hanya untuk placeholder.

### About

Menjelaskan apa yang dilakukan KokGitu, batas akurasi AI, privasi input, dan bahwa meme/audio bersifat hiburan tambahan.

## Kebutuhan fungsional

| ID | Kebutuhan | Prioritas |
|---|---|---|
| FR-01 | Pengguna dapat memasukkan error atau stack trace wajib. | Wajib |
| FR-02 | Pengguna dapat menambah konteks coding opsional. | Wajib |
| FR-03 | Pengguna memilih Santai, Roast, atau Ragebait. | Wajib |
| FR-04 | Form menolak input kosong dan mencegah submit ganda. | Wajib |
| FR-05 | Aplikasi meminta analisis melalui endpoint yang melindungi Gemini API key. | Wajib |
| FR-06 | Hasil menampilkan ringkasan, penyebab, daftar perbaikan, reaksi, dan kategori. | Wajib |
| FR-07 | Pengguna dapat menyalin hasil debugging. | Wajib |
| FR-08 | Surprise stage tetap kosong sampai analisis berhasil. | Wajib |
| FR-09 | Meme dipilih dari aset lokal berdasarkan kategori; kategori tak dikenal memakai default. | Wajib |
| FR-10 | Suara dapat dimute dan preferensinya disimpan lokal. | Wajib |
| FR-11 | Analisis berhasil disimpan ke `localStorage` dengan batas jumlah entri. | Wajib MVP |
| FR-12 | Pengguna dapat melihat dan menghapus riwayat lokal. | Wajib bila History dirilis |

## Kebutuhan AI

Gemini harus diminta memberi JSON ringkas dengan bentuk berikut:

```json
{
  "summary": "string",
  "cause": "string",
  "fixes": ["string"],
  "reaction": "string",
  "category": "undefined | syntax | cors | network | not-found | runtime | default"
}
```

Aturan respons:

- `summary` menjelaskan error dengan bahasa sederhana.
- `cause` menyebut penyebab paling mungkin tanpa mengklaim kepastian palsu.
- `fixes` berisi langkah pendek, terurut, dan praktis; idealnya 2–5 item.
- `reaction` singkat, mengikuti mode, menertawakan kode/situasi—bukan pengguna.
- `category` harus salah satu nilai yang diizinkan.
- Respons tidak perlu Markdown kompleks, HTML, atau field tambahan.
- Panjang tiap field dibatasi di prompt dan UI untuk menjaga layout.

Aplikasi wajib mengekstrak JSON secara defensif, memvalidasi tipe dan kategori, membuang HTML yang tidak diharapkan, serta menyediakan nilai fallback jika field hilang. Hasil mentah AI tidak boleh langsung dipercaya atau dirender dengan `dangerouslySetInnerHTML`.

## Surprise stage dan audio

### Kebutuhan reveal meme

- Sebelum analisis, area tampak sengaja kosong, misterius, atau tidak aktif.
- Area tidak menggunakan ikon placeholder gambar dan tidak diberi label yang membocorkan meme.
- Copy samar seperti “sesuatu sedang menunggu…” boleh digunakan.
- Selama loading, stage tetap blank; tidak menampilkan meme lama sebagai hasil baru.
- Setelah hasil sukses tampil, area yang sama berubah menjadi meme terpilih.
- Reveal memakai pop, scale, slide, atau shake selama kira-kira 300–600 ms.
- Meme tidak boleh menutup penjelasan atau daftar perbaikan.
- Jika aset gagal, tampilkan pesan fallback ringan tanpa merusak hasil.
- Pilihan meme acak dalam kategori dan sebisa mungkin tidak mengulang meme terakhir.

### Kebutuhan audio

- Efek MP3 dimainkan satu kali untuk setiap analisis sukses dan sesudah reveal dipicu.
- Playback merupakan kelanjutan dari submit yang dimulai pengguna, tetapi tetap harus menangani penolakan autoplay browser.
- Audio sebelumnya dihentikan dan posisi playback direset sebelum audio baru dimulai.
- Sound toggle selalu terlihat dan dapat diubah kapan saja.
- Kondisi mute disimpan di `localStorage`.
- Tidak ada autoplay saat halaman dibuka atau riwayat hanya dilihat.
- Replay tidak tersedia secara default; hanya ditambahkan nanti bila ada tombol eksplisit.
- Kegagalan audio diserap dan aplikasi lanjut dalam kondisi senyap.

## Kebutuhan non-fungsional

- **Performa:** UI memberi umpan balik segera setelah submit; aset meme/audio dikompresi dan hanya dimuat saat dibutuhkan bila memungkinkan.
- **Responsif:** desktop-first dengan breakpoint yang menumpuk kolom pada layar kecil.
- **Aksesibilitas:** label input jelas, fokus terlihat, kontrol dapat dipakai dengan keyboard, alt text meme tersedia, kontras memadai, dan reduced motion dihormati.
- **Keandalan:** kegagalan AI, parser, meme, audio, clipboard, atau storage ditangani terpisah.
- **Keamanan:** secret Gemini tidak masuk bundle frontend atau repository; endpoint membatasi ukuran input dan metode request.
- **Kompatibilitas:** menargetkan versi modern Chrome, Edge, Firefox, dan Safari; degradasi anggun untuk clipboard/audio.
- **Pemeliharaan:** React hooks, CSS biasa/Modules, dan katalog statis; tanpa state manager atau database.

## Kegagalan, privasi, dan batas browser

### Penanganan error

- Input kosong: tampilkan pesan dekat textarea dan fokuskan field.
- Request gagal/timeout/rate limit: tampilkan pesan yang bisa ditindaklanjuti dan tombol coba lagi.
- Parsing gagal: tampilkan fallback aman dari teks yang tervalidasi atau pesan bahwa format jawaban bermasalah.
- Meme hilang: gunakan meme kategori `default`, lalu pesan teks bila fallback juga gagal.
- Audio hilang/ditolak: lanjut senyap tanpa mengubah status hasil menjadi gagal.
- `localStorage` penuh/tidak tersedia: hasil tetap berfungsi, riwayat saja yang dilewati.

### Privasi

- Beri pengingat agar pengguna tidak menempel token, password, key, data pribadi, atau kode rahasia.
- Kirim hanya error, konteks, dan mode yang diperlukan ke provider AI.
- Jangan membuat klaim bahwa data “tidak pernah disimpan” tanpa memastikan kebijakan provider dan implementasi endpoint.
- Riwayat lokal harus dijelaskan sebagai data pada browser pengguna dan dapat dihapus.
- Log serverless tidak boleh sengaja mencetak isi error atau konteks pengguna.

### Batas browser

- Browser dapat menolak `audio.play()` walau submit berasal dari interaksi pengguna; penolakan harus ditangani.
- Clipboard API dapat memerlukan HTTPS atau izin; sediakan fallback/pesan.
- `localStorage` dapat diblokir pada mode privat atau kebijakan tertentu.
- Animasi dan audio tidak akan identik di semua browser.

## Ruang lingkup

### MVP

- Home lengkap dengan input, tiga mode, Gemini, hasil terstruktur, salin, surprise stage, meme lokal, audio, mute, dan state error/loading.
- History lokal sederhana serta About hanya bila dapat diselesaikan tanpa mengorbankan alur utama.
- Vercel Function atau mekanisme server-side setara untuk secret Gemini.
- Responsif dasar dan aksesibilitas inti.

### Di luar MVP / masa depan

- Replay reveal eksplisit.
- Filter dan pencarian history.
- Pilihan bahasa atau model AI.
- Katalog meme/audio yang lebih luas.
- Share card atau export gambar.
- Akun dan sinkronisasi hanya dipertimbangkan bila ada kebutuhan nyata; bukan komitmen roadmap.

## Kriteria sukses

- Pengguna baru dapat mengirim error tanpa instruksi tambahan.
- Hasil sukses selalu memiliki penjelasan dan setidaknya satu langkah perbaikan yang terbaca.
- Meme hanya muncul setelah analisis sukses dan tidak membocorkan reveal sebelumnya.
- Mute bekerja serta tidak ada audio tumpang tindih.
- Kegagalan aset hiburan tidak menggagalkan hasil debugging.
- Secret Gemini tidak ditemukan di bundle frontend atau source control.
- Alur utama dapat dipakai dengan keyboard dan pada layar mobile.
- Dalam pengujian manual MVP, mayoritas skenario error contoh menghasilkan kategori valid atau `default`.
