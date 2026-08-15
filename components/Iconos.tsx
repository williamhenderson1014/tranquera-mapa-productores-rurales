type P = { s?: number; c?: string }

const base = (s: number, c: string) => ({
  width: s,
  height: s,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: c,
  strokeWidth: 1.9,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
})

// Tranquera: la marca. Dos postes y las tablas cruzadas del porton de campo.
export function Tranquera({ s = 26, c = 'currentColor' }: P) {
  return (
    <svg {...base(s, c)}>
      <path d="M3 6v13M21 6v13" />
      <path d="M3 9.5h18M3 15.5h18" />
      <path d="M3 15.5 21 9.5M3 9.5l18 6" />
    </svg>
  )
}

export function Marcador({ s = 15, c = 'currentColor' }: P) {
  return (
    <svg {...base(s, c)} strokeWidth={2.2}>
      <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.4" />
    </svg>
  )
}

export function Lupa({ s = 15, c = 'currentColor' }: P) {
  return (
    <svg {...base(s, c)}>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4 4" />
    </svg>
  )
}

export function Antena({ s = 12, c = 'currentColor' }: P) {
  return (
    <svg {...base(s, c)} strokeWidth={2.2}>
      <path d="M5 12.5a9 9 0 0 1 14 0" />
      <path d="M8 16a5 5 0 0 1 8 0" />
      <circle cx="12" cy="19" r="1" />
    </svg>
  )
}

export function SinAntena({ s = 12, c = 'currentColor' }: P) {
  return (
    <svg {...base(s, c)} strokeWidth={2.2}>
      <path d="M8 16a5 5 0 0 1 8 0" />
      <circle cx="12" cy="19" r="1" />
      <path d="m4 4 16 16" />
    </svg>
  )
}

export function Guardado({ s = 12, c = 'currentColor' }: P) {
  return (
    <svg {...base(s, c)} strokeWidth={2.1}>
      <path d="M12 3v11" />
      <path d="m8 10.5 4 4 4-4" />
      <path d="M4 18.5h16" />
    </svg>
  )
}

export function Reloj({ s = 15, c = 'currentColor' }: P) {
  return (
    <svg {...base(s, c)}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 1.8" />
    </svg>
  )
}

export function Flecha({ s = 15, c = 'currentColor' }: P) {
  return (
    <svg {...base(s, c)} strokeWidth={2.2}>
      <path d="M14.5 5.5 8 12l6.5 6.5" />
    </svg>
  )
}

export function Ruta({ s = 15, c = 'currentColor' }: P) {
  return (
    <svg {...base(s, c)}>
      <path d="M9 3.5 6 20.5M15 3.5l3 17" />
      <path d="M11.8 6.5h.4M11.8 12h.4M11.8 17.5h.4" />
    </svg>
  )
}

export function Wasap({ s = 15, c = 'currentColor' }: P) {
  return (
    <svg {...base(s, c)}>
      <path d="M20 11.5a7.6 7.6 0 0 1-11.2 6.7L4 19.5l1.4-4.6A7.6 7.6 0 1 1 20 11.5Z" />
    </svg>
  )
}

export function Alerta({ s = 15, c = 'currentColor' }: P) {
  return (
    <svg {...base(s, c)}>
      <path d="M12 4.5 21 19.5H3L12 4.5Z" />
      <path d="M12 10v4M12 16.8h.01" />
    </svg>
  )
}

export function Chequeo({ s = 15, c = 'currentColor' }: P) {
  return (
    <svg {...base(s, c)} strokeWidth={2.3}>
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  )
}

export function Persona({ s = 15, c = 'currentColor' }: P) {
  return (
    <svg {...base(s, c)}>
      <circle cx="12" cy="8.5" r="3.6" />
      <path d="M5 20c0-3.6 3.1-5.6 7-5.6s7 2 7 5.6" />
    </svg>
  )
}

// Iconos chicos que van adentro del pin, por rubro.
export function Rubro({ tipo, s = 13, c = '#fff' }: { tipo: string; s?: number; c?: string }) {
  const p = base(s, c)
  if (tipo.includes('Miel') || tipo.includes('propóleos'))
    return (
      <svg {...p}>
        <path d="M7 8h10l1.5 4.5-1.5 7H7l-1.5-7L7 8Z" />
        <path d="M9.5 8V5.5h5V8" />
      </svg>
    )
  if (tipo.includes('Queso'))
    return (
      <svg {...p}>
        <path d="M4 15V9.5L20 6v9" />
        <path d="M4 15h16" />
      </svg>
    )
  if (tipo.includes('Dulces') || tipo.includes('Almacén'))
    return (
      <svg {...p}>
        <path d="M7.5 9.5h9v10h-9v-10Z" />
        <path d="M9 9.5V6h6v3.5" />
      </svg>
    )
  if (tipo.includes('Verdura') || tipo.includes('Huevos') || tipo.includes('Plantines'))
    return (
      <svg {...p}>
        <path d="M12 20V9" />
        <path d="M12 12c-4 0-6-2-6-6 4 0 6 2 6 6Z" />
        <path d="M12 14c4 0 6-2 6-6-4 0-6 2-6 6Z" />
      </svg>
    )
  if (tipo.includes('Vino'))
    return (
      <svg {...p}>
        <path d="M8 4h8l-1 6a3 3 0 0 1-6 0L8 4Z" />
        <path d="M12 13v7M9 20h6" />
      </svg>
    )
  if (tipo.includes('Feria'))
    return (
      <svg {...p}>
        <path d="M4 10h16l-1.5-4h-13L4 10Z" />
        <path d="M6 10v9h12v-9" />
      </svg>
    )
  return (
    <svg {...p}>
      <path d="M4 11 12 4.5 20 11" />
      <path d="M6.5 10v9h11v-9" />
    </svg>
  )
}
