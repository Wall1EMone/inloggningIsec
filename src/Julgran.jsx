import { useEffect, useRef } from 'react'
 
// Hur många punkter granen består av
const TREE_POINTS = 5200
// Lösa "snöflingor" som svävar runt granen
const DUST_POINTS = 160
// Hur fort granen snurrar (radianer per sekund). Lågt = lugnt.
const SPIN_SPEED = 0.25
 
// Gör en liten bild av en glödande prick i en viss färg: skarp kärna och mjukt sken.
// Den ritas en gång och stämplas sedan ut för varje punkt med drawImage,
// vilket går mycket snabbare än att rita varje cirkel och sken från början.
function makeSprite(rgb) {
  const size = 64
  const c = document.createElement('canvas')
  c.width = size
  c.height = size
  const g = c.getContext('2d')
  const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  grad.addColorStop(0, `rgba(${rgb}, 1)`)
  grad.addColorStop(0.28, `rgba(${rgb}, 0.95)`)
  grad.addColorStop(0.42, `rgba(${rgb}, 0.3)`)
  grad.addColorStop(1, `rgba(${rgb}, 0)`)
  g.fillStyle = grad
  g.fillRect(0, 0, size, size)
  return c
}
 
// Skapar alla punkter en gång. Varje punkt har en position i 3D (x, y, z),
// en storlek och en egen fas så att den kan blinka i sin egen takt.
function createPoints(treeCount) {
  const points = []
 
  // Granen: en kon där radien blir mindre ju högre upp punkten sitter.
  // Punkterna läggs i en spiral, med lite slump så att det ser levande ut.
  for (let i = 0; i < treeCount; i++) {
    const t = i / treeCount // 0 = nederst, 1 = överst
    const y = 1 - t * 2 // från 1 (nere) till -1 (uppe)
    // Små "våningar" av grenar: radien gungar lite upp och ner längs höjden
    const tiers = 1 + 0.18 * Math.sin(t * Math.PI * 14)
    const radius = (1 - t) * 0.75 * tiers
    const angle = i * 2.399 // gyllene vinkeln ger en jämn spiral
    // De flesta punkter på ytan, några en bit inåt så att granen får djup
    const r = radius * (0.55 + Math.random() * 0.45)
    points.push({
      x: Math.cos(angle) * r,
      y: y + (Math.random() - 0.5) * 0.04,
      z: Math.sin(angle) * r,
      size: 0.6 + Math.random() * 1.2,
      phase: Math.random() * Math.PI * 2,
      kind: 'tree',
    })
  }
 
  // Stammen: en smal pelare under granen
  for (let i = 0; i < 120; i++) {
    const a = Math.random() * Math.PI * 2
    const r = Math.random() * 0.07
    points.push({
      x: Math.cos(a) * r,
      y: 1 + Math.random() * 0.18,
      z: Math.sin(a) * r,
      size: 0.6 + Math.random() * 0.8,
      phase: Math.random() * Math.PI * 2,
      kind: 'trunk',
    })
  }
 
  // Lösa punkter runt omkring, som snö i luften
  for (let i = 0; i < DUST_POINTS; i++) {
    const a = Math.random() * Math.PI * 2
    const r = 0.9 + Math.random() * 0.9
    points.push({
      x: Math.cos(a) * r,
      y: (Math.random() - 0.5) * 2.6,
      z: Math.sin(a) * r,
      size: 0.5 + Math.random() * 1.1,
      phase: Math.random() * Math.PI * 2,
      kind: 'dust',
    })
  }
 
  return points
}
 
