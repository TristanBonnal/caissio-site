// E-mails each stored message to the publisher (design D4) and records when it went out.
// The visitor never gets an automatic e-mail; their address is only the Reply-To.

export function composeMail(row, { from, to }) {
  const lines = [
    `Subject: ${row.kind}`,
    `Language: ${row.locale}`,
    `Page: ${row.page ?? 'unknown'}`,
    `Reply to: ${row.email ?? 'none given'}`,
    `Received: ${new Date(row.receivedAt).toISOString()}`,
  ]
  return {
    from,
    to,
    ...(row.email ? { replyTo: row.email } : {}),
    subject: `[Caïssio feedback] ${row.kind} (${row.locale})`,
    text: `${lines.join('\n')}\n\n${row.message}\n`,
  }
}

export function createDelivery({ store, transport, addresses, now = Date.now, log = console.log }) {
  async function send(row) {
    await transport.sendMail(composeMail(row, addresses))
    store.markMailed(row.id, now())
  }

  return {
    // Mails one message just stored; throws if the SMTP server refuses it.
    async deliver(id) {
      const row = store.get(id)
      if (row && row.mailedAt === null) await send(row)
    },
    // Mails every message received before `before` and still unmailed; counts the outcome.
    async deliverPending(before) {
      const report = { mailed: 0, failed: 0 }
      for (const row of store.unmailed(before)) {
        try {
          await send(row)
          report.mailed++
        }
        catch (error) {
          report.failed++
          log(`feedback: message ${row.id} still not mailed: ${error.message}`)
        }
      }
      return report
    },
  }
}
