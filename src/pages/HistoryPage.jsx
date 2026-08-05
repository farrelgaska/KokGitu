import { useState } from 'react'
import { Link } from 'react-router-dom'
import AppLayout from '../components/layout/AppLayout.jsx'
import {
  clearHistory,
  deleteHistoryEntry,
  readHistory,
} from '../utils/historyStorage.js'

const dateFormatter = new Intl.DateTimeFormat('id-ID', {
  dateStyle: 'medium',
  timeStyle: 'short',
})

function formatDate(dateValue) {
  const date = new Date(dateValue)
  return Number.isNaN(date.getTime()) ? 'Waktu tidak diketahui' : dateFormatter.format(date)
}

function HistoryPage({ isSoundEnabled, onSoundToggle }) {
  const [history, setHistory] = useState(readHistory)

  function handleDelete(entryId) {
    if (deleteHistoryEntry(entryId)) {
      setHistory((currentHistory) =>
        currentHistory.filter((entry) => entry.id !== entryId),
      )
    }
  }

  function handleClear() {
    if (!window.confirm('Hapus semua riwayat analisis?')) return

    if (clearHistory()) setHistory([])
  }

  return (
    <AppLayout isSoundEnabled={isSoundEnabled} onSoundToggle={onSoundToggle}>
      <section className="history-page" aria-labelledby="history-heading">
        <div className="history-header">
          <div>
            <p className="history-kicker">ARSIP ERROR LOKAL</p>
            <h1 id="history-heading">History</h1>
            <p>Tersimpan di browser ini. Maksimal 20 analisis terbaru.</p>
          </div>
          {history.length > 0 ? (
            <button className="danger-button" type="button" onClick={handleClear}>
              Hapus Semua
            </button>
          ) : null}
        </div>

        {history.length === 0 ? (
          <div className="history-empty">
            <span aria-hidden="true">{'{0}'}</span>
            <h2>Belum ada barang bukti.</h2>
            <p>Hasil analisis yang berhasil bakal muncul di sini.</p>
            <Link className="primary-link-button" to="/">
              Analisis Error
            </Link>
          </div>
        ) : (
          <div className="history-list">
            {history.map((entry, index) => (
              <article className="history-item" key={entry.id}>
                <div className="history-item__meta">
                  <span>CASE #{String(history.length - index).padStart(2, '0')}</span>
                  <time dateTime={entry.createdAt}>{formatDate(entry.createdAt)}</time>
                </div>
                <pre>{entry.errorMessage}</pre>
                <p className="history-item__summary">{entry.result.summary}</p>
                <div className="history-item__tags" aria-label="Metadata analisis">
                  <span>{entry.responseMode}</span>
                  <span>{entry.result.category}</span>
                </div>
                <div className="history-item__actions">
                  <Link className="secondary-link-button" to={`/history/${entry.id}`}>
                    Buka Detail
                  </Link>
                  <button
                    className="text-danger-button"
                    type="button"
                    onClick={() => handleDelete(entry.id)}
                  >
                    Hapus
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </AppLayout>
  )
}

export default HistoryPage
