// Entry point of caissio-feedback.service: listens on 127.0.0.1:3200 behind Apache.
import { createServer } from 'node:http'
import { createHandler } from './app.mjs'
import { loadConfig, openResources } from './config.mjs'
import { createDelivery } from './delivery.mjs'
import { createRateLimiter } from './rate-limit.mjs'

const config = loadConfig(process.env)
const { store, transport, addresses } = openResources(config)
const delivery = createDelivery({ store, transport, addresses })
const limiter = createRateLimiter({ limit: 5, windowMs: 3_600_000 })

const server = createServer({ requestTimeout: 30_000, headersTimeout: 10_000 }, createHandler({
  store,
  deliver: delivery.deliver,
  secret: config.secret,
  limiter,
  contact: config.contact,
}))

// Forget addresses whose last message is over an hour old.
const sweeper = setInterval(() => limiter.sweep(Date.now()), 10 * 60_000)
sweeper.unref()

server.listen(config.port, config.host, () => {
  console.log(`feedback: listening on ${config.host}:${config.port}`)
})

function stop() {
  server.close(() => {
    store.close()
    transport.close()
  })
}
process.on('SIGTERM', stop)
process.on('SIGINT', stop)
