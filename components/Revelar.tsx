'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'

export default function Revelar({ children, retraso = 0 }: { children: ReactNode; retraso?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [visto, setVisto] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisto(true)
          io.disconnect()
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={ref} className={`rev${visto ? ' visto' : ''}`} style={{ transitionDelay: `${retraso}ms` }}>
      {children}
    </div>
  )
}
