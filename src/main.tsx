import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import { AuthProvider } from './context/AuthContext'
import App from './App'
import { scheduleSentryInit } from './lib/deferSentry'
import './styles/theme.css'
import './index.css'
import './styles/theme-monolithe.css'
import './styles/monolithe-socle.css'
import './styles/systeme.css'
import './styles/brutal-deco.css'
import './styles/portail.css'
import './styles/portal-primitives.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <AuthProvider>
          <App />
        </AuthProvider>
      </BrowserRouter>
    </HelmetProvider>
  </React.StrictMode>,
)

// Sentry — après le premier rendu, et seulement si VITE_SENTRY_DSN est défini.
scheduleSentryInit()

// Register service worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {})
  })
}
