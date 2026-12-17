import { useEffect, useState } from 'react'
import Logo from './Logo.jsx'
import ThemeToggle from './ThemeToggle.jsx'
import LoginForm from './LoginForm.jsx'
import PlatformBlueprint from './PlatformBlueprint.jsx'
import Julsida from './Julsida.jsx'
import Explosion from './Explosion.jsx'
 
// Tidslinjen efter inloggning (millisekunder efter att fasen blev 'done'):
// först klickar blocken på plats, sedan laddas de upp och lyser, sedan smäller det.
const CHARGE_AT = 1700
const BOOM_AT = 2900
 
// Väljer starttema när sidan laddas.
// ?theme=dark eller ?theme=light i adressen vinner (praktiskt när man testar),
// annars används datorns inställning för ljust/mörkt läge.
function getInitialTheme() {
  const fromUrl = new URLSearchParams(window.location.search).get('theme')
  const theme =
    fromUrl === 'dark' || fromUrl === 'light'
      ? fromUrl
      : window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light'
  // Sätts direkt så att sidan inte hinner blinka till i fel tema
  document.documentElement.dataset.theme = theme
  return theme
}
 
// Sidans skelett: två halvor bredvid varandra.
// Vänster = varumärket och ritningen med modulblocken.
// Höger = inloggningen.
export default function App() {
  // Aktuellt tema: 'light' eller 'dark'.
  // Vi skickar funktionen (utan parenteser) så att React bara kör den första gången.
  const [theme, setTheme] = useState(getInitialTheme)
  // Inloggningens fas: 'idle', 'focus', 'loading' eller 'done'.
  // Den bor i App eftersom både formuläret och ritningen till vänster använder den.
  // (?fas=done i adressen visar slutläget direkt, praktiskt när man testar.)
  const [phase, setPhase] = useState(() => new URLSearchParams(window.location.search).get('fas') || 'idle')
 
  // Var vi är efter inloggningen:
  // 'login' = vanliga sidan, 'charge' = blocken laddas upp,
  // 'boom' = explosionen pågår och julsidan växer fram bakom vågen, 'tree' = bara julsidan.
  const [stage, setStage] = useState('login')
  // Var explosionen startar: mitten av blocken, i pixlar på skärmen
  const [origin, setOrigin] = useState({ x: 0, y: 0 })
 
  // När fasen blir 'done' startar tidslinjen med två timers.
  // Funktionen som returneras avbryter dem om fasen ändras innan de har gått.
  useEffect(() => {
    if (phase !== 'done') return
    // Med "minskad rörelse" påslaget hoppar vi över explosionen
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const timer = setTimeout(() => setStage('tree'), 1500)
      return () => clearTimeout(timer)
    }
    const charge = setTimeout(() => setStage('charge'), CHARGE_AT)
    const boom = setTimeout(() => {
      // Mäter var blocken sitter just nu, så att explosionen börjar där
      const rect = document.querySelector('.bp-stage').getBoundingClientRect()
      setOrigin({ x: rect.left, y: rect.top })
      setStage('boom')
    }, BOOM_AT)
    return () => {
      clearTimeout(charge)
      clearTimeout(boom)
    }
  }, [phase])
 
  // Varje gång theme ändras sätts data-theme på <html>.
  // I App.css byter [data-theme='dark'] då ut alla färgvariabler på en gång.
  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])
 
  // Växlar till det andra temat
  function toggleTheme() {
    setTheme(theme === 'dark' ? 'light' : 'dark')
  }
 
  // Loggar ut: tillbaka till inloggningen från vilofasen
  function logout() {
    setStage('login')
    setPhase('idle')
  }
 
  // Julsidan finns med under explosionen och efteråt
  const showTree = stage === 'boom' || stage === 'tree'
 
  // <> ... </> är ett "fragment": flera element bredvid varandra utan en extra div.
  // Ordningen är fast (inloggning, julsida, explosion). Ett villkor som är falskt
  // lämnar en tom plats, så julsidan behåller sin plats och startar inte om
  // när inloggningen tas bort.
  return (
    <>
      {stage !== 'tree' && (
        <div className={'layout' + (stage === 'boom' ? ' is-shaking' : '')}>
          {/* Vänster halva: logga, ritningen och text om tjänsten */}
          <aside className="brand-panel">
            <Logo />
            {/* Samma phase som formuläret får, så båda sidor reagerar samtidigt */}
            <PlatformBlueprint
              phase={phase}
              effect={stage === 'charge' ? 'charge' : stage === 'boom' ? 'boom' : ''}
            />
            <div className="brand-text">
              <p className="eyebrow eyebrow--light">ISEC / Digital Services</p>
              <h2 className="brand-title">ISEC Login.</h2>
              <p className="brand-lead">Din gemensamma inloggning till ISEC:s digitala tjänster.</p>
              <p className="secure-badge">
                {/* Den gröna pricken pulserar lugnt, se @keyframes pulse i App.css */}
                <span className="secure-dot" aria-hidden="true" />
                Säker identifiering
              </p>
            </div>
          </aside>
 
          {/* Höger halva: temaknappen och formuläret */}
          <main className="form-panel">
            {/* theme och onToggle är props: App bestämmer, knappen visar och säger till */}
            <ThemeToggle theme={theme} onToggle={toggleTheme} />
            {/* Själva inloggningsformuläret i ritningsstil */}
            <LoginForm phase={phase} onPhaseChange={setPhase} />
            <footer className="form-footer">ISEC Systems · Gemensam inloggning</footer>
          </main>
        </div>
      )}
 
      {/* Julsidan. Under explosionen syns den bara innanför tryckvågen (klassen is-revealing). */}
      {showTree && (
        <div
          className={'reveal' + (stage === 'boom' ? ' is-revealing' : '')}
          style={{ '--x': origin.x + 'px', '--y': origin.y + 'px' }}
        >
          <Julsida onLogout={logout} />
        </div>
      )}
 
      {/* Själva explosionen ovanpå allt. När den är klar visas bara julsidan. */}
      {stage === 'boom' && <Explosion x={origin.x} y={origin.y} onDone={() => setStage('tree')} />}
    </>
  )
}
 