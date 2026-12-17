import Julgran from './Julgran.jsx'
 
// Sidan som visas efter inloggning: mörk bakgrund, granen i mitten och en hälsning.
// onLogout är funktionen från App som loggar ut och visar inloggningen igen.
export default function Julsida({ onLogout }) {
  return (
    <div className="julsida">
      <Julgran />
      <div className="julsida-text">
        <p className="eyebrow eyebrow--light">ISEC · Inloggad</p>
        <h1 className="julsida-title">God jul!</h1>
        <p className="julsida-lead">Du är inloggad. Ta det lugnt en stund.</p>
        <button type="button" className="julsida-logout" onClick={onLogout}>
          Logga ut
        </button>
      </div>
    </div>
  )
}
 