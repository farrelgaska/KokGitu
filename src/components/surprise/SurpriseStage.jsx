import { useEffect, useRef, useState } from 'react'

function SurpriseStage({ videoSrc, isRevealed, isSoundEnabled, isLoading }) {
  const videoRef = useRef(null)
  const [autoplayBlocked, setAutoplayBlocked] = useState(false)
  const [hasVideoError, setHasVideoError] = useState(false)
  const [forceMuted, setForceMuted] = useState(false)
  const shouldMute = !isSoundEnabled || forceMuted

  useEffect(() => {
    setAutoplayBlocked(false)
    setHasVideoError(false)
    setForceMuted(false)
  }, [isRevealed, videoSrc])

  useEffect(() => {
    const video = videoRef.current
    if (!isRevealed || !videoSrc || !video || hasVideoError) return undefined

    let isCurrentAttempt = true
    video.muted = !isSoundEnabled
    const playAttempt = video.play()

    if (playAttempt) {
      playAttempt
        .then(() => {
          if (!isCurrentAttempt) return
          setForceMuted(false)
          setAutoplayBlocked(false)
        })
        .catch(() => {
          if (!isCurrentAttempt) return
          video.muted = true
          setForceMuted(true)
          setAutoplayBlocked(true)
        })
    }

    return () => {
      isCurrentAttempt = false
    }
  }, [hasVideoError, isRevealed, isSoundEnabled, videoSrc])

  async function handleManualPlay() {
    const video = videoRef.current
    if (!video) return

    try {
      video.muted = !isSoundEnabled
      setForceMuted(!isSoundEnabled)
      await video.play()
      setAutoplayBlocked(false)
    } catch {
      video.muted = true
      setForceMuted(true)
      setAutoplayBlocked(true)
    }
  }

  function handleVideoError() {
    setHasVideoError(true)
    setAutoplayBlocked(false)
  }

  const showVideo = isRevealed && videoSrc && !hasVideoError
  const showVideoError = isRevealed && (!videoSrc || hasVideoError)

  return (
    <section
      className={`surprise-stage${isRevealed ? ' is-revealed' : ' is-idle'}${
        showVideoError ? ' has-video-error' : ''
      }`}
      aria-label="Ruang kejutan"
      aria-live="polite"
    >
      {!isRevealed ? (
        <>
          <span className="corner-mark corner-mark-top" aria-hidden="true" />
          <span className="corner-mark corner-mark-bottom" aria-hidden="true" />
          <span className="mystery-symbol" aria-hidden="true">
            ?
          </span>
          <p>meme masih bersembunyi.</p>
          <span className="stage-status" aria-hidden="true">
            {isLoading ? 'MENUNGGU...' : 'BELUM AKTIF'}
          </span>
        </>
      ) : null}

      {showVideo ? (
        <div className="surprise-video-shell">
          <video
            key={videoSrc}
            ref={videoRef}
            src={videoSrc}
            autoPlay
            playsInline
            muted={shouldMute}
            controls={false}
            preload="metadata"
            className="surprise-video"
            aria-label="Video reaksi KokGitu"
            onError={handleVideoError}
          />
          {autoplayBlocked ? (
            <button
              className="video-play-button"
              type="button"
              onClick={handleManualPlay}
            >
              Putar Reaksi
            </button>
          ) : null}
        </div>
      ) : null}

      {showVideoError ? (
        <div className="video-error" role="status">
          <span aria-hidden="true">404</span>
          <p>videonya ikut error. sangat sesuai tema.</p>
        </div>
      ) : null}
    </section>
  )
}

export default SurpriseStage
