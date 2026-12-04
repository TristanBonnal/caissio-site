// Settings from the environment file /etc/caissio-feedback.env (see deploy/feedback/).
import nodemailer from 'nodemailer'
import { openStore } from './store.mjs'

export function loadConfig(env) {
  const missing = ['FEEDBACK_SECRET', 'SMTP_USER', 'SMTP_PASSWORD'].filter(name => !env[name])
  if (missing.length) throw new Error(`missing settings: ${missing.join(', ')}`)
  if (env.FEEDBACK_SECRET.length < 32) throw new Error('FEEDBACK_SECRET needs at least 32 characters')

  const smtpPort = Number(env.SMTP_PORT ?? 465)
  const to = env.MAIL_TO ?? 'contact@caissio.app'
  return {
    host: env.FEEDBACK_HOST ?? '127.0.0.1',
    port: Number(env.FEEDBACK_PORT ?? 3200),
    database: env.FEEDBACK_DATABASE ?? '/var/lib/caissio-feedback/feedback.db',
    secret: env.FEEDBACK_SECRET,
    smtp: {
      host: env.SMTP_HOST ?? 'ssl0.ovh.net',
      port: smtpPort,
      // 465 is implicit TLS; any other port must upgrade with STARTTLS (nodemailer's default).
      secure: smtpPort === 465,
      auth: { user: env.SMTP_USER, pass: env.SMTP_PASSWORD },
    },
    addresses: { from: env.MAIL_FROM ?? 'Caïssio feedback <contact@caissio.app>', to },
    contact: to,
  }
}

export function openResources(config) {
  return {
    store: openStore(config.database),
    transport: nodemailer.createTransport(config.smtp),
    addresses: config.addresses,
  }
}
