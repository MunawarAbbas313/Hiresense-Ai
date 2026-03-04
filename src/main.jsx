import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { initSentry, SentryErrorBoundary } from './utils/sentry'

// Initialize Sentry before rendering
initSentry();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SentryErrorBoundary fallback={
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0F172A', color: '#94A3B8', fontFamily: 'system-ui', textAlign: 'center', padding: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', color: '#fff', marginBottom: '0.5rem' }}>Something went wrong</h1>
          <p style={{ marginBottom: '1rem' }}>An unexpected error occurred. Please refresh the page.</p>
          <button onClick={() => window.location.reload()} style={{ background: '#3B82F6', color: '#fff', border: 'none', padding: '0.75rem 1.5rem', borderRadius: '0.5rem', cursor: 'pointer', fontSize: '0.9rem' }}>
            Refresh Page
          </button>
        </div>
      </div>
    }>
      <App />
    </SentryErrorBoundary>
  </StrictMode>,
)
