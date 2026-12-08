import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { buildStarters, readAppSources } from './starters.mjs'
import { hubEntries, localizeRepertoire, openingCampaign } from '../app/utils/openings.ts'

const starters = buildStarters(await readAppSources(fileURLToPath(new URL('./fixtures/app/', import.meta.url))), {
  definingMoves: { caro_kann: 'e4 c6' },
})

test('lists the hub entries in the app order, in the page language', () => {
  assert.deepEqual(hubEntries(starters, 'fr'), [{
    key: 'caro_kann',
    side: 'black',
    name: 'Caro-Kann',
    idea: '...c6 soutient d5.',
    chapterCount: 2,
    thumbnail: '/openings/thumbnails/caro-kann.png',
    diagramLine: '1.e4 c6',
  }])
})

test('writes the defining moves of each hub diagram in the page notation', () => {
  const real = JSON.parse(readFileSync(new URL('../app/data/starters.json', import.meta.url), 'utf8'))
  const line = (key, locale) => hubEntries(real, locale).find(entry => entry.key === key).diagramLine
  assert.equal(line('caro_kann', 'fr'), '1.e4 c6')
  assert.equal(line('italian', 'fr'), '1.e4 e5 2.Cf3 Cc6 3.Fc4')
  assert.equal(line('italian', 'de'), '1.e4 e5 2.Sf3 Sc6 3.Lc4')
  assert.equal(line('italian', 'en'), '1.e4 e5 2.Nf3 Nc6 3.Bc4')
})

test('writes each chapter main line in the page notation', () => {
  const caro = localizeRepertoire(starters, 'caro_kann', 'fr')
  assert.equal(caro.name, 'Caro-Kann')
  assert.equal(caro.side, 'black')
  const [advance] = caro.chapters
  assert.equal(advance.name, "Variante d'avance")
  assert.equal(advance.mainLine, '1.e4 c6 2.d4 d5 3.e5 Ff5 4.Cf3 e6 5.Fe2 c5')
})

test('gives the app notes with the move they belong to, once each', () => {
  const [advance] = localizeRepertoire(starters, 'caro_kann', 'fr').chapters
  assert.deepEqual(advance.notes, [
    { move: '1...c6', text: 'c6 prépare d5.' },
    { move: '3...Ff5', text: "Le fou sort avant ...e6, qui l'enfermerait." },
    { move: '4...h5', text: 'h5 bloque h4.' },
  ])
})

test('writes side lines from their own move number', () => {
  const [advance] = localizeRepertoire(starters, 'caro_kann', 'es').chapters
  assert.deepEqual(advance.sideLines, ['4.h4 h5 5.Ad3 Axd3', '5.c4 e6'])
})

test('describes the chapter diagram: its file, the move it follows and the side to move', () => {
  const [advance, exchange] = localizeRepertoire(starters, 'caro_kann', 'en').chapters
  assert.deepEqual(advance.diagram, { src: '/openings/diagrams/caro-kann-advance.svg', move: '3...Bf5', toMove: 'white' })
  assert.deepEqual(exchange.diagram, { src: '/openings/diagrams/caro-kann-exchange.svg', move: '4...Nc6', toMove: 'white' })
})

test('fails on a repertoire the app does not ship', () => {
  assert.throws(() => localizeRepertoire(starters, 'dutch', 'fr'), /dutch/)
})

test('names the campaign of a repertoire in kebab case', () => {
  assert.equal(openingCampaign('caro_kann'), 'opening-caro-kann')
  assert.equal(openingCampaign('queens_gambit_declined'), 'opening-queens-gambit-declined')
  assert.equal(openingCampaign('slav'), 'opening-slav')
})
