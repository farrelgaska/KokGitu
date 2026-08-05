import { Link, useNavigate, useParams } from 'react-router-dom'
import AppLayout from '../components/layout/AppLayout.jsx'
import ResultPanel from '../components/result/ResultPanel.jsx'
import { deleteHistoryEntry, readHistory } from '../utils/historyStorage.js'

const dateFormatter = new Intl.DateTimeFormat('id-ID', {
  dateStyle: 'full',
  timeStyle: 'short',
})

function HistoryDetailPage({ isSoundEnabled, onSoundToggle }) {
  const { historyId } = useParams()
  const navigate = useNavigate()
  const entry = readHistory().find((historyEntry) => historyEntry.id === historyId)

  function handleReuse() {
    navigate('/', {
      state: {
        historyDraft: {
          errorMessage: entry.errorMessage,
          context: entry.context,
          responseMode: entry.responseMode,
        },
      },
    })
  }

  function handleDelete() {
    if (deleteHistoryEntry(historyId)) navigate('/history', { replace: true })
  }

  return (
    <AppLayout isSoundEnabled={isSoundEnabled} onSoundToggle={onSoundToggle}>
      {!entry ? (
        <section className="history-empty" aria-labelledby="missing-history-heading">
          <span aria-hidden="true">404</span>
          <h1 id="missing-history-heading">Riwayatnya nggak ketemu.</h1>
          <p>Item ini mungkin sudah dihapus atau penyimpanan browser berubah.</p>
          <Link className="primary-link-button" to="/history">
            Kembali ke History
          </Link>
        </section>
      ) : (
        <article className="history-detail">
          <div className="history-detail__topbar">
            <Link className="back-link" to="/history">
              Kembali ke History
            </Link>
            <div className="history-detail__actions">
              <button className="primary-link-button" type="button" onClick={handleReuse}>
                Pakai Lagi di Home
              </button>
              <button className="danger-button" type="button" onClick={handleDelete}>
                Hapus
              </button>
            </div>
          </div>

          <header className="history-detail__header">
            <p className="history-kicker">ARSIP ANALISIS</p>
            <h1>Detail Error</h1>
            <time dateTime={entry.createdAt}>{dateFormatter.format(new Date(entry.createdAt))}</time>
          </header>

          <section className="history-source" aria-labelledby="history-source-heading">
            <div className="history-source__heading">
              <h2 id="history-source-heading">Input awal</h2>
              <div className="history-item__tags">
                <span>{entry.responseMode}</span>
                <span>{entry.result.category}</span>
              </div>
            </div>
            <h3>Error message / stack trace</h3>
            <pre>{entry.errorMessage}</pre>
            <h3>Konteks</h3>
            <p>{entry.context || 'Tidak ada konteks tambahan.'}</p>
          </section>

          <div className="result-heading-row">
            <div>
              <p className="result-kicker">HASIL TERSIMPAN</p>
              <h2>Hasil interogasi.</h2>
            </div>
            <span className="category-chip">{entry.result.category}</span>
          </div>
          <ResultPanel result={entry.result} />
        </article>
      )}
    </AppLayout>
  )
}

export default HistoryDetailPage
