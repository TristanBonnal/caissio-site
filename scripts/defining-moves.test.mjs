import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Chess } from 'chess.js'
import starters from '../app/data/starters.json' with { type: 'json' }
import { definingMoves } from '../app/utils/defining-moves.ts'
import { definingMoves as importedDefiningMoves } from './starters.mjs'

test('the import reads the defining moves from the module the site shares', () => {
  assert.equal(importedDefiningMoves, definingMoves)
})

test('each repertoire\'s defining moves lead to the position of its hub diagram', () => {
  for (const repertoire of starters.repertoires) {
    const moves = definingMoves[repertoire.key]?.split(' ')
    assert.ok(moves, `no defining moves for ${repertoire.key}`)
    const chess = new Chess()
    for (const move of moves) chess.move(move)
    assert.equal(moves.length, repertoire.diagram.ply, repertoire.key)
    assert.equal(chess.fen(), repertoire.diagram.fen, repertoire.key)
  }
})
