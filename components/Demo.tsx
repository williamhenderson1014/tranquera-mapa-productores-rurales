'use client'

import { useEffect, useRef, useState } from 'react'
import { productores, VIGENCIA, type Productor } from '@/lib/datos'
import Cartografia from './Cartografia'
import {
  Alerta,
  Antena,
  Chequeo,
  Flecha,
  Guardado,
  Lupa,
  Marcador,
  Persona,
  Reloj,
  Rubro,
  Ruta,
  SinAntena,
  Wasap,
} from './Iconos'

/* El productor que se revalida desde WhatsApp mas abajo en la pagina. */
const REVALIDA = 'cayetano'

function useNumero(objetivo: number) {
  const [n, setN] = useState(objetivo)
  const ref = useRef(objetivo)
  useEffect(() => {
    const desde = ref.current
    if (desde === objetivo) return
    const t0 = performance.now()
    let raf = 0
    const paso = (t: number) => {
      const k = Math.min(1, (t - t0) / 420)
      const e = 1 - Math.pow(1 - k, 3)
      setN(Math.round(desde + (objetivo - desde) * e))
      if (k < 1) raf = requestAnimationFrame(paso)
      else ref.current = objetivo
    }
    raf = requestAnimationFrame(paso)
    return () => cancelAnimationFrame(raf)
  }, [objetivo])
  return n
}

function antiguedad(d: number) {
  if (d === 0) return 'confirmado recién'
  if (d === 1) return 'confirmado ayer'
  if (d < 30) return `confirmado hace ${d} días`
  if (d < 60) return `sin confirmar hace ${d} días`
  return `sin confirmar hace ${Math.round(d / 30)} meses`
}

