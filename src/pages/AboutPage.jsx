import { Link } from 'react-router-dom'
import AppLayout from '../components/layout/AppLayout.jsx'

const processSteps = [
  {
    number: '01',
    title: 'Tempel error',
    description: 'Masukkan pesan error, stack trace, atau konteks singkat.',
  },
  {
    number: '02',
    title: 'Pilih gaya',
    description: 'Mau dijelasin santai, di-roast, atau sekalian ragebait.',
  },
  {
    number: '03',
    title: 'Baca hasilnya',
    description: 'KokGitu menjelaskan kemungkinan penyebab dan langkah perbaikan.',
  },
  {
    number: '04',
    title: 'Verifikasi sendiri',
    description: 'Coba solusinya di project dan pastikan hasilnya benar.',
  },
]

const audiences = [
  {
    title: 'Pemula',
    description: 'Buat yang masih suka bengong lihat stack trace panjang.',
  },
  {
    title: 'Mahasiswa atau pelajar',
    description: 'Buat bantu memahami error saat belajar atau ngerjain tugas.',
  },
  {
    title: 'Programmer yang lagi capek',
    description:
      'Buat yang sebenarnya bisa debugging, tapi otaknya lagi tinggal 3 persen.',
  },
  {
    title: 'Siapa pun yang penasaran',
    description: 'Buat yang pengin tahu kenapa kodenya tiba-tiba bertingkah.',
  },
]

const differences = [
  {
    title: 'Bahasa lebih manusiawi',
    description: 'Penjelasan dibuat lebih ringkas dan gampang dicerna.',
  },
  {
    title: 'Bisa pilih suasana',
    description: 'Santai, Roast, atau Ragebait. Bug yang sama, suasana interogasinya beda.',
  },
  {
    title: 'Tetap kasih langkah nyata',
    description:
      'Humornya boleh liar, tapi hasilnya tetap harus bisa dipakai buat debugging.',
  },
  {
    title: 'Ada elemen kejutan',
    description:
      'Kadang hasil analisis datang bersama video reaksi yang tidak diminta, tapi mungkin memang pantas.',
  },
]

function SectionHeading({ eyebrow, title, id, description }) {
  return (
    <div className="about-section-heading">
      <p className="about-eyebrow">{eyebrow}</p>
      <h2 id={id}>{title}</h2>
      {description ? <p>{description}</p> : null}
    </div>
  )
}

