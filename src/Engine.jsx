import { useEffect, useRef, useState } from 'react'

// A seven-cylinder radial engine with working slider-crank geometry
// and the real four-stroke firing order: 1-3-5-7-2-4-6.
const N = 7, CRANK = 34, ROD = 150, TAU = Math.PI * 2
const cylinders = Array.from({ length: N }, (_, i) => (i * TAU) / N)
const deg = r => (r * 180) / Math.PI

function gearPath(teeth, root, tip) {
  const p = TAU / teeth
  let d = ''
  for (let i = 0; i < teeth; i++) {
    for (const [r, f] of [[root, -0.3], [tip, -0.15], [tip, 0.15], [root, 0.3]]) {
      const a = (i + f) * p
      d += `${d ? 'L' : 'M'}${(r * Math.cos(a)).toFixed(2)} ${(r * Math.sin(a)).toFixed(2)}`
    }
  }
  return d + 'Z'
}
const hole = r => `M${r} 0A${r} ${r} 0 1 0 ${-r} 0A${r} ${r} 0 1 0 ${r} 0Z`
const RING = gearPath(72, 268, 283) + hole(252)
const PINION = gearPath(18, 61, 76)
const PUFFS = 60 // enough for full throttle

export default function Engine() {
  const calm = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
  const [rpm, setRpm] = useState(calm ? 0 : 24)
  const speed = useRef(rpm)
  const angle = useRef(0.5)
  const svg = useRef(null)
  speed.current = rpm

  useEffect(() => {
    const $ = s => [...svg.current.querySelectorAll(s)]
    const pistons = $('.piston'), fires = $('.fire'), rods = $('.rod')
    const steam = $('.steam circle').map(el => ({ el, age: 1, life: 1 }))
    const exhausted = cylinders.map(() => true)
    let next = 0
    // Each cylinder blows steam from its head as its exhaust stroke starts.
    const vent = phi => {
      for (let k = speed.current > 60 ? 3 : 6; k > 0; k--) { // thicker puffs at low rpm, where they are rarer
        const p = steam[next++ % PUFFS], a = phi + (Math.random() - 0.5) * 0.16, v = 50 + Math.random() * 60
        Object.assign(p, { age: 0, life: 1.5 + Math.random() * 0.9, x: 244 * Math.sin(a), y: -244 * Math.cos(a), vx: v * Math.sin(a), vy: -v * Math.cos(a) })
      }
    }
    const drift = dt => steam.forEach(p => {
      if (p.age >= p.life) return
      p.age = Math.min(p.age + dt, p.life)
      p.vx *= 1 - 1.4 * dt
      p.vy += (-55 - p.vy) * 1.4 * dt
      p.x += p.vx * dt
      p.y += p.vy * dt
      const f = p.age / p.life
      p.el.setAttribute('cx', p.x.toFixed(1))
      p.el.setAttribute('cy', p.y.toFixed(1))
      p.el.setAttribute('r', (14 + 40 * f).toFixed(1))
      p.el.setAttribute('opacity', (Math.min(f * 8, 1) * (1 - f) * 0.9).toFixed(2))
    })
    const [crank] = $('.crank'), [ring] = $('.ring'), [pinion] = $('.pinion')

    const draw = () => {
      const t = angle.current
      const px = CRANK * Math.sin(t), py = -CRANK * Math.cos(t)
      cylinders.forEach((phi, i) => {
        const a = t - phi
        const d = CRANK * Math.cos(a) + Math.sqrt(ROD ** 2 - (CRANK * Math.sin(a)) ** 2)
        pistons[i].setAttribute('transform', `translate(0 ${-d})`)
        rods[i].setAttribute('x1', px)
        rods[i].setAttribute('y1', py)
        rods[i].setAttribute('x2', d * Math.sin(phi))
        rods[i].setAttribute('y2', -d * Math.cos(phi))
        // Angle since this cylinder last fired, over the 720-degree cycle.
        const since = (((a - (i % 2) * TAU) % (2 * TAU)) + 2 * TAU) % (2 * TAU)
        const open = since >= Math.PI
        if (open && !exhausted[i]) vent(phi)
        exhausted[i] = open
        fires[i].setAttribute('opacity', since < Math.PI ? (1 - since / Math.PI).toFixed(2) : 0)
      })
      crank.setAttribute('transform', `rotate(${deg(t)})`)
      const g = deg(t) / 8
      ring.setAttribute('transform', `rotate(${g})`)
      pinion.setAttribute('transform', `translate(-243.1 243.1) rotate(${5 - 4 * g})`)
    }
    draw()

    let frame = 0, last = 0
    const tick = now => {
      const dt = Math.min(now - last, 50) / 1000
      last = now
      if (speed.current > 0) {
        angle.current = (angle.current + (dt * speed.current * TAU) / 60) % (TAU * 16)
        draw()
      }
      drift(dt)
      frame = requestAnimationFrame(tick)
    }
    const watcher = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame)
      if (e.isIntersecting) { last = performance.now(); frame = requestAnimationFrame(tick) }
    })
    watcher.observe(svg.current)
    return () => { watcher.disconnect(); cancelAnimationFrame(frame) }
  }, [])

  return (
    <figure className="engine">
      <svg ref={svg} viewBox="-326 -290 616 616" role="img" aria-label="Cutaway of a seven-cylinder radial aircraft engine with moving pistons">
        <defs>
          <linearGradient id="brass" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#f0cd84" /><stop offset=".5" stopColor="#c8923f" /><stop offset="1" stopColor="#85561f" /></linearGradient>
          <linearGradient id="barrel"><stop stopColor="#e9b96b" /><stop offset=".45" stopColor="#b97a34" /><stop offset="1" stopColor="#6d4019" /></linearGradient>
          <linearGradient id="copper"><stop stopColor="#f0a077" /><stop offset=".5" stopColor="#c4633a" /><stop offset="1" stopColor="#7c3319" /></linearGradient>
          <linearGradient id="steel"><stop stopColor="#f6f1e3" /><stop offset=".5" stopColor="#b9bdb4" /><stop offset="1" stopColor="#6b7772" /></linearGradient>
          <radialGradient id="heat"><stop stopColor="#fff0b8" /><stop offset=".5" stopColor="#ff9a3d" /><stop offset="1" stopColor="#e2572b" /></radialGradient>
          <radialGradient id="steam"><stop style={{ stopColor: 'var(--steam)' }} /><stop offset=".45" style={{ stopColor: 'var(--steam)' }} stopOpacity=".6" /><stop offset="1" style={{ stopColor: 'var(--steam)' }} stopOpacity="0" /></radialGradient>
        </defs>
        <circle r="262" fill="#0a2928" />
        <g className="ring"><path d={RING} fill="url(#brass)" fillRule="evenodd" stroke="#4a2d10" />
          {Array.from({ length: 24 }, (_, i) => <circle key={i} r="3.2" cx="260" transform={`rotate(${i * 15})`} fill="#5a3812" />)}
        </g>
        <g className="pinion" transform="translate(-243.1 243.1)"><path d={PINION} fill="url(#copper)" stroke="#4d1e0d" />
          {[0, 72, 144, 216, 288].map(a => <circle key={a} r="11" cx="37" transform={`rotate(${a})`} style={{ fill: 'var(--bg)' }} />)}
          <circle r="14" fill="url(#brass)" stroke="#4a2d10" /><circle r="5" fill="#3a230c" />
        </g>
        {cylinders.map((phi, i) => (
          <g key={i} transform={`rotate(${deg(phi)})`}>
            <path d="M-20 -238v-8h40v8" fill="url(#copper)" />
            <rect x="-35" y="-240" width="70" height="42" rx="9" fill="url(#copper)" stroke="#4d1e0d" />
            <rect x="-33" y="-206" width="66" height="116" fill="url(#barrel)" />
            {Array.from({ length: 10 }, (_, k) => <rect key={k} x="-42" y={-202 + k * 9.6} width="84" height="4.4" rx="1.5" fill="url(#barrel)" stroke="#4a2d10" strokeWidth=".6" />)}
            <rect x="-24" y="-214" width="48" height="126" fill="#0a2221" />
            <rect className="fire" x="-24" y="-214" width="48" height="40" fill="url(#heat)" opacity="0" />
            <g className="piston"><rect x="-23" y="-16" width="46" height="34" rx="3" fill="url(#steel)" stroke="#2c3a37" />
              <path d="M-23 -9h46M-23 -4h46" stroke="#4b5a56" strokeWidth="1.6" /></g>
          </g>
        ))}
        <circle r="101" fill="url(#brass)" stroke="#4a2d10" strokeWidth="1.5" /><circle r="84" fill="#0a2221" />
        {Array.from({ length: 14 }, (_, i) => <circle key={i} r="4" cy="-92.5" transform={`rotate(${i * 360 / 14 + 360 / 28})`} fill="#f3d596" stroke="#5a3812" />)}
        {cylinders.map((_, i) => <line key={i} className="rod" stroke="#d5d6c9" strokeWidth="9" strokeLinecap="round" />)}
        <g className="crank">
          <path d="M-13 0L-34 40A52 52 0 0 0 34 40L13 0Z" fill="#93643080" stroke="#f0cd84" strokeWidth="1.5" />
          <path d="M-15 0L-13 -34A13 13 0 0 1 13 -34L15 0A15 15 0 0 1 -15 0Z" fill="url(#copper)" stroke="#4d1e0d" />
          <circle cy="-34" r="9" fill="url(#steel)" /><circle r="9" fill="url(#steel)" />
        </g>
        <g className="steam">{Array.from({ length: PUFFS }, (_, i) => <circle key={i} fill="url(#steam)" opacity="0" />)}</g>
      </svg>
      <figcaption>
        <label htmlFor="throttle">Throttle</label>
        <input id="throttle" type="range" min="0" max="120" value={rpm} onChange={e => setRpm(+e.target.value)} />
        <output htmlFor="throttle">{rpm ? `${rpm} rpm` : 'Stopped'}</output>
      </figcaption>
    </figure>
  )
}
