// Per-address sliding window (design D2), in memory only: addresses are never stored.
export function createRateLimiter({ limit, windowMs }) {
  const sent = new Map()

  const recent = (address, now) => (sent.get(address) ?? []).filter(time => now - time < windowMs)

  return {
    // Records a message from the address and says whether it is allowed.
    take(address, now) {
      const times = recent(address, now)
      if (times.length >= limit) {
        sent.set(address, times)
        return false
      }
      times.push(now)
      sent.set(address, times)
      return true
    },
    sweep(now) {
      for (const address of sent.keys()) {
        const times = recent(address, now)
        if (times.length) sent.set(address, times)
        else sent.delete(address)
      }
    },
    size: () => sent.size,
  }
}
