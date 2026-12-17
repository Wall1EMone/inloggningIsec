// Hjälpfunktioner för personnummer.
// En vanlig .js-fil (inte .jsx) eftersom den bara innehåller logik, ingen JSX.
 
// Plockar ut bara siffrorna, högst 12 stycken.
// /\D/g betyder "alla tecken som inte är siffror", och de byts mot ingenting.
export function onlyDigits(value) {
    return value.replace(/\D/g, '').slice(0, 12)
  }
   