# Pengalaman Pengguna KokGitu

## Daftar isi

- [Prinsip pengalaman](#prinsip-pengalaman)
- [Alur end-to-end](#alur-end-to-end)
- [Urutan waktu ideal](#urutan-waktu-ideal)
- [Skenario kegagalan dan pengulangan](#skenario-kegagalan-dan-pengulangan)
- [Pengalaman mobile dan aksesibel](#pengalaman-mobile-dan-aksesibel)
- [Safeguards](#safeguards)
- [Kriteria penerimaan UX](#kriteria-penerimaan-ux)

## Prinsip pengalaman

1. Pengguna mendapat bantuan nyata sebelum punchline.
2. Surprise stage terasa sengaja kosong, bukan fitur yang belum selesai.
3. Setiap aksi memiliki feedback dan setiap kegagalan punya jalan lanjut.
4. Meme dan audio menambah pengalaman, tetapi tidak menentukan keberhasilan analisis.
5. Input pengguna tidak hilang hanya karena jaringan atau provider bermasalah.

## Alur end-to-end

### Kunjungan pertama

Pengguna melihat nama KokGitu, kalimat “Error lagi? KokGitu aja dulu.”, form utama, dan penjelasan singkat. Fokus visual mengarah ke textarea. Di sisi hasil ada empty state informatif dan sebuah frame kosong yang terlihat misterius. Tidak ada gambar atau copy yang membocorkan apa yang akan muncul. Sound toggle menampilkan status default dengan jelas; pilihan default sebaiknya konservatif dan konsisten setelah disepakati.

Pengguna juga melihat pengingat singkat untuk tidak menempel secret atau data pribadi.

### Input

1. Pengguna menempel pesan error atau stack trace.
2. Pengguna boleh memberi konteks: framework, aksi sebelum error, potongan kode relevan, atau hasil yang diharapkan.
3. Pengguna memilih Santai, Roast, atau Ragebait.
4. Pengguna menekan **Kok Bisa?** atau melakukan submit dari keyboard bila tidak membuat textarea sulit dipakai.
5. Bila error kosong, tidak ada request; pesan validasi muncul dan fokus kembali ke textarea.

### Analisis dan loading

- Tombol masuk state loading dan label berubah menjadi kalimat singkat.
- Form dinonaktifkan sementara untuk mencegah perubahan payload dan submit ganda.
- Input masih terlihat agar pengguna tahu apa yang dianalisis.
- Surprise stage tetap blank. Bila sebelumnya berisi meme, meme lama dihapus saat analisis baru dimulai.
- Status literal “Analisis sedang diproses” diumumkan ke teknologi bantu.
- Tidak ada audio selama menunggu.

### Hasil sukses

Hasil berguna tampil lebih dulu: ringkasan, kemungkinan penyebab, dan daftar perbaikan. Pengguna bisa langsung mulai membaca tanpa menunggu animasi. Setelah jeda singkat, reveal dan reaction muncul. Aksi salin serta analisis ulang aktif setelah hasil stabil.

Kategori tidak perlu ditonjolkan sebagai jargon internal; kategori terutama dipakai untuk pemilihan aset.

### Reveal meme

Frame kosong berubah menjadi meme terpilih dalam frame yang sama. Animasi pop/scale/slide/shake dibuat cepat dan tidak menutup kartu hasil. Reveal hanya terjadi setelah analisis yang valid. Ukuran area dijaga agar layout shift tidak berlebihan.

Meme dipilih acak dari kategori keluaran AI. Jika pilihan sama dengan analisis sebelumnya dan kategori punya alternatif, pilih yang lain.

### Timing audio

Audio dipicu bersamaan atau sangat dekat dengan awal animasi meme, satu kali saja. Sebelum play, audio lama dihentikan dan waktu dikembalikan ke awal. Promise dari `audio.play()` selalu ditangani karena browser dapat menolaknya.

Audio tidak diputar saat:

- halaman pertama dibuka;
- pengguna hanya membuka History;
- sound toggle sedang mati;
- hasil gagal diparsing sebagai analisis sukses;
- komponen sekadar re-render.

### Pengalaman mute

Pengguna dapat mengubah **Suara: Nyala/Mati** kapan saja. Mematikan suara saat playback berlangsung harus menghentikan suara saat itu juga. Preferensi disimpan di `localStorage` bila tersedia. Saat mute, seluruh reveal visual dan hasil tetap sama; tidak ada pesan yang menyalahkan pengguna karena mematikan suara.

## Urutan waktu ideal

1. Pengguna menekan **Kok Bisa?**.
2. Tombol masuk loading state.
3. Input dinonaktifkan sementara.
4. Surprise stage tetap blank.
5. Permintaan AI dikirim.
6. Penjelasan, penyebab, dan fixes tampil setelah respons valid.
7. Jeda sekitar 200–500 ms berlangsung.
8. Meme muncul dengan animasi di blank stage.
9. MP3 reaction dimainkan satu kali bila suara aktif dan browser mengizinkan.
10. Roast/reaction menjadi terlihat.
11. Aksi salin dan coba lagi tersedia.

Nilai delay dan durasi animasi dapat dituning setelah uji rasa. Implementasi harus memakai satu sumber state/sequence agar timeout lama tidak mengungkap hasil yang sudah digantikan analisis baru.

## Skenario kegagalan dan pengulangan

### Permintaan AI gagal

- Loading berhenti dan form aktif kembali.
- Input, konteks, serta mode tetap ada.
- Area hasil menunjukkan error singkat, kemungkinan tindakan, dan tombol coba lagi.
- Surprise stage kembali/bertahan blank; tidak ada meme atau suara baru.
- Riwayat tidak menyimpan entri gagal sebagai hasil sukses.

### Parsing respons gagal

- Parser mencoba membersihkan code fence dan memvalidasi bentuk data.
- Jika sebagian field aman tersedia, tampilkan fallback terstruktur yang jujur.
- Jika tidak ada data yang bisa dipercaya, tampilkan error format dan opsi coba lagi.
- Jangan memasukkan HTML mentah atau object tak dikenal ke DOM.

### Aset meme hilang

1. Coba aset lain dalam kategori bila tersedia.
2. Coba katalog `default`.
3. Bila tetap gagal, tampilkan “meme-nya kabur, hasil debug-nya masih aman.”

Penjelasan, fixes, reaction teks, copy, dan history tetap berfungsi.

### MP3 hilang atau ditolak browser

Tangkap error, hentikan usaha playback untuk reveal tersebut, dan lanjut diam-diam. Jangan mengubah hasil sukses menjadi error. Toggle tetap dapat digunakan untuk analisis berikutnya.

### Analisis berulang

- Submit kedua tidak dapat dimulai selama request pertama aktif.
- Ketika analisis baru dimulai setelah request selesai, timer reveal lama dibatalkan, audio lama dihentikan, dan stage dikosongkan.
- Hasil lama tidak boleh memicu audio lagi akibat re-render.
- Pilihan meme terakhir dapat disimpan dalam state sesi untuk mengurangi pengulangan.
- Aksi replay tidak ada pada MVP kecuali tombol khusus sengaja ditambahkan.

### History

- Setelah analisis valid, simpan versi ringkas hasil beserta input, mode, kategori, dan timestamp.
- Batasi jumlah entri agar `localStorage` tidak tumbuh tanpa kontrol.
- Membuka item history menampilkan hasil tanpa autoplay/reveal otomatis. Bila ingin mengulang reveal, pengguna harus menekan aksi eksplisit di versi masa depan.
- Pengguna dapat menghapus satu entri atau semua entri dengan konfirmasi yang proporsional.
- Bila storage diblokir/penuh/rusak, Home tetap bekerja dan history menampilkan state aman.

## Pengalaman mobile dan aksesibel

### Mobile

- Form, hasil, dan surprise stage ditumpuk vertikal.
- Hasil debugging ditempatkan sebelum surprise stage.
- Textarea cukup tinggi, tombol lebar, dan target sentuh besar.
- Meme mengecil mengikuti container tanpa scroll horizontal.
- Dekorasi berlebihan dihilangkan agar performa dan ruang baca tetap baik.
- Keyboard virtual tidak menutupi pesan validasi atau tombol secara permanen.

### Keyboard dan screen reader

- Pengguna dapat mengisi form, memilih mode, submit, mute, menyalin, dan membuka riwayat tanpa mouse.
- Focus state kuat dan urutannya mengikuti layout.
- Saat submit, perubahan status diumumkan singkat.
- Setelah sukses, fokus dapat diarahkan ke heading hasil tanpa memaksa pengguna melewati konten.
- Alt text meme menjelaskan konteks visual secara singkat, tetapi hasil debugging tidak bergantung padanya.
- Sound toggle menyampaikan state, bukan hanya ikon.

### Reduced motion dan sensitivitas audio

- `prefers-reduced-motion` menghilangkan shake/scale besar dan memakai transisi singkat atau instan.
- Tidak ada flashing agresif.
- Mute tersedia sebelum analisis pertama dan dapat menghentikan audio yang sedang berjalan.
- Informasi yang disampaikan suara juga tersedia secara visual.

## Safeguards

- Hentikan audio sebelum memulai suara lain.
- Hormati mute state pada setiap percobaan playback.
- Hormati reduced motion pada setiap reveal.
- Cegah duplicate submission pada UI dan, bila praktis, pada handler.
- Batalkan/abaikan respons request lama jika ada analisis baru yang sah.
- Pertahankan input setelah kegagalan.
- Jangan pernah menyembunyikan hasil berguna di balik meme, overlay, atau animasi.
- Jika audio gagal, lanjut senyap.
- Jika meme gagal, tampilkan fallback sederhana.
- Jika parsing gagal, gunakan hasil fallback aman atau error yang jujur.
- Batasi panjang input dan keluaran; gunakan wrapping/clamping yang tidak menghilangkan fixes penting.
- Bersihkan timer, event listener, dan audio saat komponen unmount.
- Jangan log isi error/konteks pengguna di server secara sengaja.

## Kriteria penerimaan UX

- [ ] Pengguna memahami error tanpa melihat atau mendengar meme.
- [ ] Surprise stage terlihat sengaja blank sebelum analisis.
- [ ] Meme hanya muncul setelah hasil yang berhasil divalidasi.
- [ ] Penjelasan dan fixes muncul sebelum atau tanpa menunggu reveal.
- [ ] Audio hanya dipicu setelah interaksi submit pengguna dan dimainkan paling banyak sekali per hasil.
- [ ] Sound dapat dimatikan kapan saja dan mute menghentikan playback aktif.
- [ ] Dua analisis tidak dapat menghasilkan suara yang tumpang tindih.
- [ ] Kegagalan meme atau MP3 tidak merusak hasil atau halaman.
- [ ] Kegagalan AI mempertahankan input dan menyediakan aksi coba lagi.
- [ ] Respons AI yang rusak tidak menyebabkan crash atau render HTML berbahaya.
- [ ] Teks panjang tidak menciptakan scroll horizontal.
- [ ] Layout tetap dapat digunakan pada layar mobile.
- [ ] Alur inti dapat diselesaikan dengan keyboard.
- [ ] Reduced motion mengurangi animasi reveal secara nyata.
- [ ] Membuka History tidak memainkan audio otomatis.
