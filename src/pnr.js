// Hjälpfunktioner för personnummer.
// En vanlig .js-fil (inte .jsx) eftersom den bara innehåller logik, ingen JSX.
 
// Plockar ut bara siffrorna, högst 12 stycken.
// /\D/g betyder "alla tecken som inte är siffror", och de byts mot ingenting.
export function onlyDigits(value) {
    return value.replace(/\D/g, '').slice(0, 12)
  }
   
  // Luhn-kontroll: den sista siffran i ett personnummer är en kontrollsiffra.
  // Man tar de tio sista siffrorna och multiplicerar varannan med 2 och varannan med 1.
  // Blir en produkt tvåsiffrig (t.ex. 14) drar man bort 9 (14 - 9 = 5, samma som 1 + 4).
  // Summan av allt ska vara jämnt delbar med 10.
  export function luhnOk(digits) {
    const ten = digits.slice(-10)
    if (ten.length !== 10) return false
    let sum = 0
    for (let i = 0; i < 10; i++) {
      let n = Number(ten[i]) * (i % 2 === 0 ? 2 : 1)
      if (n > 9) n -= 9
      sum += n
    }
    return sum % 10 === 0
  }
   
  // Tolkar födelsedatumet. Returnerar ett Date-objekt, eller null om datumet inte finns.
  // Dag 61–91 betyder samordningsnummer, då dras 60 bort.
  export function birthDate(digits) {
    if (digits.length !== 10 && digits.length !== 12) return null
    let year
    let rest
    if (digits.length === 12) {
      // ÅÅÅÅMMDDNNNN: de fyra första är hela året
      year = Number(digits.slice(0, 4))
      rest = digits.slice(4)
    } else {
      // ÅÅMMDDNNNN: gissa århundrade. Större än årets två sista siffror = 1900-talet.
      const yy = Number(digits.slice(0, 2))
      const now = new Date().getFullYear() % 100
      year = (yy > now ? 1900 : 2000) + yy
      rest = digits.slice(2)
    }
    const month = Number(rest.slice(0, 2))
    let day = Number(rest.slice(2, 4))
    if (day > 60) day -= 60
    // new Date rättar själv till omöjliga datum (31 februari blir 3 mars).
    // Därför kollar vi att år, månad och dag är oförändrade efteråt.
    const d = new Date(year, month - 1, day)
    if (d.getFullYear() !== year || d.getMonth() !== month - 1 || d.getDate() !== day) return null
    // Ingen kan vara född i framtiden
    if (d > new Date()) return null
    return d
  }
   
  // Hela kontrollen: rätt längd, riktigt datum och rätt kontrollsiffra
  export function pnrValid(digits) {
    return (digits.length === 10 || digits.length === 12) && birthDate(digits) !== null && luhnOk(digits)
  }
   