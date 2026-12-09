// Charts of the opening depth study (publish-opening-depth-study D5): SVG drawn from the
// aggregates file, at build time. In the page they take the site's theme colours (CSS
// variables and light-dark()); as files (theme 'light' or 'dark') they carry fixed colours.
// Series colours validated with the dataviz skill's validator against the canvas of each
// theme (all pairs: light CVD 7.1 with marker shapes as second encoding, dark 8.8).

export type ChartTheme = 'page' | 'light' | 'dark'

type LeavingCell = { band: string, n: number, tooFew?: boolean, q1?: number, median?: number, q3?: number }
type ScoreCell = { band: string, n: number, tooFew?: boolean, score?: number, low?: number, high?: number }
export type RepertoireCell = { band: string, n: number, tooFew?: boolean, share?: number, score?: number, low?: number, high?: number, q1?: number, median?: number, q3?: number, stillInBook?: number }
export type RepertoireFigures = { side: 'white' | 'black', fen: string, ply: number, bands: RepertoireCell[] }
type OpeningsCell = { band: string, n: number, tooFew?: boolean, top: { name: string, n: number, share: number, whiteScore: number }[] }

export type StudyAggregates = {
  leaving: Record<'blitz' | 'rapid' | 'classical' | 'all', LeavingCell[]>
  leaverScore: Record<string, ScoreCell[]>
  openings: OpeningsCell[]
  repertoires?: Record<string, RepertoireFigures>
}

export type ChartLabels = {
  locale: string
  title: string
  description: string
  speeds: Record<'blitz' | 'rapid' | 'classical', string>
  bands: string[]
  ratingAxis: string
  moveAxis: string
  scoreAxis: string
  shareAxis: string
  opening: (name: string) => string
}

export const chartColors = {
  light: { series: ['#1f6fb2', '#c95a26', '#16875a'] as [string, string, string], ink: '#0f3040', muted: '#48606c', line: '#ead3c5', surface: '#fbf2eb' },
  dark: { series: ['#5b9fe0', '#e07b45', '#3fb488'] as [string, string, string], ink: '#f6e9df', muted: '#c3b2a8', line: '#24495b', surface: '#0b2230' },
}

function colors(theme: ChartTheme): { series: [string, string, string], ink: string, muted: string, line: string, surface: string } {
  if (theme !== 'page') return chartColors[theme]
  return {
    series: chartColors.light.series.map((light, i) => `light-dark(${light}, ${chartColors.dark.series[i]})`) as [string, string, string],
    ink: 'var(--c-ink)',
    muted: 'var(--c-muted)',
    line: 'var(--c-line)',
    surface: 'var(--c-canvas)',
  }
}

const SPEEDS = ['blitz', 'rapid', 'classical'] as const
const WIDTH = 400
const FONT = 14
const DODGE = 7

export const escapeText = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const round = (value: number) => Math.round(value * 10) / 10

function frame(height: number, labels: ChartLabels, theme: ChartTheme, body: string) {
  const id = `chart-${labels.title.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}`
  const font = theme === 'page' ? 'inherit' : 'Nunito, sans-serif'
  return `<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="${id}-title ${id}-desc" viewBox="0 0 ${WIDTH} ${height}" width="${WIDTH}" height="${height}" style="font-family:${font};font-size:${FONT}px">`
    + `<title id="${id}-title">${escapeText(labels.title)}</title><desc id="${id}-desc">${escapeText(labels.description)}</desc>${body}</svg>`
}

const text = (x: number, y: number, content: string, fill: string, anchor = 'start', extra = '') =>
  `<text x="${round(x)}" y="${round(y)}" text-anchor="${anchor}" style="fill:${fill}"${extra}>${escapeText(content)}</text>`
const hairline = (x1: number, y1: number, x2: number, y2: number, stroke: string, cls = 'grid') =>
  `<line class="${cls}" x1="${round(x1)}" y1="${round(y1)}" x2="${round(x2)}" y2="${round(y2)}" style="stroke:${stroke};stroke-width:1"/>`

function marker(shape: 0 | 1 | 2, x: number, y: number, fill: string, ring: string) {
  const style = `style="fill:${fill};stroke:${ring};stroke-width:2"`
  if (shape === 0) return `<circle cx="${round(x)}" cy="${round(y)}" r="5" ${style}/>`
  if (shape === 1) return `<rect x="${round(x - 4.5)}" y="${round(y - 4.5)}" width="9" height="9" rx="1.5" ${style}/>`
  return `<path d="M${round(x)} ${round(y - 6)}L${round(x + 6)} ${round(y)}L${round(x)} ${round(y + 6)}L${round(x - 6)} ${round(y)}Z" ${style}/>`
}

function ticks(min: number, max: number, count = 5) {
  const raw = (max - min) / count
  const step = [1, 2, 5, 10, 20].find(candidate => candidate >= raw) ?? 50
  const start = Math.floor(min / step) * step
  const end = Math.ceil(max / step) * step
  const values = []
  for (let value = start; value <= end; value += step) values.push(value)
  return values
}

