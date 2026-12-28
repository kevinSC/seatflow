import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { empty, rows, selection, update, type Action } from './booking.ts'
import './style.css'

const pesos = new Intl.NumberFormat('es-CO', {
  style: 'currency', currency: 'COP', currencyDisplay: 'code', maximumFractionDigits: 0,
})
// Allow the currency code to wrap in narrow seat maps.
const money = (value: number) => pesos.format(value).replace('\u00a0', ' ')

export function App() {
  const [booking, setBooking] = useState(empty)
  const [now, setNow] = useState(Date.now)
  const { chosen, total } = selection(booking)
  const held = booking.until !== null
  const seconds = Math.max(0, Math.ceil(((booking.until ?? now) - now) / 1000))

  function send(action: Action) {
    const time = Date.now()
    setNow(time)
    setBooking(previous => update(previous, action, time))
  }

  useEffect(() => {
    if (!held) return
    const tick = () => send({ type: 'tick' })
    const timer = window.setInterval(tick, 250)
    document.addEventListener('visibilitychange', tick)
    return () => {
      clearInterval(timer)
      document.removeEventListener('visibilitychange', tick)
    }
  }, [held])

  return <>
    <header><strong><i aria-hidden="true"/>SeatFlow</strong><span>Demostración</span></header>
    <main>
      <section aria-labelledby="title">
        <h1 id="title">Elige tus asientos</h1>
        <p>Selecciona uno o varios asientos. Los precios están en pesos colombianos.</p>
        <div className="map">
          <div className="stage">Escenario</div>
          {rows.map(row => <div className="row" key={row[0].id}>
            <b>{row[0].id[0]}</b>
            {row.map(({id, price, sold}) => {
              const active = booking.ids.includes(id)
              return <button key={id} disabled={sold || held} aria-pressed={active}
                aria-label={id + ', ' + (sold ? 'ocupado' : money(price))}
                onClick={() => send({type:'toggle', id})}>
                {sold ? '×' : active ? '✓' : id.slice(1)}
              </button>
            })}
            <small>{money(row[0].price)}</small>
          </div>)}
          <div className="legend"><span>Libre</span><span>Tu selección</span><span>Ocupado</span></div>
        </div>
      </section>
      <aside aria-label="Resumen">
        <div className="poster">
          <small>En concierto</small>
          <h2>Horizonte</h2>
          Sala Aurora · 21:00 h
        </div>
        <div className="ticket">
          <h3>Tu selección ({chosen.length})</h3>
          {!chosen.length && <p>Sin asientos seleccionados.</p>}
          {chosen.map(s => <div className="line" key={s.id}>
            Asiento {s.id}<span>{money(s.price)}</span>
          </div>)}
          <div className="line total">Total<span>{money(total)}</span></div>
          <div role="status">{booking.message}</div>
          {held && <div role="timer">Tiempo restante: 0{Math.floor(seconds/60)}:{String(seconds%60).padStart(2,'0')}</div>}
          <button className="action" disabled={!chosen.length}
            onClick={() => send({ type: held ? 'release' : 'hold' })}>
            {held ? 'Liberar asientos' : 'Reservar por 1 minuto'}
          </button>
          <p>Simulación sin pagos ni reservas reales.</p>
        </div>
      </aside>
    </main>
  </>
}

if (!import.meta.env.SSR) createRoot(document.getElementById('root')!).render(<App/>)
