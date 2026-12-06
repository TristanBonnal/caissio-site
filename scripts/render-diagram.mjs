// Usage: npm run diagram -- "<fen>" public/blog/diagrams/<slug>-<n>.svg [--flip] [--arrow [G|R]e2e4]... [--square Gc8]...
import { mkdir, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { loadPieces, parseArgs, renderDiagram } from './diagram.mjs'

try {
  const { fen, out, flip, arrows, highlights } = parseArgs(process.argv.slice(2))
  const svg = renderDiagram({ fen, flip, arrows, highlights, pieces: await loadPieces() })
  await mkdir(dirname(out), { recursive: true })
  await writeFile(out, svg)
  const side = fen.split(' ')[1] === 'b' ? 'Black' : 'White'
  console.log(`Wrote ${out} (${Math.round(svg.length / 1024)} KB), ${side} to move${flip ? ', Black at the bottom' : ''}.`)
}
catch (error) {
  console.error(error.message)
  process.exit(1)
}