export default function Demo() {
  const [regla, setRegla] = useState(true)
  const [senal, setSenal] = useState(true)
  const [sel, setSel] = useState<string | null>(null)
  const [dias, setDias] = useState<Record<string, number>>({})
  const [charla, setCharla] = useState<'abierta' | 'si' | 'no'>('abierta')

  const d = (p: Productor) => dias[p.id] ?? p.dias
  const vigente = (p: Productor) => d(p) <= VIGENCIA
  const inerte = (p: Productor) => !senal && !p.guardado

  const enBase = productores.filter((p) => (regla ? vigente(p) : true))
  const vencidosVisibles = enBase.filter((p) => !vigente(p))
  const activos = enBase.filter((p) => !inerte(p))
  const lista = [...activos].sort((a, b) => a.km - b.km)
  const elegido = enBase.find((p) => p.id === sel && !inerte(p)) ?? null

  const nMapa = useNumero(activos.length)
  const nMal = useNumero(regla ? productores.length - enBase.length : vencidosVisibles.length)
  const nCache = useNumero(productores.filter((p) => p.guardado && vigente(p)).length)

  useEffect(() => {
    if (sel && !enBase.some((p) => p.id === sel && !inerte(p))) setSel(null)
  }, [regla, senal, sel, enBase])

  const revalidado = productores.find((p) => p.id === REVALIDA)!
  const diasRev = dias[REVALIDA] ?? revalidado.dias
  const revVigente = diasRev <= VIGENCIA

  const responder = (si: boolean) => {
    setCharla(si ? 'si' : 'no')
    setDias((s) => ({ ...s, [REVALIDA]: si ? 0 : revalidado.dias }))
  }

  return (
    <>
      <section className="envoltura portada">
        <div>
          <span className="etiqueta">
            <Marcador s={13} c="var(--campo)" /> Mapa de emprendimientos rurales
          </span>
          <h1>
            El mapa sirve mientras <em>lo que muestra sigue siendo cierto</em>
          </h1>
          <p className="bajada">
            Localizar productores por geolocalización es la parte fácil. Lo que decide si la app vive es quién carga
            las fichas y qué pasa con las que nadie volvió a tocar. Tocá los dos interruptores y mirá el mapa.
          </p>

          <div className="mandos">
            <button className="mando" data-on={regla} onClick={() => setRegla((v) => !v)}>
              <span className="llave" />
              <span className="mando-txt">
                <span className="mando-tit">Regla de vigencia</span>
                <span className="mando-pie">
                  {regla
                    ? `Solo se muestra lo confirmado en los últimos ${VIGENCIA} días.`
                    : 'Apagada. El mapa muestra fichas que nadie confirma hace meses.'}
                </span>
              </span>
            </button>

            <button className="mando" data-tono="tierra" data-on={!senal} onClick={() => setSenal((v) => !v)}>
              <span className="llave" />
              <span className="mando-txt">
                <span className="mando-tit">Turista sin señal en la ruta</span>
                <span className="mando-pie">
                  {senal
                    ? 'Con datos. Todo el mapa disponible.'
                    : 'Sin datos. Queda lo que ya se había guardado en el celular.'}
                </span>
              </span>
            </button>
          </div>

          <div className="marcador">
            <div>
              <b>{nMapa}</b>
              <span>En el mapa ahora</span>
            </div>
            <div className={regla ? '' : 'rojo'}>
              <b>{nMal}</b>
              <span>{regla ? 'Ocultos por vencidos' : 'Mostrando datos vencidos'}</span>
            </div>
            <div>
              <b>{nCache}</b>
              <span>Guardados sin señal</span>
            </div>
          </div>
        </div>

        <div className="telefono-zona">
          <div className="telefono">
            <div className="muesca" />
            <div className="pantalla">
              <div className="app-barra">
                <div className="app-fila">
                  <Marcador s={16} c="var(--campo)" />
                  <span className="app-tit">Cerca tuyo</span>
                  <span className="senal" data-off={!senal}>
                    {senal ? <Antena /> : <SinAntena />}
                    {senal ? 'En línea' : 'Sin señal'}
                  </span>
                </div>
                <div className="buscador">
                  <Lupa c="var(--tenue)" />
                  Buscar miel, quesos, dulces, ferias
                </div>
              </div>

              <div className="mapa" data-sinsenal={!senal}>
                <Cartografia />

                {!senal && (
                  <div className="aviso">
                    <Guardado s={14} c="var(--crema)" />
                    <span>
                      Estás sin datos. Te muestro los {nCache} emprendimientos que ya se habían guardado en el celular,
                      con teléfono y cómo llegar.
                    </span>
                  </div>
                )}
                {senal && !regla && vencidosVisibles.length > 0 && (
                  <div className="aviso">
                    <Alerta s={14} c="var(--crema)" />
                    <span>
                      {vencidosVisibles.length} fichas sin confirmar hace meses. El turista maneja hasta la tranquera y
                      no hay nadie.
                    </span>
                  </div>
                )}

                <div className="yo" style={{ left: '50%', top: '46%' }} />

                {enBase.map((p, i) => (
                  <button
                    key={p.id}
                    className="pin"
                    style={{ left: `${p.x}%`, top: `${p.y}%`, animationDelay: `${i * 55}ms` }}
                    data-sel={sel === p.id}
                    data-vencido={!vigente(p)}
                    data-inerte={inerte(p)}
                    onClick={() => !inerte(p) && setSel(sel === p.id ? null : p.id)}
                    aria-label={p.nombre}
                  >
                    {sel === p.id && <span className="pin-aro" />}
                    <span className="pin-cuerpo">
                      <Rubro tipo={p.rubro} />
                    </span>
                  </button>
                ))}
              </div>

              <div className="hoja">
                {elegido ? (
                  <div className="ficha" key={elegido.id}>
                    <div className="ficha-foto">
                      <img src={elegido.img} alt={elegido.nombre} />
                      <button className="volver" onClick={() => setSel(null)} aria-label="Volver">
                        <Flecha s={16} c="var(--tinta)" />
                      </button>
                      <span className="sello" data-mal={!vigente(elegido)}>
                        {antiguedad(d(elegido))}
                      </span>
                    </div>
                    <div className="ficha-cuerpo">
                      <div className="ficha-n">{elegido.nombre}</div>
                      <div className="ficha-r">
                        {elegido.rubro} · a {elegido.km} km
                      </div>
                      <div className="pastillas">
                        {elegido.productos.map((x, i) => (
                          <span className="pastilla" key={x} style={{ animationDelay: `${i * 60}ms` }}>
                            {x}
                          </span>
                        ))}
                      </div>
                      <div className="llegar">
                        <Ruta s={14} c="var(--campo)" />
                        <span>{elegido.llegar}</span>
                      </div>
                      <div className="acciones">
                        <span className="boton">
                          <Wasap s={14} c="#fff" /> Escribirle al productor
                        </span>
                        <span className="boton suave">
                          <Marcador s={15} c="var(--tinta)" />
                        </span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="tirador" />
                    <div className="lista">
                      {lista.map((p) => (
                        <button className="fila" key={p.id} onClick={() => setSel(p.id)}>
                          <img src={p.img} alt="" />
                          <span className="fila-txt">
                            <span className="fila-n">{p.nombre}</span>
                            <span className="fila-d">
                              {vigente(p) ? p.productos.slice(0, 3).join(' · ') : antiguedad(d(p))}
                            </span>
                          </span>
                          <span className="km">{p.km} km</span>
                        </button>
                      ))}
                      {lista.length === 0 && (
                        <div className="llegar" style={{ margin: 10 }}>
                          <Alerta s={14} c="var(--tierra)" />
                          <span>No hay nada guardado para mostrar sin señal.</span>
                        </div>
                      )}
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="seccion" id="productor">
        <div className="envoltura">
          <div className="seccion-cab">
            <h2>El productor no instala nada</h2>
            <p>
              El que tiene la barrera tecnológica es justamente el que tiene que mantener la ficha viva. Por eso su
              lado no es una segunda app: es un mensaje semanal que se contesta con un toque, y una ficha que vuelve
              al mapa sola.
            </p>
          </div>

          <div className="dos">
            <div className="hilo">
              <div className="hilo-cab">
                <span className="avatar">
                  <Persona s={18} c="#fff" />
                </span>
                <span>
                  <span className="hilo-n">Marcela · Granja San Cayetano</span>
                  <span className="hilo-e">WhatsApp, sábado 9:00</span>
                </span>
              </div>

              <div className="globo dellos">
                Hola Marcela, soy Tranquera. ¿Esta semana tenés huevos y pollo para vender?
                <br />
                Contestá con un toque, no hace falta escribir nada.
                <span className="hora">9:00</span>
              </div>

              {charla === 'abierta' && (
                <div className="respuestas">
                  <button className="resp" onClick={() => responder(true)}>
                    Sí, tengo
                  </button>
                  <button className="resp no" onClick={() => responder(false)}>
                    Esta semana no
                  </button>
                </div>
              )}

              {charla !== 'abierta' && (
                <>
                  <div className="globo mio">
                    {charla === 'si' ? 'Sí, tengo' : 'Esta semana no'}
                    <span className="hora">9:04</span>
                  </div>
                  <div className="globo dellos">
                    {charla === 'si'
                      ? 'Listo. Tu ficha ya está de vuelta en el mapa y queda vigente 30 días más. Si algo cambia, mandame la palabra pausa.'
                      : 'Perfecto, la dejo en pausa así nadie viaja al pepe. Te escribo el sábado que viene.'}
                    <span className="hora">9:04</span>
                  </div>
                  <div className="respuestas">
                    <button
                      className="resp"
                      onClick={() => {
                        setCharla('abierta')
                        setDias((s) => {
                          const c = { ...s }
                          delete c[REVALIDA]
                          return c
                        })
                      }}
                    >
                      Probar de nuevo
                    </button>
                  </div>
                </>
              )}
            </div>

            <div className="notas">
              <div className="nota" style={{ borderColor: revVigente ? 'var(--campo)' : undefined }}>
                <span
                  className="nota-ico"
                  style={{ background: revVigente ? 'var(--campo-suave)' : 'var(--tierra-suave)' }}
                >
                  {revVigente ? <Chequeo s={18} c="var(--campo)" /> : <Reloj s={18} c="var(--tierra)" />}
                </span>
                <div>
                  <h3>{revalidado.nombre}</h3>
                  <p>
                    {antiguedad(diasRev)}.{' '}
                    <b style={{ color: revVigente ? 'var(--campo)' : 'var(--tierra)' }}>
                      {revVigente ? 'Visible en el mapa de arriba.' : 'Fuera del mapa hasta que confirme.'}
                    </b>
                  </p>
                </div>
              </div>

              <div className="nota">
                <span className="nota-ico">
                  <Ruta s={18} c="var(--campo)" />
                </span>
                <div>
                  <h3>Cómo llegar, escrito por el productor</h3>
                  <p>
                    En el campo el pin cae sobre la ruta y la entrada está 300 metros más adelante. La referencia en
                    palabras, la tranquera azul, el puente de hierro, es lo que evita la vuelta en U.
                  </p>
                </div>
              </div>

              <div className="nota">
                <span className="nota-ico">
                  <Guardado s={18} c="var(--campo)" />
                </span>
                <div>
                  <h3>Lo que ya viste queda en el celular</h3>
                  <p>
                    El turista abre la app en la ruta, que es justo donde se corta la señal. Foto, teléfono y cómo
                    llegar quedan guardados de la última vez que hubo datos.
                  </p>
                </div>
              </div>

              <div className="nota">
                <span className="nota-ico">
                  <Persona s={18} c="var(--campo)" />
                </span>
                <div>
                  <h3>La primera carga la hace el técnico</h3>
                  <p>
                    Nadie espera que el productor se dé de alta solo. El técnico del organismo carga los primeros
                    treinta con los datos que ya tiene, y recién ahí el mapa tiene algo para mostrar.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
