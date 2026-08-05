const responseModes = ['Santai', 'Roast', 'Ragebait']

function ResponseModeSelector({ selectedMode, onModeChange }) {
  return (
    <fieldset className="mode-selector">
      <legend>Mode jawaban</legend>
      <div className="mode-options">
        {responseModes.map((mode) => {
          const isSelected = mode === selectedMode

          return (
            <button
              className={`mode-button${isSelected ? ' is-selected' : ''}`}
              type="button"
              key={mode}
              aria-pressed={isSelected}
              onClick={() => onModeChange(mode)}
            >
              <span className="mode-check" aria-hidden="true">
                {isSelected ? '✓' : '·'}
              </span>
              {mode}
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}

export default ResponseModeSelector
