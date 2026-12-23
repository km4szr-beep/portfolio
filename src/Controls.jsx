import { useEffect, useState } from 'react'

const SIZES = [1, 1.15, 1.3, 1.5]
const root = document.documentElement
const save = (key, value) => { try { localStorage.setItem(key, value) } catch { /* storage blocked: the choice lasts until reload */ } }

// index.html applies the saved choices before the first paint. This reads them back.
export default function Controls() {
  const [night, setNight] = useState(root.dataset.theme !== 'day')
  const [size, setSize] = useState(() => Math.max(0, SIZES.indexOf(+root.style.getPropertyValue('--t') || 1)))
  const percent = `${Math.round(SIZES[size] * 100)}%`

  useEffect(() => {
    const theme = night ? 'night' : 'day'
    root.dataset.theme = theme
    document.querySelector('meta[name=theme-color]').content = night ? '#0a2928' : '#f6ecd6'
    save('site-theme', theme)
  }, [night])

  useEffect(() => {
    root.style.setProperty('--t', SIZES[size])
    save('text-size', SIZES[size])
  }, [size])

  // aria-disabled keeps keyboard focus on the button when it reaches its limit.
  const step = by => setSize(s => Math.min(SIZES.length - 1, Math.max(0, s + by)))
  return (
    <div className="tools">
      <div className="sizes" role="group" aria-label="Text size">
        <button id="text-smaller" aria-label="Smaller text" title="Smaller text" aria-disabled={size === 0} onClick={() => step(-1)}>A−</button>
        <button id="text-larger" aria-label="Larger text" title="Larger text" aria-disabled={size === SIZES.length - 1} onClick={() => step(1)}>A+</button>
        <span className="hidden" role="status">Text size {percent}</span>
      </div>
      <button id="night-switch" className="daynight" role="switch" aria-checked={night} aria-label="Night mode" title={night ? 'Switch to day' : 'Switch to night'} onClick={() => setNight(n => !n)}>
        <svg viewBox="0 0 64 34" width="64" height="34" aria-hidden="true">
          <rect className="track" x="1.5" y="1.5" width="61" height="31" rx="15.5" />
          <g className="sun"><circle cx="17" cy="17" r="5" />{Array.from({ length: 8 }, (_, i) => <path key={i} d="M17 9.5v-3" transform={`rotate(${i * 45} 17 17)`} />)}</g>
          <path className="moon" d="M50 10.5a7.5 7.5 0 1 0 5 11a6.5 6.5 0 0 1-5-11z" />
          <g className="knob"><circle cx="17" cy="17" r="12" /><path d="M11 17h12" /></g>
        </svg>
      </button>
    </div>
  )
}
