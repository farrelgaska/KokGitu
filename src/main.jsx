import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './styles/variables.css'
import './styles/global.css'
import './styles/layout.css'
import './styles/background-decor.css'
import './styles/form.css'
import './styles/result.css'
import './styles/surprise.css'
import './styles/history.css'
import './styles/about.css'
import './styles/route-transition.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
