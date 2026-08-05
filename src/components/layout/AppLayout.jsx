import Footer from './Footer.jsx'
import Navbar from './Navbar.jsx'
import BackgroundDecor from './BackgroundDecor.jsx'

function AppLayout({ children, isSoundEnabled, onSoundToggle }) {
  return (
    <div className="app-shell">
      <BackgroundDecor />
      <Navbar
        isSoundEnabled={isSoundEnabled}
        onSoundToggle={onSoundToggle}
      />
      <main className="app-main">{children}</main>
      <Footer />
    </div>
  )
}

export default AppLayout