function AboutPage({ isSoundEnabled, onSoundToggle }) {
  return (
    <AppLayout isSoundEnabled={isSoundEnabled} onSoundToggle={onSoundToggle}>
      <article className="about-page">
        <header className="about-hero">
          <div className="about-hero__copy">
            <p className="about-eyebrow">KENALAN DULU</p>
            <h1>Tentang KokGitu</h1>
            <p className="about-hero__tagline">
              Karena error udah bikin pusing,
              <br />
              jelasinnya jangan ikut bikin pusing.
            </p>
            <p className="about-hero__supporting">
              KokGitu adalah teman debugging berbasis AI yang bantu membaca error,
              menjelaskan kemungkinan penyebab, dan memberi langkah perbaikan dengan
              bahasa yang lebih manusiawi.
            </p>
            <div className="about-actions">
              <Link className="about-button about-button--primary" to="/">
                Coba KokGitu
              </Link>
              <Link className="about-button about-button--secondary" to="/history">
                Lihat Riwayat
              </Link>
            </div>
          </div>

          <div className="about-hero__visual" aria-hidden="true">
            <img src="/brand/kokgitu-kg-logo.png" alt="" />
            <div className="about-mode-strip">
              <span>Santai</span>
              <span>Roast</span>
              <span>Ragebait</span>
            </div>
            <p>BUG MASUK. PENJELASAN KELUAR.</p>
          </div>
        </header>

        <section className="about-intro" aria-labelledby="what-heading">
          <SectionHeading eyebrow="01 / APA" title="KokGitu itu apaan?" id="what-heading" />
          <div className="about-intro__copy">
            <p>KokGitu adalah web assistant buat bantu memahami error coding.</p>
            <p>
              Lu tinggal tempel error message atau stack trace, kasih konteks kalau ada,
              lalu KokGitu bakal bantu jelasin apa yang kemungkinan terjadi dan langkah
              apa yang bisa dicoba.
            </p>
            <aside className="about-highlight">
              <strong>Bukan pengganti programmer.</strong>
              <span>Cuma teman interogasi bug yang kebetulan agak rese.</span>
            </aside>
          </div>
        </section>

        <section className="about-why" aria-labelledby="why-heading">
          <p className="about-eyebrow">02 / KENAPA</p>
          <div>
            <h2 id="why-heading">Kenapa dibikin?</h2>
            <p>
              Banyak error sebenarnya bisa diselesaikan, tapi pesan error sering terlalu
              teknis, terlalu panjang, atau muncul pas otak udah capek.
            </p>
            <blockquote>
              KokGitu dibuat supaya langkah pertama debugging terasa lebih ringan:
              <strong> pahami masalahnya dulu, baru benerin kodenya.</strong>
            </blockquote>
          </div>
        </section>

        <section className="about-section" aria-labelledby="process-heading">
          <SectionHeading
            eyebrow="03 / CARANYA"
            title="Empat langkah. Nggak pakai ritual."
            id="process-heading"
          />
          <div className="about-process-grid">
            {processSteps.map((step) => (
              <article className="about-process-card" key={step.number}>
                <span>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="about-section" aria-labelledby="audience-heading">
          <SectionHeading
            eyebrow="04 / BUAT SIAPA"
            title="Cocok buat siapa?"
            id="audience-heading"
            description="Singkatnya: siapa pun yang pernah menatap error dan berharap dia menjelaskan dirinya sendiri."
          />
          <div className="about-audience-grid">
            {audiences.map((audience) => (
              <article className="about-audience-card" key={audience.title}>
                <h3>{audience.title}</h3>
                <p>{audience.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="about-section" aria-labelledby="difference-heading">
          <SectionHeading eyebrow="05 / BEDANYA" title="Apa bedanya?" id="difference-heading" />
          <div className="about-difference-grid">
            {differences.map((difference, index) => (
              <article className="about-difference-card" key={difference.title}>
                <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{difference.title}</h3>
                  <p>{difference.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="about-reminders" aria-label="Catatan penting">
          <article className="about-reminder about-reminder--ai">
            <p className="about-eyebrow">06 / CATATAN PENTING</p>
            <h2>AI juga bisa salah.</h2>
            <p>
              KokGitu memberi saran berdasarkan error dan konteks yang lu kirim. Kalau
              konteksnya kurang, hasilnya juga bisa meleset. Jangan langsung copy-paste
              semua solusi ke production tanpa dibaca dan diuji dulu.
            </p>
            <strong>Anggap hasilnya sebagai petunjuk, bukan keputusan final.</strong>
          </article>

          <article className="about-reminder about-reminder--privacy">
            <p className="about-eyebrow">07 / PRIVASI</p>
            <h2>Jangan tempel rahasia.</h2>
            <p>
              Jangan masukkan password, API key, token, data pribadi, atau informasi
              sensitif ke kolom error dan konteks. Kirim hanya bagian yang memang
              dibutuhkan untuk membantu analisis.
            </p>
            <strong>Riwayat yang tampil di aplikasi disimpan di browser ini.</strong>
          </article>
        </section>

        <section className="about-final" aria-labelledby="final-heading">
          <div>
            <p className="about-eyebrow">UDAH SIAP?</p>
            <h2 id="final-heading">Bug berikutnya udah nunggu.</h2>
            <p>
              Tempel error-nya.
              <br />
              Kita cari tahu kenapa dia sok misterius.
            </p>
          </div>
          <div className="about-actions">
            <Link className="about-button about-button--primary" to="/">
              Mulai Interogasi
            </Link>
            <Link className="about-button about-button--secondary" to="/history">
              Buka Riwayat
            </Link>
          </div>
          <small>Dibangun sebagai project eksperimen. Dibawa serius secukupnya.</small>
        </section>
      </article>
    </AppLayout>
  )
}

export default AboutPage
