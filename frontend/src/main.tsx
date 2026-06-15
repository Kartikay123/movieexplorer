import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'

// Bootstrap's stylesheet is imported before the Tailwind layer (index.css) so
// Tailwind utility classes win when the two overlap.
import 'bootstrap/dist/css/bootstrap.min.css'
import './index.css'

import App from './App'

createRoot(document.getElementById('root') as HTMLElement).render(
  <StrictMode>
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
