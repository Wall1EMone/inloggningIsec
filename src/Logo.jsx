// Enkelt ordmärke: vitt kort med "iSEC" och en liten limegrön fyrkant
export default function Logo() {
    return (
      // aria-label gör att skärmläsare läser upp namnet
      <div className="logo" aria-label="iSEC">
        <span className="logo-text">iSEC</span>
        {/* aria-hidden: fyrkanten är bara pynt och ska inte läsas upp */}
        <span className="logo-square" aria-hidden="true" />
      </div>
    )
  }
   