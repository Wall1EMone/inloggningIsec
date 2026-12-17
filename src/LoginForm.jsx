import { useState } from 'react'
import MsLogo from './MsLogo.jsx'
import PnrField from './PnrField.jsx'
 
// Inloggningen i "ritningsstil": formuläret ser ut som en del av en ritning.
// Rutnät i bakgrunden, hörnmarkeringar, numrerade steg och en knapp som ser ut
// som ett modulblock.
export default function LoginForm() {
  // Personnumret, bara siffrorna (t.ex. '198112189876')
  const [digits, setDigits] = useState('')
  // Om siffrorna ska synas i klartext i stället för stjärnor
  const [visible, setVisible] = useState(false)
 
  // Stoppar webbläsaren från att ladda om sidan när formuläret skickas.
  // Den riktiga inloggningen kopplas in i ett senare steg.
  function handleSubmit(event) {
    event.preventDefault()
  }
 
  return (
    // noValidate: vi gör egen kontroll av numret senare, inte webbläsarens bubblor
    <form className="login-form v-blueprint" onSubmit={handleSubmit} noValidate>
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
        {/* htmlFor kopplar etiketten till fältet med id="pnr", klick på texten ger fokus */}
        <label className="field-label" htmlFor="pnr">Personnummer</label>
      </div>
      <div className="bpf-field">
        {/* Ramen som ritas upp runt fältet när det får fokus.
            pathLength="100" gör att ramens längd räknas som 100, oavsett storlek,
            så CSS kan "rita" den med stroke-dashoffset från 100 till 0. */}
        <svg className="bpf-outline" aria-hidden="true">
          <rect rx="12" pathLength="100" />
        </svg>
        {/* Personnummerfältet. Värdet bor här i LoginForm, fältet visar det. */}
        <PnrField
          digits={digits}
          onDigits={setDigits}
          visible={visible}
          onToggleVisible={() => setVisible(!visible)}
        />
      </div>
      <p className="help">10 eller 12 siffror.</p>
 
      {/* Steg 2: legitimera. Knappen är ett modulblock med tjock underkant. */}
      <div className="bpf-row">
        <span className="bpf-num">2</span>
        <span className="field-label">Legitimera</span>
      </div>
      {/* Yttre knappen är blockets mörka underkant, inre span är ovansidan som trycks ner */}
      <button type="submit" className="block-btn">
        <span className="block-top">Fortsätt med BankID</span>
      </button>
 
      {/* Microsoft-inloggning för anställda. type="button" så den inte skickar formuläret. */}
      <button type="button" className="link-btn">
        <MsLogo /> Anställd? Microsoft-inloggning
      </button>
    </form>
  )
}
 