function bandAxis(labels: ChartLabels, left: number, plotWidth: number, bottom: number, c: ReturnType<typeof colors>) {
  const x = (index: number) => left + (index + 0.5) * (plotWidth / labels.bands.length)
  const tickLabels = labels.bands.map((band, index) => text(x(index), bottom + 18, band, c.muted, 'middle')).join('')
  return { x, svg: hairline(left, bottom, left + plotWidth, bottom, c.line, 'axis') + tickLabels + text(left + plotWidth / 2, bottom + 40, labels.ratingAxis, c.muted, 'middle') }
}

function valueAxis(values: number[], y: (value: number) => number, left: number, right: number, c: ReturnType<typeof colors>, format = (value: number) => `${value}`) {
  return values.map(value => hairline(left, y(value), right, y(value), c.line) + text(left - 8, y(value) + 4, format(value), c.muted, 'end')).join('')
}

const percent = (locale: string) => (value: number) => new Intl.NumberFormat(locale, { style: 'percent', maximumFractionDigits: 0 }).format(value / 100)

/** The median move where games leave the book, by rating band, one line per speed. */
export function leavingChart(data: StudyAggregates, labels: ChartLabels, { theme = 'page' as ChartTheme } = {}) {
  const c = colors(theme)
  const left = 44, top = 56, plotWidth = WIDTH - left - 16, plotHeight = 220, bottom = top + plotHeight
  const medians = SPEEDS.flatMap(speed => data.leaving[speed].filter(cell => !cell.tooFew).map(cell => cell.median ?? 0))
  const values = ticks(0, Math.max(4, ...medians))
  const yMax = values.at(-1) ?? 1
  const y = (value: number) => bottom - (value / yMax) * plotHeight
  const axis = bandAxis(labels, left, plotWidth, bottom, c)
  let body = valueAxis(values.filter(value => value > 0), y, left, left + plotWidth, c) + axis.svg
  body += text(left - 36, top - 14, labels.moveAxis, c.muted)

  let legendX = left
  SPEEDS.forEach((speed, index) => {
    const s = index as 0 | 1 | 2
    body += marker(s, legendX + 6, 20, c.series[s], c.surface) + text(legendX + 16, 24, labels.speeds[speed], c.ink)
    legendX += 28 + labels.speeds[speed].length * 8.5
    let path = ''
    let previous = false
    const markers: string[] = []
    data.leaving[speed].forEach((cell, index) => {
      if (cell.tooFew || cell.median === undefined) {
        previous = false
        return
      }
      const x = axis.x(index) + (s - 1) * DODGE
      path += `${previous ? 'L' : 'M'}${round(x)} ${round(y(cell.median))}`
      markers.push(marker(s, x, y(cell.median), c.series[s], c.surface))
      previous = true
    })
    body += `<path class="line ${speed}" d="${path}" style="fill:none;stroke:${c.series[s]};stroke-width:2;stroke-linejoin:round;stroke-linecap:round"/>${markers.join('')}`
  })
  return frame(bottom + 52, labels, theme, body)
}

/** The score of the player who leaves the book first, same level, by band, with 95 % intervals. */
export function leaverScoreChart(data: StudyAggregates, labels: ChartLabels, { theme = 'page' as ChartTheme } = {}) {
  const c = colors(theme)
  const cells = data.leaverScore.all ?? []
  const left = 48, top = 40, plotWidth = WIDTH - left - 16, plotHeight = 220, bottom = top + plotHeight
  const reported = cells.filter(cell => !cell.tooFew)
  const values = ticks(Math.min(48, ...reported.map(cell => cell.low ?? 50)) - 1, Math.max(52, ...reported.map(cell => cell.high ?? 50)) + 1, 4)
  const yMin = values[0] ?? 0, yMax = values.at(-1) ?? 100
  const y = (value: number) => bottom - ((value - yMin) / (yMax - yMin)) * plotHeight
  const axis = bandAxis(labels, left, plotWidth, bottom, c)
  let body = valueAxis(values.filter(value => value !== 50), y, left, left + plotWidth, c, percent(labels.locale)) + axis.svg
  body += hairline(left, y(50), left + plotWidth, y(50), c.muted, 'reference') + text(left - 8, y(50) + 4, percent(labels.locale)(50), c.ink, 'end')
  body += text(left - 40, top - 16, labels.scoreAxis, c.muted)
  cells.forEach((cell, index) => {
    if (cell.tooFew || cell.score === undefined) return
    const x = axis.x(index)
    body += `<line class="interval" x1="${round(x)}" y1="${round(y(cell.high ?? cell.score))}" x2="${round(x)}" y2="${round(y(cell.low ?? cell.score))}" style="stroke:${c.series[0]};stroke-width:2;stroke-linecap:round"/>`
    body += `<circle cx="${round(x)}" cy="${round(y(cell.score))}" r="5" style="fill:${c.series[0]};stroke:${c.surface};stroke-width:2"/>`
  })
  return frame(bottom + 52, labels, theme, body)
}

