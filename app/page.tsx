import Demo from '@/components/Demo'
import Revelar from '@/components/Revelar'
import { Tranquera, Marcador } from '@/components/Iconos'
import { ferias } from '@/lib/datos'

export default function Pagina() {
  return (
    <>
      <header className="barra">
        <div className="envoltura barra-in">
          <span className="marca">
            <Tranquera s={26} c="var(--campo)" />
            Tranquera
          </span>
          <span className="marca-sub">Productores rurales, consumidores y turistas</span>
          <span className="chip-demo">Demo</span>
        </div>
      </header>

      <main>
        <Demo />

        <section className="seccion">
          <div className="envoltura">
            <Revelar>
              <div className="seccion-cab">
                <h2>Ferias, eventos y experiencias</h2>
                <p>
                  Lo que difunde la app cuando ya hay productores adentro que lo llenen. Sale de las mismas fichas, así
                  que un evento no se carga dos veces.
                </p>
              </div>
            </Revelar>

            <div className="tira">
              {ferias.map((f, i) => (
                <Revelar key={f.nombre} retraso={i * 110}>
                  <article className="tarjeta">
                    <div className="tarjeta-foto">
                      <img src={f.img} alt={f.nombre} />
                    </div>
                    <div className="tarjeta-cuerpo">
                      <div className="fecha">{f.fecha}</div>
                      <h3>{f.nombre}</h3>
                      <p>{f.detalle}</p>
                    </div>
                  </article>
                </Revelar>
              ))}
            </div>

            <Revelar retraso={200}>
              <span className="etapa">
                <Marcador s={13} c="var(--tenue)" />
                Esta parte es de la etapa siguiente, cuando el mapa ya tenga a quién difundir
              </span>
            </Revelar>
          </div>
        </section>
      </main>

      <footer className="pie">
        <div className="envoltura pie-in">
          <span className="marca">
            <Tranquera s={22} c="var(--crema)" />
            Tranquera
          </span>
          <span style={{ opacity: 0.62 }}>Maqueta de demostración, datos de ejemplo</span>
          <span className="pie-der">© 2026</span>
        </div>
      </footer>
    </>
  )
}
