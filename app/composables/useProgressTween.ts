import { useFollowValue } from 'motion-v'

export function useProgressTween(onUpdate: (progress: number) => void, durationMilliseconds = 1000) {
  const progress = useFollowValue<number>(1, { type: 'tween', duration: durationMilliseconds, ease: 'easeOut' })
  useMotionValueEvent(progress, 'change', onUpdate)

  function play() {
    progress.jump(0)
    onUpdate(0)
    progress.set(1)
  }

  return { play }
}
