<script setup lang="ts">
import type { AnimationPlaybackControls, AnimationSequence } from 'motion-v'
import { useIntersectionObserver } from '@vueuse/core'

defineProps<{ icon: 'starters' | 'private' | 'gamesSchedule' }>()

const { t } = useI18n()

type Square = readonly [file: number, row: number]
type PieceKind = 'pawn' | 'knight' | 'bishop'

const boardSquares = Array.from({ length: 64 }, (_, index) => ({
  x: index % 8,
  y: Math.floor(index / 8),
  isDark: (index % 8 + Math.floor(index / 8)) % 2 === 1,
}))

const startingPieces: Array<{ id: string, kind: PieceKind, isWhite: boolean, square: Square }> = [
  { id: 'white-pawn', kind: 'pawn', isWhite: true, square: [4, 6] },
  { id: 'black-pawn', kind: 'pawn', isWhite: false, square: [4, 1] },
  { id: 'white-knight', kind: 'knight', isWhite: true, square: [6, 7] },
  { id: 'black-knight', kind: 'knight', isWhite: false, square: [1, 0] },
  { id: 'white-bishop', kind: 'bishop', isWhite: true, square: [5, 7] },
]

const ruyLopezMoves: Array<{ pieceId: string, to: Square }> = [
  { pieceId: 'white-pawn', to: [4, 4] },
  { pieceId: 'black-pawn', to: [4, 3] },
  { pieceId: 'white-knight', to: [5, 5] },
  { pieceId: 'black-knight', to: [2, 2] },
  { pieceId: 'white-bishop', to: [1, 3] },
]

const finalSquares = new Map(startingPieces.map(piece => [piece.id, piece.square]))
const playedMoves = ruyLopezMoves.map((move) => {
  const from = finalSquares.get(move.pieceId)!
  finalSquares.set(move.pieceId, move.to)
  return { ...move, from }
})
const lastMove = playedMoves.at(-1)!
const boardPieces = startingPieces.map(piece => ({ ...piece, square: finalSquares.get(piece.id)! }))

const piecePaths: Record<PieceKind, string> = {
  pawn: 'M.5 .2a.13 .13 0 1 1 0 .26a.13 .13 0 1 1 0-.26ZM.4 .5h.2c.02.1.06.18.12.24v.08H.28v-.08C.34 .68 .38 .6 .4 .5Z',
  knight: 'M.28 .82v-.1c0-.14.1-.2.16-.28c-.06 0-.12.02-.18.06l-.06-.08c.06-.14.18-.26.32-.3l.04-.06.04.07c.12.06.18.2.18.36v.33Z',
  bishop: 'M.5 .14a.05 .05 0 1 1 0 .1a.05 .05 0 1 1 0-.1ZM.5 .25c.12.08.17.2.14.32c-.02.06-.06.1-.1.12h.12v.13H.34V.69h.12c-.04-.02-.08-.06-.1-.12C.33 .45 .38 .33 .5 .25Z',
}

function translate(square: Square) {
  return { transform: `translate(${square[0]}px, ${square[1]}px)` }
}

const [boardScope, animateBoard] = useAnimate()
const prefersReducedMotion = useReducedMotion()
let boardLoop: AnimationPlaybackControls | null = null

function squareKeyframe(square: Square) {
  return { x: square[0], y: square[1] }
}

function buildLoopSequence(): AnimationSequence {
  const fadeOut: AnimationSequence = [['[data-piece], [data-highlight]', { opacity: 0 }, { duration: 0.3 }]]
  const reset: AnimationSequence = startingPieces.map(piece => [`[data-piece="${piece.id}"]`, squareKeyframe(piece.square), { duration: 0, at: '<' }])
  const fadeIn: AnimationSequence = [['[data-piece]', { opacity: 1 }, { duration: 0.3 }]]
  const moves: AnimationSequence = playedMoves.flatMap(move => [
    ['[data-highlight="from"]', { ...squareKeyframe(move.from), opacity: 0.6 }, { duration: 0, at: '+0.5' }],
    ['[data-highlight="to"]', { ...squareKeyframe(move.to), opacity: 1 }, { duration: 0, at: '<' }],
    [`[data-piece="${move.pieceId}"]`, squareKeyframe(move.to), { type: 'spring', visualDuration: 0.5, bounce: 0.2, at: '<' }],
  ])
  return [...fadeOut, ...reset, ...fadeIn, ...moves, ['[data-piece]', { opacity: 1 }, { duration: 1.5 }]]
}

useIntersectionObserver(() => boardScope.value as SVGElement | null, ([entry]) => {
  if (prefersReducedMotion.value || !entry) return
  if (!entry.isIntersecting) {
    boardLoop?.pause()
    return
  }
  boardLoop ??= animateBoard(buildLoopSequence(), { repeat: Infinity })
  boardLoop.play()
}, { threshold: 0.5 })

onBeforeUnmount(() => boardLoop?.stop())

const openingChips = ['1.e4 e5 2.♘f3', '1.d4 d5 2.c4', '1.e4 c6', '1.e4 c5', '1.c4', '1.d4 ♘f6']

// A blitz game of a Caro-Kann player (Black): the repertoire moves found count as reviews,
// the deviation (4...♞d7 instead of the repertoire's 4...e6) goes back into training.
const gameMoves: Array<{ number: number, white: string, black: string, isFound: boolean }> = [
  { number: 1, white: 'e4', black: 'c6', isFound: true },
  { number: 2, white: 'd4', black: 'd5', isFound: true },
  { number: 3, white: 'e5', black: '♝f5', isFound: true },
  { number: 4, white: '♘f3', black: '♞d7', isFound: false },
]
</script>

