import { useEffect, useRef, useState } from 'react'
import ExplanationCard from './ExplanationCard.jsx'
import FixesCard from './FixesCard.jsx'
import ReactionCard from './ReactionCard.jsx'

function formatResult(result) {
  return [
    'KokGitu — Hasil Analisis',
    '',
    `Ringkasan: ${result.summary}`,
    `Kemungkinan penyebab: ${result.cause}`,
    '',
    'Cara benerinnya:',
    ...result.fixes.map((fix, index) => `${index + 1}. ${fix}`),
    '',
    `Reaksi KokGitu: ${result.reaction}`,
  ].join('\n')
}

function ResultPanel({ result }) {
  const [copyStatus, setCopyStatus] = useState('idle')
  const copyTimerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current)
    }
  }, [])

  async function handleCopy() {
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current)

    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard tidak tersedia')
      await navigator.clipboard.writeText(formatResult(result))
      setCopyStatus('success')
    } catch {
      setCopyStatus('error')
    }

    copyTimerRef.current = window.setTimeout(() => {
      setCopyStatus('idle')
      copyTimerRef.current = null
    }, 1800)
  }

  return (
    <div className="result-panel" aria-live="polite">
      <ExplanationCard summary={result.summary} cause={result.cause} />
      <FixesCard fixes={result.fixes} />
      <ReactionCard reaction={result.reaction} />

      <div className="result-actions">
        <button className="copy-button" type="button" onClick={handleCopy}>
          {copyStatus === 'success' ? 'Tersalin!' : 'Salin Hasil'}
        </button>
        <p className="copy-feedback" aria-live="polite">
          {copyStatus === 'error'
            ? 'Belum bisa menyalin otomatis. Coba pilih teksnya manual.'
            : ''}
        </p>
      </div>
    </div>
  )
}

export default ResultPanel
