// La fecha del cambio de vídeo en el nombre de un anuncio.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { datedName, hasNewMedia } from '../nombres.mjs'

const now = Date.parse('2026-12-03T01:30:00Z')

test('la fecha va al final, con el día de la cuenta; si ya había una, se cambia', () => {
  assert.equal(datedName('AB5 - AD 23', 'Europe/Madrid', now), 'AB5 - AD 23 (03/12/26)')
  assert.equal(datedName('AB5 - AD 23', 'America/Argentina/Buenos_Aires', now), 'AB5 - AD 23 (02/12/26)')
  assert.equal(datedName('AB5 (0191) - AD 19 (21/11/26)', 'UTC', now), 'AB5 (0191) - AD 19 (03/12/26)')
  // Una copia, con la fecha en medio.
  assert.equal(datedName('AB5 (21/11/26) - Copia', 'UTC', now), 'AB5 - Copia (03/12/26)')
  assert.equal(datedName('x'.repeat(400), 'UTC', now).length, 400)
})

test('cuenta una pieza que antes no estaba; quitar una o moverla de formato, no', () => {
  const v = (formato, id) => ({ formato, medio: { tipo: 'video', id } })
  const i = (formato, hash) => ({ formato, medio: { tipo: 'imagen', hash } })
  assert.equal(hasNewMedia([v('4:5', '1')], [v('9:16', '1')]), false)
  assert.equal(hasNewMedia([v('4:5', '1'), v('9:16', '2')], [v('4:5', '1')]), false)
  assert.equal(hasNewMedia([v('4:5', '1')], [v('4:5', '2')]), true)
  assert.equal(hasNewMedia([i('1:1', 'a')], [i('1:1', 'a'), i('9:16', 'b')]), true)
})
