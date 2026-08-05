# Struktur Folder KokGitu

## Daftar isi

- [Tujuan struktur](#tujuan-struktur)
- [Struktur lengkap](#struktur-lengkap)
- [Tanggung jawab folder dan file](#tanggung-jawab-folder-dan-file)
- [Konvensi aset](#konvensi-aset)
- [Aturan struktur MVP](#aturan-struktur-mvp)

## Tujuan struktur

Struktur ini menjaga KokGitu tetap mudah dibaca dan dikembangkan sebagai MVP React + Vite. Pemisahan dibuat berdasarkan fungsi yang benar-benar berbeda, bukan untuk membuat lapisan abstraksi sebanyak mungkin.

## Struktur lengkap

```text
kokgitu/
├── api/
│   └── analyze.js                  # Opsional: Vercel Function untuk melindungi API key
├── docs/
│   ├── 01-folder-structure.md
│   ├── 02-prd.md
│   ├── 03-tasks.md
│   ├── 04-design.md
│   ├── 05-content.md
│   └── 06-experience.md
├── public/
│   ├── memes/
│   │   ├── undefined/
│   │   │   └── undefined-01.webp
│   │   ├── syntax/
│   │   │   └── syntax-01.webp
│   │   ├── cors/
│   │   │   └── cors-01.webp
│   │   ├── network/
│   │   │   └── network-01.webp
│   │   ├── not-found/
│   │   │   └── not-found-01.webp
│   │   ├── runtime/
│   │   │   └── runtime-01.webp
│   │   └── default/
│   │       └── default-01.webp
│   ├── sounds/
│   │   ├── laugh-01.mp3
│   │   ├── bruh-01.mp3
│   │   └── dramatic-01.mp3
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   └── PageShell.jsx
│   │   ├── error-form/
│   │   │   ├── ErrorForm.jsx
│   │   │   ├── ErrorInput.jsx
│   │   │   ├── ContextInput.jsx
│   │   │   └── ModeSelector.jsx
│   │   ├── result/
│   │   │   ├── ResultPanel.jsx
│   │   │   ├── ExplanationCard.jsx
│   │   │   ├── CauseCard.jsx
│   │   │   ├── FixList.jsx
│   │   │   ├── ReactionCard.jsx
│   │   │   └── ResultActions.jsx
│   │   ├── surprise/
│   │   │   ├── SurpriseStage.jsx
│   │   │   ├── EmptyStage.jsx
│   │   │   ├── MemeReveal.jsx
│   │   │   ├── AudioPlayer.jsx
│   │   │   └── SoundToggle.jsx
│   │   └── common/
│   │       ├── Button.jsx
│   │       ├── LoadingState.jsx
│   │       └── ErrorMessage.jsx
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── HistoryPage.jsx
│   │   └── AboutPage.jsx
│   ├── hooks/
│   │   ├── useAnalysis.js
│   │   ├── useAudio.js
│   │   ├── useHistory.js
│   │   └── useLocalStorage.js
│   ├── services/
│   │   ├── aiService.js
│   │   └── analysisPrompt.js
│   ├── utils/
│   │   ├── parseAiResponse.js
│   │   ├── selectMeme.js
│   │   ├── selectSound.js
│   │   └── formatResult.js
│   ├── constants/
│   │   ├── analysis.js
│   │   └── storageKeys.js
│   ├── data/
│   │   ├── memeCatalog.js
│   │   └── soundCatalog.js
│   ├── styles/
│   │   ├── tokens.css
│   │   ├── global.css
│   │   └── animations.css
│   ├── App.jsx
│   └── main.jsx
├── .env.example
├── .env.local                     # Lokal saja, masuk .gitignore
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── README.md
├── vercel.json                    # Hanya bila konfigurasi khusus diperlukan
└── vite.config.js
```

`api/analyze.js` hanya diperlukan bila aplikasi memakai Vercel Function untuk meneruskan permintaan ke Gemini. Jangan memanggil Gemini langsung dari browser menggunakan secret key yang ditanam dalam bundle Vite.

## Tanggung jawab folder dan file

### `public/`

- `memes/`: aset meme lokal yang dikelompokkan berdasarkan kategori keluaran AI. Pemilik proyek meneliti, memeriksa izin penggunaan, dan menambahkan gambarnya secara manual.
- `sounds/`: MP3 pendek untuk efek reveal. Ukuran file perlu dijaga kecil agar respons terasa cepat.
- Aset publik dipanggil dengan path seperti `/memes/syntax/syntax-01.webp`, bukan diimpor sebagai modul React.

### `src/components/`

- `layout/`: kerangka visual bersama seperti navigasi, footer, dan pembungkus halaman.
- `error-form/`: seluruh input analisis. `ErrorForm` mengoordinasikan validasi dan submit, sedangkan input kecil tetap terpisah agar mudah dibaca.
- `result/`: hasil debugging yang berguna—ringkasan, penyebab, perbaikan, reaksi, dan aksi salin.
- `surprise/`: pengalaman blank stage sampai meme muncul. `SurpriseStage` mengatur status kosong/reveal, `EmptyStage` menampilkan ruang misterius, `MemeReveal` menampilkan aset, `AudioPlayer` mengendalikan playback, dan `SoundToggle` mengubah preferensi suara.
- `common/`: elemen yang benar-benar dipakai ulang. Jangan memindahkan komponen ke sini hanya karena ukurannya kecil.

### `src/pages/`

- `HomePage`: alur utama input, hasil, dan surprise stage.
- `HistoryPage`: daftar analisis lokal bila History masuk MVP.
- `AboutPage`: penjelasan singkat produk dan batasannya bila About masuk MVP.
- Router tidak wajib saat hanya Home yang dibuat. Tambahkan router setelah History dan About benar-benar tersedia; sebelum itu navigasi dapat berupa anchor atau elemen nonaktif yang jujur.

### `src/hooks/`

- `useAnalysis`: status idle/loading/success/error dan pencegahan submit ganda.
- `useAudio`: play, stop, mute, dan penanganan kegagalan audio.
- `useHistory`: baca, tambah, dan hapus riwayat lokal.
- `useLocalStorage`: sinkronisasi nilai sederhana seperti preferensi suara.

### `src/services/`

- `aiService`: satu pintu untuk memanggil endpoint analisis dan menormalisasi error jaringan.
- `analysisPrompt`: instruksi keluaran JSON untuk Gemini. Diletakkan terpisah agar prompt mudah ditinjau tanpa mencampurnya dengan UI.

### `src/utils/`

- `parseAiResponse`: memvalidasi JSON dan menghasilkan fallback aman.
- `selectMeme`: memilih aset acak sesuai kategori dan sebisa mungkin menghindari pilihan yang sama berturut-turut.
- `selectSound`: memilih efek pendek yang tersedia.
- `formatResult`: menyiapkan teks hasil untuk disalin.

### `src/constants/` dan `src/data/`

- `constants/`: nilai tetap seperti mode, kategori yang diizinkan, batas panjang input, dan key `localStorage`.
- `data/`: katalog yang memetakan kategori ke path meme atau suara. Katalog ini bukan database dan dapat diedit manual.

### `src/styles/`

- `tokens.css`: warna, jarak, border, shadow, dan font sebagai custom properties.
- `global.css`: reset ringan, style elemen dasar, dan layout umum.
- `animations.css`: animasi pop, shake, atau slide serta aturan `prefers-reduced-motion`.

### Berkas lingkungan

```dotenv
# .env.example
GEMINI_API_KEY=isi_di_environment_deployment
```

Secret hanya dibaca oleh fungsi serverless. Jangan memakai awalan `VITE_` untuk secret karena nilai dengan awalan tersebut diekspos ke bundle frontend. `.env.local` tidak boleh dikomit.

## Konvensi aset

Gunakan huruf kecil, tanda hubung, kategori, dan nomor dua digit:

```text
public/memes/undefined/undefined-01.webp
public/memes/not-found/not-found-02.jpg
public/sounds/bruh-01.mp3
public/sounds/laugh-02.mp3
```

Hindari spasi dan nama seperti `meme-baru-final-beneran.jpg`. Katalog menyimpan path, kategori, teks alternatif, serta kredit/sumber internal bila dibutuhkan.

## Aturan struktur MVP

- Gunakan React hooks; tidak perlu Redux atau state manager tambahan.
- Jangan membuat repository, domain layer, dependency injection, atau design system terpisah untuk alur sekecil ini.
- Pecah file ketika ada tanggung jawab UI atau logika yang jelas, bukan berdasarkan target jumlah baris.
- Mulai dari katalog JavaScript statis dan `localStorage`; tidak perlu database.
- Abstraksi baru harus menyelesaikan pengulangan nyata atau membuat perilaku berisiko lebih mudah diuji.

Struktur yang terlalu terpecah memperlambat perubahan, membuat alur submit sulit dilacak, dan menambah keputusan yang belum diperlukan. Untuk MVP, jalur dari form → endpoint → parser → hasil → reveal harus tetap mudah diikuti.
