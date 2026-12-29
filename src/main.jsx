import { hydrateRoot, createRoot } from 'react-dom/client'
import App from './App.jsx'
import '@fontsource/dm-sans/latin-400.css'
import '@fontsource/dm-sans/latin-600.css'
import '@fontsource/dm-sans/latin-700.css'
import '@fontsource/dm-serif-display/latin-400.css'
import '@fontsource/space-grotesk/latin-500.css'
import './index.css'
const root = document.getElementById('root')
if (root.firstElementChild) hydrateRoot(root, <App />)
else createRoot(root).render(<App />)

// Cursor parallax, for mice and trackpads only.
if (matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) {
  let frame = 0, mx = 0, my = 0
  addEventListener('pointermove', (e) => {
    mx = (e.clientX / innerWidth) * 2 - 1
    my = (e.clientY / innerHeight) * 2 - 1
    frame ||= requestAnimationFrame(() => {
      frame = 0
      document.querySelectorAll('.scene, .par-hero').forEach((el) => {
        el.style.setProperty('--mx', mx.toFixed(3))
        el.style.setProperty('--my', my.toFixed(3))
      })
    })
  }, { passive: true })
}

