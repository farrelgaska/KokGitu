# Spesifikasi Desain UI KokGitu

## Daftar isi

- [Arah dan prinsip](#arah-dan-prinsip)
- [Sistem visual](#sistem-visual)
- [Komponen dan state](#komponen-dan-state)
- [Layout desktop](#layout-desktop)
- [Surprise stage](#surprise-stage)
- [Responsif dan mobile](#responsif-dan-mobile)
- [Aksesibilitas](#aksesibilitas)
- [Animasi](#animasi)
- [Wireframe teks](#wireframe-teks)

## Arah dan prinsip

KokGitu memakai neobrutalisme: garis hitam tebal, bidang warna datar, shadow offset, tipografi kuat, dan susunan yang sengaja terasa sedikit “berisik” tetapi tetap mudah dibaca.

1. **Bantuan dulu, lelucon kemudian.** Ringkasan dan perbaikan harus lebih mudah ditemukan daripada meme.
2. **Berani tetapi teratur.** Warna vivid dipakai untuk hierarki, bukan di setiap permukaan.
3. **Terasa buatan developer.** Copy dan detail visual boleh usil, tetapi kontrol tetap jelas.
4. **State harus terbaca.** Loading, error, disabled, focus, dan success tidak hanya dibedakan lewat warna.
5. **Surprise dijaga.** Blank stage tidak boleh terlihat seperti kartu preview gambar.

## Sistem visual

### Palet warna

| Token | Saran | Penggunaan |
|---|---|---|
| `--color-bg` | `#FFF4D8` | Latar warm cream |
| `--color-primary` | `#FFD84D` | Panel input/aksen utama |
| `--color-cta` | `#3D7EFF` | Tombol aksi utama |
| `--color-mint` | `#BDF7D0` | Kartu penjelasan |
| `--color-fix` | `#BFE3FF` | Kartu perbaikan |
| `--color-roast` | `#FFB4D7` | Kartu reaksi |
| `--color-warning` | `#FF9D42` | Warning dan error ringan |
| `--color-surface` | `#FFFFFF` | Permukaan netral |
| `--color-ink` | `#111111` | Teks, border, shadow |

Semua kombinasi teks/latar harus diperiksa kontrasnya. Untuk tombol biru, gunakan teks hitam atau putih berdasarkan hasil pengujian kontras, bukan asumsi visual.

### Tipografi

- Heading: font display sans yang tebal dan playful, dengan fallback `Arial Black`, `Impact`, sans-serif.
- Body/UI: sans-serif yang sangat terbaca, misalnya `Inter`, `Arial`, sans-serif.
- Code/error: monospace seperti `ui-monospace`, `SFMono-Regular`, `Consolas`, monospace.
- Ukuran body dasar: 16 px; line-height sekitar 1.5.
- Batasi heading hero agar tidak mendorong form terlalu jauh ke bawah.
- Bila memakai web font, batasi keluarga/weight dan pastikan fallback tidak merusak layout.

### Spacing

Gunakan skala 4 px: `4, 8, 12, 16, 24, 32, 48, 64`. Jarak internal kartu umumnya 16–24 px. Gap kolom desktop sekitar 24–32 px.

### Border, radius, dan shadow

- Border utama: 3 px solid hitam; 2 px boleh untuk kontrol kecil.
- Radius kartu: 8–12 px. Neobrutalisme tidak harus selalu kotak tajam.
- Shadow default: `6px 6px 0 #111`.
- Shadow kecil: `3px 3px 0 #111` untuk chip/toggle.
- State pressed: translasi 2–3 px dan shadow mengecil, bukan hilang tanpa feedback.

## Komponen dan state

### Tombol

- **Default:** biru elektrik, border 3 px, shadow offset, label tebal.
- **Hover:** sedikit naik atau warna lebih terang; jangan hanya mengganti cursor.
- **Active:** bergeser mengikuti arah shadow.
- **Focus-visible:** outline tambahan minimal 3 px dengan offset.
- **Disabled/loading:** kontras tetap terbaca, cursor sesuai, label berubah, dan `aria-busy` dipakai bila relevan.
- Area klik minimum mendekati 44 × 44 px.

### Form

- Label selalu terlihat; placeholder bukan pengganti label.
- Textarea error memakai font monospace dan tinggi yang cukup untuk stack trace.
- Focus memberi outline tebal yang berbeda dari border dasar.
- Invalid menampilkan pesan spesifik dekat field serta ikon/teks, bukan border oranye saja.
- Input disabled saat request berlangsung, tetapi kontennya tetap dapat dibaca.
- Mode selector berupa tiga tombol radio/chip dengan checked state yang jelas.

### Loading

- Tombol berubah menjadi copy loading dan indikator sederhana.
- Hasil lama dapat tetap terlihat hanya jika jelas bahwa analisis baru sedang berjalan; untuk MVP lebih aman reset hasil aktif dan kembalikan stage ke blank.
- Hindari skeleton meme atau siluet gambar karena membocorkan reveal.
- Tidak ada animasi berputar agresif pada banyak elemen.

### Error

- Error API muncul dekat area hasil dengan latar oranye/putih, heading singkat, penjelasan, dan aksi coba lagi.
- Input pengguna tidak hilang.
- Error aset meme/audio tidak memakai gaya error utama karena hasil analisis tetap sukses.

### Kartu hasil

- Penjelasan memakai mint, perbaikan light blue, dan reaksi pink.
- Judul kartu pendek dan konsisten.
- Daftar perbaikan bernomor agar urutan tindakan jelas.
- Teks panjang membungkus; token/URL/code memakai `overflow-wrap: anywhere` bila perlu.
- Aksi salin diletakkan setelah konten utama, tidak menutupi teks.

## Layout desktop

- Navbar berada di atas dengan logo/nama di kiri, Home/History/About di kanan, serta sound toggle yang mudah ditemukan.
- Hero singkat berada di awal main.
- Area utama memakai dua kolom: panel input kiri sekitar 40–45%, hasil kanan 55–60%.
- Surprise stage berada di bawah kartu hasil atau di sampingnya bila ruang cukup, tetapi tetap berada dalam kolom hasil.
- Footer sederhana berisi identitas proyek dan pengingat ringan tentang akurasi AI.
- Lebar konten maksimum kira-kira 1200–1280 px dengan gutter minimal 24 px.

## Surprise stage

### Sebelum analisis

- Gunakan frame tebal kosong dengan tinggi minimum yang stabil.
- Tampilan harus terasa disengaja lewat warna permukaan, pattern sangat halus, garis dekoratif, atau copy kecil.
- Jangan gunakan ikon image placeholder.
- Jangan gunakan istilah yang mengungkap bahwa meme akan muncul.
- Copy idle yang boleh dipakai:
  - “belum ada yang diketawain.”
  - “ruang ini mencurigakan.”
  - “meme masih bersembunyi.”

### Setelah analisis

- Meme masuk ke area yang sama dengan animasi pop/scale/slide/shake.
- Durasi rekomendasi 300–600 ms dengan easing yang playful.
- Gunakan `object-fit: contain`; jangan memotong punchline gambar.
- Tetapkan batas tinggi agar meme tidak mendorong hasil utama secara ekstrem.
- Bila gambar gagal, frame menampilkan “meme-nya kabur, hasil debug-nya masih aman.”
- Sound toggle tetap terlihat; tidak ada indikator yang menyiratkan suara terus bermain.

## Responsif dan mobile

- Pada breakpoint kira-kira 768–900 px, ubah area utama menjadi satu kolom.
- Urutan mobile: hero → input → hasil penjelasan/penyebab/fixes → reaksi → surprise stage → actions bila sesuai.
- Surprise stage selalu di bawah informasi debugging yang berguna.
- Gutter 16 px dan padding kartu 16 px cukup untuk layar kecil.
- Navigasi dapat membungkus atau memakai menu sederhana hanya bila memang diperlukan.
- Kurangi/lepaskan sticker dekoratif dan shadow besar yang menyebabkan overflow.
- Tombol aksi utama dapat selebar container.
- Gambar memakai `max-width: 100%`; code/URL panjang tidak menambah lebar halaman.

## Aksesibilitas

- Gunakan landmark `header`, `nav`, `main`, dan `footer` serta heading berurutan.
- Semua field memiliki `<label>` yang terhubung.
- Mode menggunakan radio semantic; toggle suara memakai tombol dengan `aria-pressed` atau checkbox.
- Status loading/error/success diumumkan secara wajar melalui live region, tanpa membaca ulang seluruh halaman.
- Meme memiliki alt text yang menjelaskan isi/punchline secara singkat; meme dekoratif murni dapat memakai alt kosong.
- Jangan mengandalkan warna saja untuk state.
- Fokus tidak dipindah secara mengejutkan; setelah sukses, arahkan fokus ke heading hasil bila membantu pengguna keyboard/screen reader.
- Target sentuh cukup besar dan urutan tab mengikuti urutan visual.
- Copy sarkastik tidak boleh menjadi satu-satunya penjelasan error sistem.

## Animasi

- Reveal: 300–600 ms; delay setelah hasil sekitar 200–500 ms.
- Hover/press: 100–180 ms.
- Maksimal satu animasi utama pada satu waktu.
- Hindari flashing, strobo, atau shake panjang/agresif.
- Pada `prefers-reduced-motion: reduce`, hilangkan delay yang tidak perlu dan ganti transform besar dengan fade singkat atau perubahan instan.
- Animasi tidak boleh menahan akses ke copy/fixes.

## Wireframe teks

```text
┌──────────────────────────────────────────────────────────────────┐
│ KOKGITU                 Home  History  About   [Suara: Nyala]    │
└──────────────────────────────────────────────────────────────────┘

  ERROR LAGI? KOKGITU AJA DULU.
  Tempel error-mu, biar kita cari biang keroknya.

┌────────────────────────────┐  ┌──────────────────────────────────┐
│ ERROR / STACK TRACE        │  │ PENJELASAN                      │
│ ┌────────────────────────┐ │  │ ...                              │
│ │                        │ │  └──────────────────────────────────┘
│ └────────────────────────┘ │  ┌──────────────────────────────────┐
│ KONTEKS (OPSIONAL)         │  │ KEMUNGKINAN PENYEBAB & FIXES     │
│ ┌────────────────────────┐ │  │ 1. ...                           │
│ └────────────────────────┘ │  │ 2. ...                           │
│ [Santai] [Roast] [Ragebait]│  └──────────────────────────────────┘
│       [ KOK BISA? ]        │  ┌──────────────────────────────────┐
└────────────────────────────┘  │ REAKSI                           │
                                └──────────────────────────────────┘
                                ┌──────────────────────────────────┐
                                │                                  │
                                │    ruang ini mencurigakan.       │
                                │                                  │
                                └──────────────────────────────────┘
                                [Salin hasil] [Coba lagi]

┌──────────────────────────────────────────────────────────────────┐
│ KokGitu — AI bisa keliru; cek lagi sebelum ubah production.      │
└──────────────────────────────────────────────────────────────────┘
```