<template>
  <div v-if="icon === 'starters'" class="card relative mx-auto max-w-[420px] overflow-hidden p-6" aria-hidden="true">
    <div class="parallax grid grid-cols-[1fr_auto] items-center gap-6">
      <svg ref="boardScope" viewBox="0 0 8 8" class="w-full rounded-2xl" style="box-shadow: var(--shadow-raised)">
        <rect
          v-for="square in boardSquares"
          :key="`${square.x}-${square.y}`"
          :x="square.x"
          :y="square.y"
          width="1"
          height="1"
          :fill="square.isDark ? '#A56F63' : '#F3DDD0'"
        />
        <rect data-highlight="from" width="1" height="1" fill="#D99B7F" opacity="0.6" :style="translate(lastMove.from)" />
        <rect data-highlight="to" width="1" height="1" fill="#D99B7F" :style="translate(lastMove.to)" />
        <path
          v-for="piece in boardPieces"
          :key="piece.id"
          :data-piece="piece.id"
          :d="piecePaths[piece.kind]"
          :fill="piece.isWhite ? '#FBF2EB' : '#0F3040'"
          stroke="#0F3040"
          stroke-width="0.045"
          stroke-linejoin="round"
          :style="translate(piece.square)"
        />
      </svg>
      <div class="flex flex-col gap-2 font-display text-sm font-bold">
        <span class="pill justify-center bg-canvas px-3 py-1">6 ♔</span>
        <span class="pill justify-center bg-primary px-3 py-1 text-on-primary">6 ♚</span>
      </div>
    </div>
    <ul class="mt-6 flex flex-wrap gap-2">
      <li v-for="chip in openingChips" :key="chip" class="pill bg-canvas px-3 py-1 text-[13px]" style="border: 1px solid var(--c-line)">{{ chip }}</li>
    </ul>
  </div>

  <div v-else-if="icon === 'gamesSchedule'" class="card relative mx-auto max-w-[420px] overflow-hidden p-4 sm:p-6" aria-hidden="true">
    <div class="parallax">
      <p class="flex items-center justify-between font-display text-sm font-semibold text-muted">
        <span>Blitz · 3+2</span>
        <span class="pill bg-canvas px-3 py-1 text-[13px]" style="border: 1px solid var(--c-line)">{{ t('features.illustration.synced') }}</span>
      </p>
      <ol class="mt-5 space-y-2 font-display text-[15px]">
        <li
          v-for="move in gameMoves"
          :key="move.number"
          class="grid grid-cols-[1.25rem_2.5rem_2.5rem_minmax(0,1fr)] items-center gap-x-3 rounded-2xl px-3 py-2 sm:grid-cols-[2rem_3.5rem_3.5rem_minmax(0,1fr)] sm:gap-x-2"
          :class="move.isFound ? 'bg-canvas' : 'bg-tint'"
        >
          <span class="text-muted">{{ move.number }}.</span>
          <span>{{ move.white }}</span>
          <span class="font-bold">{{ move.black }}</span>
          <span class="flex items-center justify-end gap-1.5 text-[13px] font-semibold" :class="move.isFound ? 'text-muted' : 'text-ink'">
            <svg v-if="move.isFound" viewBox="0 0 24 24" class="h-5 w-5 text-highlight" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 4.5 4.5L19 7" /></svg>
            <svg v-else viewBox="0 0 24 24" class="h-5 w-5 text-highlight" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 1 0 2.6-5.9M4 4v4.5h4.5" /></svg>
            {{ move.isFound ? t('features.illustration.reviewed') : t('features.illustration.backToTraining') }}
          </span>
        </li>
      </ol>
    </div>
  </div>

  <div v-else class="mx-auto grid max-w-[420px] grid-cols-2 gap-4" aria-hidden="true">
    <div class="parallax">
      <TiltCard class="card flex aspect-square flex-col justify-between p-5">
        <svg viewBox="0 0 24 24" class="h-10 w-10 text-highlight" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M2 8.8a15 15 0 0 1 4.2-2.6M22 8.8A15 15 0 0 0 10.2 5M5.2 12.5a10 10 0 0 1 3.5-2M18.8 12.5a10 10 0 0 0-2.3-1.6M8.6 16.1a5 5 0 0 1 6.8 0M12 20h.01M3 3l18 18" /></svg>
        <span class="font-display text-lg font-bold">{{ t('features.illustration.offline') }}</span>
      </TiltCard>
    </div>
    <div class="parallax mt-10">
      <TiltCard class="card flex aspect-square flex-col justify-between p-5">
        <svg viewBox="0 0 24 24" class="h-10 w-10 text-highlight" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="10.5" width="16" height="10.5" rx="3" /><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3M12 15v2.5" /></svg>
        <span class="font-display text-lg font-bold">{{ t('features.illustration.noTracker') }}</span>
      </TiltCard>
    </div>
    <div class="parallax -mt-6">
      <TiltCard class="card flex aspect-square flex-col justify-between p-5">
        <svg viewBox="0 0 24 24" class="h-10 w-10 text-highlight" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2.5" width="12" height="19" rx="3" /><path d="M10.5 18.5h3" /></svg>
        <span class="font-display text-lg font-bold">{{ t('features.illustration.onDevice') }}</span>
      </TiltCard>
    </div>
    <div class="parallax mt-4">
      <TiltCard class="card flex aspect-square flex-col justify-between bg-primary p-5 text-on-primary">
        <svg viewBox="0 0 24 24" class="h-10 w-10" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 4.5 6v5.5c0 4.6 3.1 8.2 7.5 9.5 4.4-1.3 7.5-4.9 7.5-9.5V6L12 3Z" /><path d="m8.8 12 2.2 2.2 4.2-4.4" /></svg>
        <span class="font-display text-lg font-bold">{{ t('features.illustration.noAds') }}</span>
      </TiltCard>
    </div>
  </div>
</template>
