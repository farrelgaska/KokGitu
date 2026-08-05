import { useEffect, useState } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import AboutPage from './pages/AboutPage.jsx'
import HomePage from './pages/HomePage.jsx'
import HistoryDetailPage from './pages/HistoryDetailPage.jsx'
import HistoryPage from './pages/HistoryPage.jsx'

function App() {
  const location = useLocation()
  const [displayLocation, setDisplayLocation] = useState(location)
  const [transitionStage, setTransitionStage] = useState('route-transition--in')
  const [isSoundEnabled, setIsSoundEnabled] = useState(true)
  const layoutProps = {
    isSoundEnabled,
    onSoundToggle: () => setIsSoundEnabled((currentState) => !currentState),
  }

  const currentRoute = `${location.pathname}${location.search}${location.hash}`
  const displayedRoute = `${displayLocation.pathname}${displayLocation.search}${displayLocation.hash}`

  useEffect(() => {
    if (currentRoute !== displayedRoute) {
      setTransitionStage('route-transition--out')
    }
  }, [currentRoute, displayedRoute])

  function handleTransitionEnd(event) {
    if (event.animationName !== 'route-page-out') return

    setDisplayLocation(location)
    setTransitionStage('route-transition--in')
  }

  return (
    <div className={`route-transition ${transitionStage}`} onAnimationEnd={handleTransitionEnd}>
      <Routes location={displayLocation}>
        <Route path="/" element={<HomePage {...layoutProps} />} />
        <Route path="/history" element={<HistoryPage {...layoutProps} />} />
        <Route path="/history/:historyId" element={<HistoryDetailPage {...layoutProps} />} />
        <Route path="/about" element={<AboutPage {...layoutProps} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}

export default App
