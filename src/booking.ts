const sold = new Set(['A2','A3','A7','B4','C6','C7','D1','D2','E5','F8'])
export const rows = [...'ABCDEF'].map((letter, i) =>
  Array.from({length: 8}, (_, j) => {
    const id = letter + (j + 1)
    return { id, sold: sold.has(id), price: i < 2 ? 18000 : i < 4 ? 14000 : 10000 }
  })
)
export const seats = rows.flat()
export const duration = 60000
export type Booking = { ids: string[], until: number | null, message: string }
export const empty: Booking = { ids: [], until: null, message: '' }
export type Action = { type: 'toggle', id: string } | { type: 'hold' | 'release' | 'tick' }

export function update(state: Booking, action: Action, now: number): Booking {
  if (state.until !== null) {
    if (now >= state.until) return { ...empty, message: 'La reserva venció. Vuelve a elegir tus asientos.' }
    if (action.type === 'release') return { ...empty, message: 'Liberaste tus asientos.' }
    return state
  }
  if (action.type === 'hold' && state.ids.length)
    return { ...state, until: now + duration, message: 'Reserva activa por un minuto.' }
  if (action.type !== 'toggle' || !seats.some(s => s.id === action.id && !s.sold)) return state
  const ids = state.ids.includes(action.id)
    ? state.ids.filter(id => id !== action.id)
    : [...state.ids, action.id]
  return { ...empty, ids }
}

export function selection(state: Booking) {
  const chosen = seats.filter(s => state.ids.includes(s.id))
  return { chosen, total: chosen.reduce((sum, s) => sum + s.price, 0) }
}
