import { PnrMask, PnrCount, pnrFormat } from './PnrMask.jsx'
import { onlyDigits } from './pnr.js'
 
// Personnummerfältet: stjärnmall, räknare och visa/dölj-knapp.
// Fältet sparar inget själv. LoginForm äger värdet och skickar ner det som props
// (digits, visible) tillsammans med funktioner för att ändra dem (onDigits, onToggleVisible).
export default function PnrField({ digits, onDigits, visible, onToggleVisible }) {
  return (
    <div className="field">
      {/* Mallen med stjärnor ligger ovanpå fältet */}
      <PnrMask value={digits} visible={visible} />
      <input
        id="pnr"
        className="pnr-input"
        type="text"
        inputMode="numeric"
        autoComplete="off"
        spellCheck="false"
        // Fältet visar alltid det formaterade värdet, t.ex. 19811218-9876
        value={pnrFormat(digits)}
        // Vid varje knapptryck: plocka ut siffrorna och skicka upp dem till LoginForm
        onChange={(e) => onDigits(onlyDigits(e.target.value))}
      />
      <PnrCount value={digits} />
      {/* Ögat: visar eller döljer siffrorna */}
      <button
        type="button"
        className="eye-btn"
        onClick={onToggleVisible}
        aria-label={visible ? 'Dölj personnummer' : 'Visa personnummer'}
        aria-pressed={visible}
      >
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" fill="none" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" strokeWidth="1.7" />
          {/* Ett snett streck över ögat när siffrorna är dolda */}
          {!visible && <path d="M4 20 20 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />}
        </svg>
      </button>
    </div>
  )
}
 