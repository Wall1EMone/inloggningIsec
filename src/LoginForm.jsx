import { useRef, useState } from 'react'
import MsLogo from './MsLogo.jsx'
import PnrField from './PnrField.jsx'
import { pnrValid } from './pnr.js'
 
// Hur länge den fejkade inloggningen tar (millisekunder)
const FAKE_DELAY = 2000
 
// Inloggningen i "ritningsstil": formuläret ser ut som en del av en ritning.
// phase kommer från App: 'idle' (vilar), 'focus' (formuläret har fokus),
// 'loading' (BankID "öppnas") eller 'done' (inloggad).
// onPhaseChange är funktionen som byter fas i App.
export default function LoginForm({ phase, onPhaseChange }) {
  // Personnumret, bara siffrorna (t.ex. '198112189876')
  const [digits, setDigits] = useState('')
  // Om siffrorna ska synas i klartext i stället för stjärnor
  const [visible, setVisible] = useState(false)
  // Felmeddelande under fältet, tom text = inget fel
  const [error, setError] = useState('')
  // En referens till själva <form>-elementet, behövs i handleBlur
  const formRef = useRef(null)
 
  // Under inloggningen och efteråt går formuläret inte att ändra
  const busy = phase === 'loading' || phase === 'done'
  // Räknas om vid varje omritning: rätt längd, riktigt datum och rätt kontrollsiffra
  const valid = pnrValid(digits)
 
  // Något i formuläret fick fokus (fältet, knappen ...): byt till 'focus'
  function handleFocus() {
    if (!busy) onPhaseChange('focus')
  }
 
  // Fokus lämnade något i formuläret. relatedTarget är det som får fokus i stället.
  // Ligger det utanför formuläret har vi lämnat helt, då tillbaka till 'idle'.
  function handleBlur(event) {
    if (busy) return
    if (!formRef.current.contains(event.relatedTarget)) onPhaseChange('idle')
  }
 
  // Fejkad inloggning: först 'loading', och efter FAKE_DELAY 'done'
  function fakeLogin() {
    onPhaseChange('loading')
    setTimeout(() => onPhaseChange('done'), FAKE_DELAY)
  }
 
  // Körs när man trycker på knappen eller Enter i fältet
  function handleSubmit(event) {
    event.preventDefault()
    if (busy) return
    if (!valid) {
      setError('Numret stämmer inte. Kontrollera siffrorna.')
      return
    }
    setError('')
    fakeLogin()
  }
 
  // Ny siffra skriven: spara den och ta bort ett gammalt felmeddelande
  function handleDigits(d) {
    setDigits(d)
    setError('')
  }
 
  // Texten på blockknappen beror på fasen
  const buttonLabel =
    phase === 'loading' ? 'Monterar…' : phase === 'done' ? '✓ Ansluten' : 'Fortsätt med BankID'
 
  return (
    // Klassen is-focus, is-loading osv. styr hörnen och rutnätet i CSS.
    // onFocus/onBlur på formuläret fångar fokus från alla fält och knappar inuti.
    <form
      ref={formRef}
      className={'login-form v-blueprint is-' + phase}
      onSubmit={handleSubmit}
      onFocus={handleFocus}
      onBlur={handleBlur}
      noValidate
    >
      {/* Fyra hörnmarkeringar runt formuläret, som på en ritning */}
      <span className="bpf-corner tl" />
      <span className="bpf-corner tr" />
      <span className="bpf-corner bl" />
      <span className="bpf-corner br" />
 
      <p className="eyebrow">Modul M-00 · Inloggning</p>
      <h1 className="form-title">Logga in</h1>
      <p className="form-lead">Anslut dig till plattformen.</p>
 
      {/* Steg 1: personnumret */}
      <div className="bpf-row">
        <span className="bpf-num">1</span>
        <label className="field-label" htmlFor="pnr">Personnummer</label>
      </div>
      <div className="bpf-field">
        {/* Ramen som ritas upp runt fältet när det får fokus */}
        <svg className="bpf-outline" aria-hidden="true">
          <rect rx="12" pathLength="100" />
        </svg>
        <PnrField
          digits={digits}
          onDigits={handleDigits}
          visible={visible}
          onToggleVisible={() => setVisible(!visible)}
          error={error}
          valid={valid}
          disabled={busy}
        />
      </div>
      {/* Hjälptext, eller felet i rött. role="alert" gör att skärmläsare läser upp felet direkt. */}
      <p className={'help' + (error ? ' help--error' : '')} role={error ? 'alert' : undefined}>
        {error || '10 eller 12 siffror.'}
      </p>
 
      {/* Steg 2: legitimera */}
      <div className="bpf-row">
        <span className="bpf-num">2</span>
        <span className="field-label">Legitimera</span>
      </div>
      {/* aria-live: skärmläsare läser upp när texten byts till Monterar… och Ansluten */}
      <button type="submit" className={'block-btn is-' + phase} disabled={busy} aria-live="polite">
        <span className="block-top">{buttonLabel}</span>
      </button>
 
      {/* Microsoft-inloggning för anställda: hoppar över numret och loggar in direkt */}
      <button type="button" className="link-btn" onClick={() => !busy && fakeLogin()} disabled={busy}>
        <MsLogo /> Anställd? Microsoft-inloggning
      </button>
    </form>
  )
}
 