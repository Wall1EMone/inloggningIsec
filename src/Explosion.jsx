import { useEffect, useRef } from 'react'
 
// Hur länge hela explosionen pågår (sekunder)
const DURATION = 1.8
// Hur lång tid tryckvågen tar att nå skärmens kant (sekunder)
const WAVE_TIME = 1.3
// Antal gnistor som sprutar ut
const SPARKS = 260
 
// Färgerna i ISEC-grönt: lime, ljuslime och vitt
const COLORS = ['122, 193, 65', '194, 227, 119', '247, 249, 246']
 
// Lugnar ner en rörelse mot slutet: snabbt i början, långsamt sist
function easeOutCubic(p) {
  return 1 - Math.pow(1 - p, 3)
}
 
// Explosionen ritas på en canvas som täcker hela skärmen.
// x och y = var explosionen startar (mitten av blocken), i pixlar.
// onDone körs när explosionen är klar.
// Tryckvågens radie skrivs också till CSS-variabeln --wave, så att julsidan
// kan visas exakt innanför vågen (se .reveal i App.css).
export default function Explosion({ x, y, onDone }) {
  const canvasRef = useRef(null)
 
  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const width = window.innerWidth
    const height = window.innerHeight
    canvas.width = width * dpr
    canvas.height = height * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
 
    // Vågen ska nå skärmens hörn som ligger längst bort, plus lite marginal
    const maxR = Math.max(
      Math.hypot(x, y),
      Math.hypot(width - x, y),
      Math.hypot(x, height - y),
      Math.hypot(width - x, height - y)
    ) + 60
 
    // Skapar gnistorna: alla startar i mitten och får en slumpad riktning och fart
    const sparks = []
    for (let i = 0; i < SPARKS; i++) {
      const angle = Math.random() * Math.PI * 2
      const speed = 300 + Math.random() * 900
      sparks.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0.7 + Math.random() * 0.9,
        size: 1.2 + Math.random() * 2.4,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      })
    }
 
    let start = null
    let last = null
    let frameId
    let finished = false
 
    function draw(time) {
      if (start === null) {
        start = time
        last = time
      }
      const t = (time - start) / 1000
      const dt = Math.min((time - last) / 1000, 0.05)
      last = time
 
      ctx.clearRect(0, 0, width, height)
      // "lighter" lägger ihop ljus, så överlappande gnistor lyser starkare
      ctx.globalCompositeOperation = 'lighter'
 
      // 1. Blixten: hela skärmen blir vit en kort stund
      if (t < 0.25) {
        ctx.fillStyle = `rgba(247, 249, 246, ${0.45 * (1 - t / 0.25)})`
        ctx.fillRect(0, 0, width, height)
      }
 
      // 2. Eldklotet: ett vitt och lime sken i mitten som växer och tonas bort
      if (t < 0.6) {
        const p = t / 0.6
        const r = 60 + p * 420
        const glow = ctx.createRadialGradient(x, y, 0, x, y, r)
        glow.addColorStop(0, `rgba(255, 255, 255, ${1 - p})`)
        glow.addColorStop(0.3, `rgba(194, 227, 119, ${0.8 * (1 - p)})`)
        glow.addColorStop(1, 'rgba(122, 193, 65, 0)')
        ctx.fillStyle = glow
        ctx.beginPath()
        ctx.arc(x, y, r, 0, Math.PI * 2)
        ctx.fill()
      }
 
      // 3. Tryckvågen: en lysande ring som växer ut över hela skärmen
      const p = Math.min(t / WAVE_TIME, 1)
      const waveR = easeOutCubic(p) * maxR
      // Skickar radien till CSS, så julsidan syns innanför ringen
      document.documentElement.style.setProperty('--wave', waveR + 'px')
      if (p < 1) {
        const fade = 1 - p * p
        // Bred mjuk ring
        ctx.strokeStyle = `rgba(122, 193, 65, ${0.55 * fade})`
        ctx.lineWidth = 40 * (1 - p) + 6
        ctx.beginPath()
        ctx.arc(x, y, waveR, 0, Math.PI * 2)
        ctx.stroke()
        // Smal skarp ring i kanten
        ctx.strokeStyle = `rgba(247, 249, 246, ${0.9 * fade})`
        ctx.lineWidth = 2.5
        ctx.beginPath()
        ctx.arc(x, y, waveR, 0, Math.PI * 2)
        ctx.stroke()
      }
 
      // 4. Gnistorna: flyger utåt, bromsas upp och slocknar
      ctx.lineCap = 'round'
      for (const s of sparks) {
        if (t > s.life) continue
        // Luftmotstånd: farten minskar lite varje bild
        const drag = Math.pow(0.05, dt)
        s.vx *= drag
        s.vy *= drag
        s.x += s.vx * dt
        s.y += s.vy * dt
        const alpha = 1 - t / s.life
        // Ritas som ett kort streck bakåt längs rörelsen, då ser det ut som fart
        ctx.strokeStyle = `rgba(${s.color}, ${alpha})`
        ctx.lineWidth = s.size
        ctx.beginPath()
        ctx.moveTo(s.x, s.y)
        ctx.lineTo(s.x - s.vx * 0.03, s.y - s.vy * 0.03)
        ctx.stroke()
      }
 
      ctx.globalCompositeOperation = 'source-over'
 
      if (t < DURATION) {
        frameId = requestAnimationFrame(draw)
      } else if (!finished) {
        finished = true
        onDone()
      }
    }
    frameId = requestAnimationFrame(draw)
 
    // Städar: stoppa animationen och ta bort CSS-variabeln
    return () => {
      cancelAnimationFrame(frameId)
      document.documentElement.style.removeProperty('--wave')
    }
    // Explosionen ska bara starta en gång, därför tom lista
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
 
  return <canvas ref={canvasRef} className="explosion" aria-hidden="true" />
}
 