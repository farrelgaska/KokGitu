import { useRef, useState } from 'react'
import ResponseModeSelector from './ResponseModeSelector.jsx'

function ErrorForm({
  analysisError,
  context,
  errorMessage,
  isAnalyzing,
  onAnalyze,
  onContextChange,
  onErrorMessageChange,
  onModeChange,
  responseMode,
}) {
  const [validationMessage, setValidationMessage] = useState('')
  const errorInputRef = useRef(null)

  function handleSubmit(event) {
    event.preventDefault()

    if (errorMessage.trim().length < 3) {
      setValidationMessage('Error-nya belum ditempel. AI-nya belum bisa baca pikiran.')
      errorInputRef.current?.focus()
      return
    }

    setValidationMessage('')
    onAnalyze()
  }

  function handleErrorChange(event) {
    onErrorMessageChange(event.target.value)
    if (validationMessage) setValidationMessage('')
  }

  return (
    <section className="input-panel" aria-labelledby="input-heading">
      <div className="eyebrow-row" aria-hidden="true">
        <span>DEBUG MODE</span>
        <span className="status-dot">ONLINE*</span>
      </div>

      <div className="hero-copy">
        <p className="hero-kicker">Error lagi?</p>
        <h1 id="input-heading">KokGitu aja dulu.</h1>
        <p className="hero-subtitle">
          Tempel error-mu, kasih sedikit konteks, biar AI bantu jelasin kenapanya
          dan gimana benerinnya.
        </p>
      </div>

      <form
        className="error-form"
        onSubmit={handleSubmit}
        noValidate
        aria-busy={isAnalyzing}
      >
        <fieldset disabled={isAnalyzing}>
          <div className="field-group">
            <label htmlFor="error-message">Error message / stack trace</label>
            <textarea
              ref={errorInputRef}
              id="error-message"
              name="error-message"
              rows="6"
              maxLength="12000"
              value={errorMessage}
              placeholder="Tempel error atau stack trace di sini..."
              aria-invalid={Boolean(validationMessage)}
              aria-describedby={validationMessage ? 'error-validation' : undefined}
              onChange={handleErrorChange}
            />
            {validationMessage ? (
              <p className="field-error" id="error-validation" role="alert">
                {validationMessage}
              </p>
            ) : null}
          </div>

          <div className="field-group">
            <label htmlFor="coding-context">Konteks (opsional)</label>
            <input
              id="coding-context"
              name="coding-context"
              type="text"
              maxLength="3000"
              value={context}
              placeholder="contoh: lagi mapping data API di React"
              onChange={(event) => onContextChange(event.target.value)}
            />
          </div>

          <ResponseModeSelector
            selectedMode={responseMode}
            onModeChange={onModeChange}
          />
        </fieldset>

        <button
          className="analyze-button"
          type="submit"
          disabled={isAnalyzing}
          aria-busy={isAnalyzing}
        >
          <span>{isAnalyzing ? 'Lagi Diselidiki...' : 'Kok Bisa?'}</span>
          <span aria-hidden="true">→</span>
        </button>

        <p className="loading-helper" aria-live="polite">
          {isAnalyzing
            ? 'lagi menginterogasi stack trace...'
            : 'siap menginterogasi error berikutnya.'}
        </p>

        {analysisError ? (
          <p className="field-error analysis-error" role="alert">
            {analysisError}
          </p>
        ) : null}
      </form>
    </section>
  )
}

export default ErrorForm
