// Microsofts logga: fyra färgade rutor i ett rutnät 2 x 2
export default function MsLogo() {
    return (
      // viewBox 0 0 20 20 = ritytan är 20 x 20 enheter, width/height = storleken på skärmen
      <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
        <rect x="1" y="1" width="8.5" height="8.5" fill="#f25022" />
        <rect x="10.5" y="1" width="8.5" height="8.5" fill="#7fba00" />
        <rect x="1" y="10.5" width="8.5" height="8.5" fill="#00a4ef" />
        <rect x="10.5" y="10.5" width="8.5" height="8.5" fill="#ffb900" />
      </svg>
    )
  }
   