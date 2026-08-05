import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import ErrorForm from '../components/error-form/ErrorForm.jsx'
import ResultPanel from '../components/result/ResultPanel.jsx'
import SurpriseStage from '../components/surprise/SurpriseStage.jsx'
import AppLayout from '../components/layout/AppLayout.jsx'
import { analyzeError } from '../services/aiService.js'
import { selectRandomVideo } from '../utils/selectRandomVideo.js'
import { saveHistoryEntry } from '../utils/historyStorage.js'

const initialError = `TypeError: Cannot read properties of undefined (reading 'map')
    at ItemList (ItemList.jsx:23:18)`

const responseModeValues = {
  Santai: 'santai',
  Roast: 'roast',
  Ragebait: 'ragebait',
}

function getAnalysisErrorMessage(error) {
  if (error?.code === 'AI_RATE_LIMITED') {
    return 'AI-nya kebanyakan ditanyain. tunggu bentar lalu coba lagi.'
  }

  if (error?.code === 'INVALID_AI_RESPONSE') {
    return 'jawaban AI-nya ikut rusak. sangat sesuai tema.'
  }

  if (error?.code === 'SERVER_CONFIG_ERROR') {
    return 'konfigurasi AI belum tersedia. cek environment server lalu coba lagi.'
  }

  if (error?.code === 'INVALID_INPUT') {
    return 'error message belum valid. cek lagi input-nya.'
  }

  if (error?.code === 'NETWORK_ERROR') {
    return 'gagal nyambung ke ruang interogasi. coba lagi.'
  }

  return 'AI-nya lagi ngambek. coba lagi bentar.'
}

function HomePage({ isSoundEnabled, onSoundToggle }) {
  const location = useLocation()
  const navigate = useNavigate()
  const historyDraft = location.state?.historyDraft
  const [errorMessage, setErrorMessage] = useState(
    () => historyDraft?.errorMessage ?? initialError,
  )
  const [context, setContext] = useState(
    () => historyDraft?.context ?? 'lagi mapping data API di React',
  )
  const [responseMode, setResponseMode] = useState(
    () => historyDraft?.responseMode ?? 'Ragebait',
  )
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [result, setResult] = useState(null)
  const [selectedVideo, setSelectedVideo] = useState(null)
  const [previousVideo, setPreviousVideo] = useState(null)
  const [isVideoRevealed, setIsVideoRevealed] = useState(false)
  const [analysisError, setAnalysisError] = useState('')
  const activeRequestRef = useRef(null)
  const requestIdRef = useRef(0)

  useEffect(() => {
    return () => {
      requestIdRef.current += 1
      activeRequestRef.current?.abort()
    }
  }, [])

  useEffect(() => {
    if (!historyDraft) return

    navigate('/', { replace: true, state: null })
  }, [historyDraft, navigate])

  async function handleAnalyze() {
    if (isAnalyzing) return

    activeRequestRef.current?.abort()
    const controller = new AbortController()
    const requestId = requestIdRef.current + 1
    requestIdRef.current = requestId
    activeRequestRef.current = controller

    setIsAnalyzing(true)
    setAnalysisError('')
    setResult(null)
    setSelectedVideo(null)
    setIsVideoRevealed(false)

    try {
      const analysisResult = await analyzeError({
        errorMessage,
        context,
        mode: responseModeValues[responseMode] ?? 'santai',
        signal: controller.signal,
      })

      if (requestId !== requestIdRef.current) return

      const nextVideo = selectRandomVideo(analysisResult.category, previousVideo)

      setResult(analysisResult)
      setSelectedVideo(nextVideo)
      setPreviousVideo((currentVideo) => nextVideo ?? currentVideo)
      setIsVideoRevealed(true)
      saveHistoryEntry({
        errorMessage,
        context,
        responseMode,
        result: analysisResult,
        videoSrc: nextVideo,
      })
    } catch (error) {
      if (error?.name === 'AbortError' || requestId !== requestIdRef.current) return

      setAnalysisError(getAnalysisErrorMessage(error))
    } finally {
      if (requestId === requestIdRef.current) {
        setIsAnalyzing(false)
        activeRequestRef.current = null
      }
    }
  }

  return (
    <AppLayout
      isSoundEnabled={isSoundEnabled}
      onSoundToggle={onSoundToggle}
    >
      <div className="home-grid">
        <ErrorForm
          analysisError={analysisError}
          context={context}
          errorMessage={errorMessage}
          isAnalyzing={isAnalyzing}
          onAnalyze={handleAnalyze}
          onContextChange={setContext}
          onErrorMessageChange={setErrorMessage}
          onModeChange={setResponseMode}
          responseMode={responseMode}
        />

        <section className="output-column" aria-label="Hasil analisis">
          <SurpriseStage
            isRevealed={isVideoRevealed}
            isSoundEnabled={isSoundEnabled}
            isLoading={isAnalyzing}
            videoSrc={selectedVideo}
          />
          {result ? (
            <>
              <div className="result-heading-row">
                <div>
                  <p className="result-kicker">CASE #404-ISH</p>
                  <h2>Hasil interogasi.</h2>
                </div>
                <span className="category-chip">{result.category}</span>
              </div>

              <ResultPanel result={result} />
            </>
          ) : null}
          <p className="visually-hidden" aria-live="polite">
            {isAnalyzing
              ? 'Analisis sedang diproses.'
              : result
                ? 'Analisis selesai. Hasil debugging sudah tersedia.'
                : ''}
          </p>
        </section>
      </div>
    </AppLayout>
  )
}

export default HomePage
