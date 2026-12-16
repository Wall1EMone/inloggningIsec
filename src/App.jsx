import Logo from "./Logo.jsx"

// Sidans skellet: två halvor brevid varandra.
// Vänster = varumärket (ritningen läggs in här senare).
// Höger = inloggningen (formuläret byggs i kommande steg).
export default function App() {
  return (
    <div>
      {/* Vänster halve: logga och text om tjänsten */}
      <aside className="brand-panel">
        <Logo />
        <div className="brand-text">
          <p className="eyebrow eyebrow--light">ISEC / Digital Service</p>
          <h2 className="brand-title">ISEC Login.</h2>
          <p className="brand-lead">Din gemensamma inloggning till ISEC:s digitala tjänster.</p>
          <p className="secure-badge">
            {/* Den gröna pricken pulserar lugnt, se @keyframe pulse i App.css */}
            <span className="secure-dot" arial-hidden="true"/>
            Säker identifiering
          </p>
        </div>
      </aside>

      {/* Höger halva: tills visare bara rubriken, formuläret kommer senare */}
      <main className="form-panel">
        <div className="login-form">
          <p className="eyebrow">Välkommen</p>
          <h1 className="form-title">Logga in</h1>
          <p className="form-lead">Här kommer formuläret att byggas.</p>
        </div>
        <footer className="form-footer">ISEC System · Gemensam inloggning</footer>
      </main>
    </div>
  )
}