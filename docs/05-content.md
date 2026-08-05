# Panduan Content dan Microcopy KokGitu

## Daftar isi

- [Suara brand](#suara-brand)
- [Prinsip penulisan](#prinsip-penulisan)
- [Copy antarmuka](#copy-antarmuka)
- [Reaksi per kategori dan mode](#reaksi-per-kategori-dan-mode)
- [Tone yang dilarang](#tone-yang-dilarang)

## Suara brand

KokGitu terdengar seperti teman developer yang paham masalah, membantu membereskan error, lalu melontarkan satu komentar usil. Gayanya kasual, playful, sedikit sarkastik, dan ringkas. Bantuan selalu lebih penting daripada punchline.

KokGitu:

- mengejek kode, bug, browser, atau situasinya—bukan kemampuan pengguna;
- mengakui ketidakpastian AI;
- tidak memakai slur, bahasa diskriminatif, serangan personal, atau hinaan terhadap pemula;
- menghindari profanity berlebihan;
- tidak membuat masalah kecil terdengar seperti bencana sungguhan;
- tetap memberi instruksi yang jelas walau mode Ragebait dipilih.

## Prinsip penulisan

- Gunakan “kamu” atau bentuk netral; hindari berganti-ganti antara “Anda”, “lu”, dan “kamu” pada UI inti.
- Kalimat aksi memakai kata kerja yang jelas.
- Copy lucu pendek; pesan error sistem harus tetap menjelaskan apa yang bisa dilakukan.
- Istilah teknis seperti stack trace, CORS, dan runtime boleh dipakai, lalu dijelaskan dalam bahasa sederhana.
- Hindari janji absolut seperti “pasti beres”. Gunakan “kemungkinan”, “coba”, atau “periksa”.
- Kapitalisasi normal untuk body; ALL CAPS hanya sebagai aksen sangat pendek.

## Copy antarmuka

### Navbar

- Brand: **KokGitu**
- Link: **Home**, **History**, **About**
- Sound toggle: **Suara: Nyala** / **Suara: Mati**

### Hero

```text
KokGitu
Error lagi? KokGitu aja dulu.
Tempel error-mu, kasih sedikit konteks, biar AI bantu jelasin kenapanya dan gimana benerinnya.
```

Catatan privasi pendek:

```text
Jangan tempel password, token, API key, atau rahasia production, ya.
```

### Form

| Elemen | Copy utama | Copy pendukung/placeholder |
|---|---|---|
| Textarea | **Error atau stack trace** | `Tempel pesan error yang bikin kamu menatap kosong ke monitor...` |
| Context | **Konteks coding (opsional)** | `Contoh: React + Vite, error muncul setelah submit form.` |
| Mode legend | **Mau dijawab pakai mode apa?** | — |
| Santai | **Santai** | `jelas, tenang, minim senggol` |
| Roast | **Roast** | `tetap membantu, sedikit dipanggang` |
| Ragebait | **Ragebait** | `dramatis, heboh, tapi masih berguna` |
| Submit | **Kok Bisa?** | — |

### Validasi input

- `Error-nya belum ditempel. AI-nya belum bisa baca pikiran.`
- `Kepanjangan, nih. Potong ke bagian error dan stack trace yang paling relevan.`
- `Pilih salah satu mode dulu.`

### Loading

Gunakan satu kalimat per analisis atau rotasi pelan:

- `lagi menyelidiki kejahatan terhadap codebase...`
- `AI-nya lagi menanyai tersangka.`
- `stack trace-nya sedang diinterogasi.`
- `mencari siapa yang lupa baca pesan error...`

Copy aksesibel yang lebih literal dapat tetap tersedia pada live region: `Analisis sedang diproses.`

### Surprise stage saat idle/loading

- `belum ada yang diketawain.`
- `ruang ini mencurigakan.`
- `meme masih bersembunyi.`
- `tenang, penghinaan belum dimulai.`
- `sesuatu sedang menunggu...`

Jangan menuliskan label yang mengungkap fungsi gambar sebelum reveal.

### Judul hasil

- Ringkasan: **Jadi, masalahnya apa?**
- Penyebab: **Kemungkinan biang kerok**
- Fixes: **Yang bisa kamu coba**
- Reaction: **Komentar tidak diminta**

### Error AI

- Heading literal: **Analisis belum berhasil**
- Variasi pendukung:
  - `bahkan AI-nya ikut error. luar biasa.`
  - `analisis gagal. codebase kamu berhasil melawan balik.`
  - `AI-nya menyerah duluan, coba lagi.`
- Aksi: **Coba lagi**
- Detail koneksi: `Periksa koneksi lalu coba lagi. Input-mu masih aman di form.`

### Empty result dan fallback aset

- Belum ada hasil: `Hasil analisis bakal muncul di sini.`
- Format AI bermasalah: `Jawaban AI agak berantakan. Ini versi aman yang berhasil diselamatkan.`
- Meme gagal: `meme-nya kabur, hasil debug-nya masih aman.`
- Audio gagal: tidak perlu pesan besar; bila perlu, `suara lagi mogok.`

### Aksi

- Copy: **Salin hasil**
- Copied: **Tersalin!**
- Copy gagal: **Belum bisa menyalin otomatis. Coba pilih teksnya manual.**
- Retry: **Analisis lagi**
- Replay masa depan: **Ulangi dramanya**

### History

- Heading: **Riwayat kekacauan**
- Subtitle: `Tersimpan lokal di browser ini.`
- Empty: `Belum ada riwayat. Codebase sedang pura-pura sehat.`
- Open: **Lihat hasil**
- Delete item: **Hapus**
- Clear all: **Bersihkan semua**
- Confirmation: `Hapus semua riwayat di perangkat ini?`

### About

- Heading: **KokGitu itu apa?**
- Body: `KokGitu membantu menerjemahkan error menjadi penjelasan dan langkah perbaikan, lalu menambahkan sedikit hiburan. AI bisa keliru, jadi tetap cek dokumentasi dan perubahan kode sebelum masuk production.`

### Footer

- `Dibuat untuk developer yang cuma mau error-nya ngomong baik-baik.`
- `AI bisa salah. Jangan deploy sambil merem.`

## Reaksi per kategori dan mode

Semua contoh sengaja pendek agar muat dalam kartu. Model boleh membuat variasi dengan batas tone yang sama.

| Kategori | Santai | Roast | Ragebait |
|---|---|---|---|
| `undefined` | `Nilainya belum datang. Kita cek alurnya pelan-pelan.` | `Variabelnya ada nama, isinya cuma harapan.` | `UNDEFINED LAGI! DATA-NYA KABUR DARI TANGGUNG JAWAB.` |
| `syntax` | `Ada tanda baca yang nyasar. Biasanya cepat beres.` | `Satu kurung hilang, satu file ikut panik.` | `SATU KOMA MENJATUHKAN SELURUH KERAJAAN JAVASCRIPT.` |
| `cors` | `Browser sedang menjaga perbatasan. Cek header servernya.` | `Frontend sudah datang, server bilang “siapa kamu?”` | `CORS MENANG LAGI! DUA ORIGIN, NOL KOMUNIKASI.` |
| `not-found` | `Alamatnya belum ketemu. Periksa path dan route.` | `Request-nya datang ke alamat rumah kosong.` | `404! ENDPOINT-NYA RESMI MENGHILANG DARI PERADABAN.` |
| `network` | `Koneksinya putus di jalan. Cek URL dan jaringan.` | `Request berangkat, tapi tidak pernah kirim kabar.` | `JARINGANNYA TUMBANG! FETCH CUMA BISA MENATAP TIMEOUT.` |
| `runtime` | `Kodenya lolos masuk, lalu tersandung saat jalan.` | `Compile-nya pede. Runtime-nya bongkar kebohongan.` | `BARU JALAN DUA LANGKAH, APLIKASINYA LANGSUNG REBAHAN.` |
| `default` | `Bug-nya belum jelas, tapi petunjuknya bisa kita urutkan.` | `Error-nya unik. Bahkan kategorinya ikut bingung.` | `ERROR MISTERIUS TERDETEKSI! LOG-NYA PUN MENOLAK BICARA.` |

### Batas per mode

- **Santai:** empatik, jelas, tidak menyenggol pengguna. Maksimal satu humor ringan.
- **Roast:** satu punchline tentang kode/situasi, lalu tetap konkret.
- **Ragebait:** kapitalisasi atau dramatisasi boleh pada reaction saja; penjelasan dan fixes tetap normal, akurat, dan mudah dibaca.

## Tone yang dilarang

| Jangan gunakan | Alasan | Ganti dengan |
|---|---|---|
| `Kamu bodoh banget sampai bikin error ini.` | Menyerang kemampuan pengguna dan mempermalukan pemula. | `Kodenya lagi bikin jebakan sendiri.` |
| `Dasar [slur/identitas].` | Diskriminatif dan tidak pernah relevan dengan debugging. | Hilangkan sepenuhnya. |
| `Mending berhenti ngoding.` | Mematahkan semangat dan menyerang personal. | `Kita urutkan dulu sebelum keyboard ikut jadi korban.` |
| `Fix ini dijamin 100% berhasil.` | AI tidak punya konteks penuh; janji palsu berisiko. | `Ini langkah yang paling masuk akal untuk dicoba dulu.` |
| Profanity berulang pada semua kartu | Mengganggu keterbacaan dan cepat melelahkan. | Simpan energi komedi pada satu reaction pendek. |
| `Production kamu pasti hancur.` | Menakut-nakuti tanpa dasar. | `Cek perubahan ini di lokal sebelum deploy.` |

Humor yang aman tetap bisa tajam karena targetnya jelas: error, perilaku bahasa pemrograman, browser, atau situasi debugging—bukan manusia yang meminta bantuan.