// Julgran av glödande punkter som snurrar lugnt, ritad på en <canvas>.
export default function Julgran() {
  const canvasRef = useRef(null)
 
  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    // Färre punkter på små skärmar (mobil), så att varje bild hinner ritas i tid
    const small = Math.min(window.innerWidth, window.innerHeight) < 700
    const points = createPoints(small ? 3200 : TREE_POINTS)
    // En färdig glödbild per färg: lime (gran), ljuslime (snö), salvia (stam), vit (gnistor)
    const sprites = {
      tree: makeSprite('122, 193, 65'),
      dust: makeSprite('194, 227, 119'),
      trunk: makeSprite('60, 105, 93'),
      spark: makeSprite('247, 249, 246'),
    }
    // Respekterar systeminställningen för minskad rörelse
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frameId
    let width = 0
    let height = 0
 
    // Anpassar canvasens upplösning till skärmen (skarpt även på retina)
    function resize() {
      // Högst 2x upplösning: skarpt nog, men mobilen behöver inte rita 9 gånger fler pixlar
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)
 
    // Ritar en bild. time kommer från requestAnimationFrame, i millisekunder.
    function draw(time) {
      const s = time / 1000
      const spin = reduceMotion ? 0.6 : s * SPIN_SPEED
      const cos = Math.cos(spin)
      const sin = Math.sin(spin)
      // Granens halva höjd i pixlar och var mitten är (lite ovanför mitten, texten ligger under)
      const k = Math.min(height * 0.27, width * 0.36)
      const cx = width / 2
      const cy = height * 0.4
 
      ctx.clearRect(0, 0, width, height)
      // "lighter" gör att punkter som ligger på varandra lyser starkare, som ljus
      ctx.globalCompositeOperation = 'lighter'
 
      for (const p of points) {
        // Lösa punkter sjunker sakta som snö och börjar om uppifrån
        let y = p.y
        if (p.kind === 'dust' && !reduceMotion) {
          y = ((p.y + 1.3 + s * 0.05) % 2.6) - 1.3
        }
        // Rotera runt y-axeln (lodrätt) med vanlig rotationsformel
        const x = p.x * cos - p.z * sin
        const z = p.x * sin + p.z * cos
        // Perspektiv: punkter närmare (större z) blir större och ljusare
        const f = 2.6 / (2.6 - z)
        const px = cx + x * k * f
        const py = cy + y * k * f
        const near = (z + 1) / 2 // 0 = längst bak, 1 = längst fram
        // Varje punkt blinkar mjukt i sin egen takt
        const twinkle = 0.7 + 0.3 * Math.sin(s * 2 + p.phase)
        const alpha = (0.55 + near * 0.45) * twinkle * (p.kind === 'dust' ? 0.45 : 1)
        const size = p.size * f * (k / 260)
 
        // Välj glödbild: några vita gnistor längst fram, annars punktens egen färg
        const sprite = p.kind === 'tree' && near > 0.85 && p.phase > 5.6 ? sprites.spark : sprites[p.kind]
        // Glödbilden är 3 gånger punktens storlek på varje sida, så skenet får plats
        const r = size * 3
        ctx.globalAlpha = alpha
        ctx.drawImage(sprite, px - r, py - r, r * 2, r * 2)
      }
      ctx.globalAlpha = 1
 
      // Stjärnan i toppen: en glödande punkt som pulserar
      const pulse = 0.8 + 0.2 * Math.sin(s * 1.5)
      const starY = cy - k - 4
      const glow = ctx.createRadialGradient(cx, starY, 0, cx, starY, (k / 10) * pulse)
      glow.addColorStop(0, 'rgba(247, 249, 246, 0.95)')
      glow.addColorStop(0.3, 'rgba(194, 227, 119, 0.6)')
      glow.addColorStop(1, 'rgba(122, 193, 65, 0)')
      ctx.fillStyle = glow
      ctx.beginPath()
      ctx.arc(cx, starY, (k / 10) * pulse, 0, Math.PI * 2)
      ctx.fill()
 
      ctx.globalCompositeOperation = 'source-over'
      frameId = requestAnimationFrame(draw)
    }
    frameId = requestAnimationFrame(draw)
 
    // Städar när komponenten tas bort: stoppa animationen och lyssnaren
    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('resize', resize)
    }
  }, [])
 
  return <canvas ref={canvasRef} className="julgran" aria-label="Julgran av glödande punkter" role="img" />
}
 