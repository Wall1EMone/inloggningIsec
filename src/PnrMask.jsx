// Mall och räknare för personnummerfältet.
// Själva <input> har osynlig text. Mallen ligger ovanpå och visar
// en * för varje skriven siffra och resten av mallen i svagare färg.
 
import { pnrValid } from './pnr.js'
 
// Väljer mall: 12 siffror (ÅÅÅÅMMDD-NNNN) eller 10 siffror (ÅÅMMDD-NNNN).
// Börjar numret med 19 eller 20 gissar vi på 12 siffror, annars 10.
// Men den som är född t.ex. 2019 och skriver 10 siffror börjar också med 19.
// Därför: har man skrivit exakt 10 siffror och de är ett giltigt 10-siffrigt
// personnummer, då är det klart, och mallen byter till 10 siffror.
// Skriver man vidare (11:e siffran) blir det 12 siffror igen.
export function pnrTemplate(digits) {
  if (digits.length === 10 && pnrValid(digits)) return 'ÅÅMMDD-NNNN'
  return /^(19|20)/.test(digits) || digits.length > 10 ? 'ÅÅÅÅMMDD-NNNN' : 'ÅÅMMDD-NNNN'
}
 
// Lägger in ett bindestreck före de fyra sista siffrorna, t.ex. 19811218-9876
export function pnrFormat(value) {
  const digits = value.replace(/\D/g, '').slice(0, 12)
  // Var i mallen bindestrecket står (8 för 12 siffror, 6 för 10 siffror)
  const dash = pnrTemplate(digits).indexOf('-')
  if (digits.length <= dash) return digits
  return digits.slice(0, dash) + '-' + digits.slice(dash)
}
 
// Mallen som ligger ovanpå fältet. Ett <span> per tecken i mallen.
export function PnrMask({ value, visible }) {
  const digits = value.replace(/\D/g, '')
  const template = pnrTemplate(digits)
  const shown = pnrFormat(value)
  return (
    <span className="pnr-mask" aria-hidden="true">
      {template.split('').map((ch, i) => {
        // Inte skrivet än: visa mallens bokstav (Å, M, D eller N) svagt
        if (i >= shown.length) return <span key={i}>{ch}</span>
        // Skrivet: visa siffran om "visa" är på, annars en stjärna. Bindestrecket visas alltid.
        const c = shown[i]
        return (
          <span key={i} className="is-typed">
            {c === '-' || visible ? c : '*'}
          </span>
        )
      })}
    </span>
  )
}
 
// Räknaren till höger, t.ex. 7/12. Blir grön när valid är true (kopplas in i nästa steg).
export function PnrCount({ value, valid = false }) {
  const digits = value.replace(/\D/g, '')
  // Inget skrivet: visa ingen räknare alls
  if (digits.length === 0) return null
  // Hur många siffror mallen har totalt (10 eller 12)
  const total = pnrTemplate(digits).replace('-', '').length
  return (
    <span className={'pnr-count' + (valid ? ' is-valid' : '')} aria-live="polite">
      {digits.length}/{total}
    </span>
  )
}
 