// La fecha en el nombre de un anuncio: el día que se le cambió el vídeo o la imagen, para saber desde cuándo mirar
// sus métricas (Meta las sigue sumando a las de antes).

const DATE = /\s*\(\d{2}\/\d{2}\/\d{2}\)/g
const MAX_NAME = 400

/** «AB5 - AD 23» → «AB5 - AD 23 (02/12/26)», con el día de la cuenta (`zone`); si ya llevaba una fecha, la cambia. */
export function datedName(name, zone = null, now = Date.now()) {
  const date = new Intl.DateTimeFormat('es-ES', { day: '2-digit', month: '2-digit', year: '2-digit', ...(zone ? { timeZone: zone } : {}) }).format(now)
  const base = String(name ?? '').replace(DATE, '').trim()
  const suffix = `(${date})`
  return base ? `${base.slice(0, MAX_NAME - suffix.length - 1)} ${suffix}` : suffix
}

const keyOf = (medio) => (medio?.tipo === 'video' ? `video:${medio.id}` : `imagen:${medio?.hash}`)

/** Si entre las piezas de ahora hay alguna que antes no estaba (quitar una o cambiarla de formato no cuenta). */
export function hasNewMedia(before, after) {
  const known = new Set(before.map((v) => keyOf(v.medio)))
  return after.some((v) => !known.has(keyOf(v.medio)))
}
