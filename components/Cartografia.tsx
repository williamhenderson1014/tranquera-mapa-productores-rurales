// Cartografía dibujada a mano, en la misma paleta que el resto del sitio.
// Es un mapa de fondo, no una librería: los parcelarios, el arroyo, las rutas
// y el pueblo están puestos para que los pines caigan sobre algo creíble.
export default function Cartografia() {
  return (
    <svg viewBox="0 0 320 620" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <pattern id="arado" width="7" height="7" patternTransform="rotate(28)" patternUnits="userSpaceOnUse">
          <line x1="0" y1="0" x2="0" y2="7" stroke="rgba(46,125,82,0.22)" strokeWidth="1" />
        </pattern>
        <pattern id="arado2" width="9" height="9" patternTransform="rotate(-14)" patternUnits="userSpaceOnUse">
          <line x1="0" y1="0" x2="0" y2="9" stroke="rgba(192,85,42,0.16)" strokeWidth="1" />
        </pattern>
      </defs>

      <rect width="320" height="620" fill="#eee9da" />

      {/* parcelario */}
      <path d="M0 0h140v120H0z" fill="rgba(46,125,82,0.09)" />
      <path d="M140 0h180v86H140z" fill="rgba(46,125,82,0.05)" />
      <path d="M172 96h148v128H172z" fill="url(#arado)" />
      <path d="M0 132h150v112H0z" fill="rgba(46,125,82,0.13)" />
      <path d="M0 256h108v150H0z" fill="url(#arado2)" />
      <path d="M120 256h200v96H120z" fill="rgba(46,125,82,0.07)" />
      <path d="M118 364h202v122H118z" fill="rgba(46,125,82,0.12)" />
      <path d="M0 418h104v202H0z" fill="rgba(46,125,82,0.06)" />
      <path d="M116 498h204v122H116z" fill="url(#arado)" />

      {/* alambrados */}
      <g stroke="rgba(21,36,29,0.16)" strokeWidth="1" fill="none">
        <path d="M0 120h320M0 244h320M0 352h320M0 486h320M0 128h150" />
        <path d="M140 0v96M172 96v128M108 244v174M104 418v202M116 486v134M240 352v134" />
      </g>

      {/* arroyo */}
      <path
        d="M-10 196c46 8 62 46 104 58s70-16 116 6 66 62 122 54"
        fill="none"
        stroke="rgba(46,125,82,0.4)"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        d="M-10 196c46 8 62 46 104 58s70-16 116 6 66 62 122 54"
        fill="none"
        stroke="rgba(244,240,230,0.55)"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* rutas */}
      <g fill="none" strokeLinecap="round">
        <path d="M-10 92C70 96 116 150 150 250s28 210 92 292" stroke="rgba(21,36,29,0.34)" strokeWidth="9" />
        <path
          d="M-10 92C70 96 116 150 150 250s28 210 92 292"
          stroke="#eee9da"
          strokeWidth="2.4"
          strokeDasharray="9 11"
        />
        <path d="M28 -10c26 130 88 190 200 214 42 9 74 34 102 62" stroke="rgba(21,36,29,0.2)" strokeWidth="6" />
        <path d="M330 430c-72 4-128-28-176-8s-88 14-164-16" stroke="rgba(21,36,29,0.16)" strokeWidth="4.5" />
      </g>

      {/* pueblo */}
      <g fill="rgba(21,36,29,0.3)">
        <rect x="34" y="66" width="13" height="11" rx="2" />
        <rect x="52" y="60" width="10" height="17" rx="2" />
        <rect x="34" y="82" width="9" height="9" rx="2" />
        <rect x="48" y="82" width="15" height="9" rx="2" />
        <rect x="68" y="70" width="11" height="21" rx="2" />
      </g>
      <text x="34" y="104" fill="rgba(21,36,29,0.5)" fontSize="9.5" fontWeight="600" letterSpacing="0.06em">
        VILLA ELISA
      </text>

      {/* montecitos */}
      <g fill="rgba(46,125,82,0.3)">
        <circle cx="252" cy="290" r="9" />
        <circle cx="266" cy="298" r="6.5" />
        <circle cx="243" cy="300" r="6" />
        <circle cx="70" cy="470" r="8" />
        <circle cx="83" cy="477" r="6" />
        <circle cx="288" cy="540" r="7.5" />
      </g>

      <text x="196" y="176" fill="rgba(21,36,29,0.34)" fontSize="8.5" letterSpacing="0.1em">
        RUTA 20
      </text>
      <text x="30" y="330" fill="rgba(21,36,29,0.3)" fontSize="8.5" letterSpacing="0.1em">
        ARROYO EL TALA
      </text>
    </svg>
  )
}
