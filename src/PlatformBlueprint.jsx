// Den animerade delen: SECURA-plattformens moduler som block på en isometrisk ritning.
// Fasen ('idle', 'focus', 'loading' eller 'done') styr allt via en CSS-klass. Själva rörelsen sker i App.css.
 
// Modulerna: namn, kod på ritningen, ikon och hur långt de svävar ifrån sin plats (dx, dy, höjd dz)
const MODULES = [
    { name: 'Portfölj', code: 'M-01', icon: 'portfolio', dx: -46, dy: -30, dz: 70, rz: -9 },
    { name: 'Fond', code: 'M-02', icon: 'fund', dx: 8, dy: -54, dz: 95, rz: 6 },
    { name: 'Kundwebb', code: 'M-03', icon: 'web', dx: 52, dy: -18, dz: 60, rz: 11 },
    { name: 'Rapport/API', code: 'M-04', icon: 'api', dx: -40, dy: 34, dz: 85, rz: -7 },
    { name: 'Moln', code: 'M-05', icon: 'cloud', dx: -14, dy: 60, dz: 105, rz: 8 },
    { name: 'Risk', code: 'M-06', icon: 'risk', dx: 64, dy: 38, dz: 70, rz: -11 },
  ]
   
  // Statusraden i ritningens hörn, en text per fas
  const STATUS = {
    idle: 'Ritning A-01 · 0/6 moduler anslutna',
    focus: 'Ritning aktiv · redo att montera',
    loading: 'Ansluter moduler…',
    done: 'SECURA Platform · 6/6 anslutna',
  }
   
  // Små linjeikoner, en per modul
  function ModuleIcon({ type }) {
    const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }
    switch (type) {
      case 'portfolio':
        return <path {...common} d="M4 18V9M10 18V5M16 18v-6M3 20h18" />
      case 'fund':
        return (
          <g {...common}>
            <circle cx="12" cy="12" r="8" />
            <path d="M12 4v8l6 5" />
          </g>
        )
      case 'web':
        return (
          <g {...common}>
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="M3 9h18M6.5 7h.01M9 7h.01" />
          </g>
        )
      case 'api':
        return <path {...common} d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14" />
      case 'cloud':
        return <path {...common} d="M7 18h10a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.1 11 3.5 3.5 0 0 0 7 18Z" />
      case 'risk':
        return <path {...common} d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6l8-3ZM9 12l2 2 4-4" />
      default:
        return null
    }
  }
   
  // Ritningen till vänster. phase kommer från App, samma fas som formuläret använder.
  // aria-hidden: allt här är dekoration, skärmläsare hoppar över det.
  // effect = 'charge' (blocken laddas upp och lyser), 'boom' (de exploderar) eller tomt.
  export default function PlatformBlueprint({ phase, effect = '' }) {
    return (
      <div className={'blueprint is-' + phase + (effect ? ' is-' + effect : '')} aria-hidden="true">
        {/* Bakgrundsrutnätet: ett svagt och ett tänt lager som tonas in vid fokus */}
        <div className="bp-grid" />
        <div className="bp-grid bp-grid--lit" />
   
        {/* Scenen med perspektiv där det isometriska planet ligger */}
        <div className="bp-stage">
          <div className="bp-plane">
            {/* Golvet: ritningens rutnät och hörnmarkeringar */}
            <div className="bp-floor">
              <span className="bp-corner bp-corner--tl" />
              <span className="bp-corner bp-corner--tr" />
              <span className="bp-corner bp-corner--bl" />
              <span className="bp-corner bp-corner--br" />
            </div>
   
            {/* Plattan som tänds när plattformen är komplett */}
            <div className="bp-base" />
   
            {/* En plats per modul: streckad kontur på golvet + blocket som svävar ovanför */}
            <div className="bp-slots">
              {MODULES.map((m, i) => (
                // style med CSS-variabler: varje block får sina egna värden,
                // och CSS:en räknar ut var blocket ska vara med calc()
                <div
                  key={m.code}
                  className="bp-slot"
                  style={{
                    '--dx': m.dx + 'px',
                    '--dy': m.dy + 'px',
                    '--dz': m.dz + 'px',
                    '--i': i,
                    '--rz': m.rz + 'deg',
                  }}
                >
                  {/* Tre lager i varandra: skugga på golvet, flytt mot platsen och gungning.
                      Varje lager har sin egen transform, så de krockar inte med varandra. */}
                  <div className="bp-shadow" />
                  <div className="bp-move">
                    <div className="bp-bob">
                      <div className="bp-card">
                        <svg className="bp-icon" viewBox="0 0 24 24" width="22" height="22">
                          <ModuleIcon type={m.icon} />
                        </svg>
                        <span className="bp-name">{m.name}</span>
                        <span className="bp-code">{m.code}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
   
        {/* Platta etiketter ovanpå scenen: status och välkomsttexten */}
        <p className="bp-status">
          <span className="bp-status-dot" />
          {STATUS[phase]}
        </p>
        <p className="bp-welcome">Välkommen in</p>
      </div>
    )
  }
   