/** The most played opening families: their share among the lowest and the highest bands with enough games. */
export function openingsChart(data: StudyAggregates, labels: ChartLabels, { theme = 'page' as ChartTheme, rows = 8 } = {}) {
  const c = colors(theme)
  const reported = data.openings.map((cell, index) => ({ cell, index })).filter(({ cell }) => !cell.tooFew && cell.top.length)
  const low = reported[0]
  const high = reported[reported.length - 1]
  if (!low || !high) return frame(40, labels, theme, '')
  const shareIn = (cell: OpeningsCell, name: string) => cell.top.find(family => family.name === name)?.share
  // Only families whose share is known in both bands: a family outside one band's list has no
  // published share there, and a lone dot would read as zero.
  const names = high.cell.top.map(family => family.name).filter(name => shareIn(low.cell, name) !== undefined).slice(0, rows)
  names.sort((a, b) => (shareIn(high.cell, b) ?? 0) - (shareIn(high.cell, a) ?? 0) || a.localeCompare(b))
  const left = 12, top = 52, plotWidth = WIDTH - left - 24, rowHeight = 44
  const maxShare = Math.max(...names.flatMap(name => [shareIn(low.cell, name) ?? 0, shareIn(high.cell, name) ?? 0]))
  const values = ticks(0, maxShare, 4)
  const xMax = values.at(-1) ?? 100
  const x = (share: number) => left + (share / xMax) * plotWidth
  const bottom = top + names.length * rowHeight
  let body = ''
  const series = [{ band: low, s: 0 }, { band: high, s: 1 }]
  let legendX = left
  for (const { band, s } of series as { band: typeof low, s: 0 | 1 }[]) {
    const name = labels.bands[band.index] ?? band.cell.band
    body += marker(s, legendX + 6, 20, c.series[s], c.surface) + text(legendX + 16, 24, name, c.ink)
    legendX += 36 + name.length * 8.5
  }
  body += values.map(value => hairline(x(value), top, x(value), bottom, c.line) + text(x(value), bottom + 18, percent(labels.locale)(value), c.muted, 'middle')).join('')
  body += text(left + plotWidth / 2, bottom + 40, labels.shareAxis, c.muted, 'middle')
  names.forEach((name, row) => {
    const rowTop = top + row * rowHeight
    const lowShare = shareIn(low.cell, name)
    const highShare = shareIn(high.cell, name)
    let dumbbell = text(left, rowTop + 16, labels.opening(name), c.ink)
    const lineY = rowTop + 32
    if (lowShare !== undefined && highShare !== undefined) {
      dumbbell += `<line x1="${round(x(lowShare))}" y1="${lineY}" x2="${round(x(highShare))}" y2="${lineY}" style="stroke:${c.muted};stroke-width:2;stroke-linecap:round"/>`
    }
    if (lowShare !== undefined) dumbbell += marker(0, x(lowShare), lineY, c.series[0], c.surface)
    if (highShare !== undefined) dumbbell += marker(1, x(highShare), lineY, c.series[1], c.surface)
    body += `<g class="dumbbell">${dumbbell}</g>`
  })
  return frame(bottom + 52, labels, theme, body)
}

/** One repertoire's share of each band's games (opening-study-data D5): a bar per band with enough games. */
export function repertoireChart(data: StudyAggregates, key: string, labels: ChartLabels, { theme = 'page' as ChartTheme } = {}) {
  const figures = data.repertoires?.[key]
  if (!figures) throw new Error(`The study has no figures for the repertoire "${key}"`)
  const c = colors(theme)
  const left = 44, top = 40, plotWidth = WIDTH - left - 16, plotHeight = 200, bottom = top + plotHeight
  const shares = figures.bands.map(cell => (cell.tooFew ? 0 : cell.share ?? 0))
  const values = ticks(0, Math.max(...shares, 1), 4)
  const yMax = values.at(-1) ?? 100
  const y = (share: number) => bottom - (share / yMax) * plotHeight
  const axis = bandAxis(labels, left, plotWidth, bottom, c)
  const slot = plotWidth / labels.bands.length
  const label = (share: number) => new Intl.NumberFormat(labels.locale, { style: 'percent', maximumFractionDigits: 1 }).format(share / 100)
  let body = text(left - 8, 20, labels.shareAxis, c.muted, 'start')
  body += valueAxis(values, y, left, left + plotWidth, c, percent(labels.locale))
  figures.bands.forEach((cell, index) => {
    const centre = axis.x(index)
    if (cell.tooFew || cell.share === undefined) {
      body += text(centre, bottom - 8, '—', c.muted, 'middle')
      return
    }
    const width = slot * 0.6
    body += `<rect class="bar" x="${round(centre - width / 2)}" y="${round(y(cell.share))}" width="${round(width)}" height="${round(bottom - y(cell.share))}" rx="3" style="fill:${c.series[0]}"/>`
    body += text(centre, y(cell.share) - 6, label(cell.share), c.ink, 'middle')
  })
  return frame(bottom + 52, labels, theme, body + axis.svg)
}
