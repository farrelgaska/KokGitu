function SoundToggle({ isSoundEnabled, onToggle }) {
  return (
    <button
      className={`sound-toggle${isSoundEnabled ? ' is-on' : ''}`}
      type="button"
      aria-pressed={isSoundEnabled}
      onClick={onToggle}
    >
      <span className="sound-indicator" aria-hidden="true" />
      Suara: {isSoundEnabled ? 'Nyala' : 'Mati'}
    </button>
  )
}

export default SoundToggle
