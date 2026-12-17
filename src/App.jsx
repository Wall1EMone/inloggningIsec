import { useEffect, useState } from 'react'
import Logo from './Logo.jsx'
import ThemeToggle from './ThemeToggle.jsx'
import LoginForm from './LoginForm.jsx'
import PlatformBlueprint from './PlatformBlueprint.jsx'
 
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
  const [phase, setPhase] = useState(
    () => new URLSearchParams(window.location.search).get('fas') || 'idle'
  )
 
  // Varje gång theme ändras sätts data-theme på <html>.
  // I App.css byter [data-theme='dark'] då ut alla färgvariabler på en gång.
  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])
 
  // Växlar till det andra temat
  function toggleTheme() {
    setTheme(theme === 'dark' ? 'light' : 'dark')
  }
 
  return (
    <div className="layout">
      {/* Vänster halva: logga, ritningen och text om tjänsten */}
      <aside className="brand-panel">
        <Logo />
        {/* Samma phase som formuläret får, så båda sidor reagerar samtidigt */}
        <PlatformBlueprint phase={phase} />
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
  )
}
 