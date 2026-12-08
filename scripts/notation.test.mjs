import { test } from 'node:test'
import assert from 'node:assert/strict'
import { formatLine, localizeSan } from '../app/utils/notation.ts'

test('writes pieces with the letters of the page language', () => {
  assert.equal(localizeSan('Bf5', 'fr'), 'Ff5')
  assert.equal(localizeSan('Bf5', 'es'), 'Af5')
  assert.equal(localizeSan('Bf5', 'pt-br'), 'Bf5')
  assert.equal(localizeSan('Bf5', 'en'), 'Bf5')
  assert.equal(localizeSan('Bf5', 'de'), 'Lf5')
  assert.equal(localizeSan('Nxd4', 'de'), 'Sxd4')
  assert.equal(localizeSan('Qd1', 'de'), 'Dd1')
  assert.equal(localizeSan('Nxd4', 'fr'), 'Cxd4')
  assert.equal(localizeSan('Qxd5', 'pt-br'), 'Dxd5')
  // The king takes the rook's letter in French: each letter is swapped once.
  assert.equal(localizeSan('Kxe2', 'fr'), 'Rxe2')
  assert.equal(localizeSan('Rxe2', 'fr'), 'Txe2')
  assert.equal(localizeSan('Nbd7', 'es'), 'Cbd7')
  assert.equal(localizeSan('e8=Q+', 'fr'), 'e8=D+')
  assert.equal(localizeSan('O-O-O', 'fr'), 'O-O-O')
  assert.equal(localizeSan('exd5', 'es'), 'exd5')
})

test('numbers the moves of a line from the start', () => {
  assert.equal(formatLine(['e4', 'c6', 'd4', 'd5', 'e5', 'Bf5'], { locale: 'fr' }), '1.e4 c6 2.d4 d5 3.e5 Ff5')
  assert.equal(formatLine(['e4', 'c6', 'd4'], { locale: 'en' }), '1.e4 c6 2.d4')
})

test('numbers a Black move after a break with an ellipsis', () => {
  assert.equal(formatLine(['Bf5', 'Nf3', 'e6'], { locale: 'fr', startPly: 5 }), '3...Ff5 4.Cf3 e6')
  assert.equal(formatLine(['h4', 'h5'], { locale: 'en', startPly: 6 }), '4.h4 h5')
  assert.equal(formatLine([], { locale: 'en', startPly: 3 }), '')
})
