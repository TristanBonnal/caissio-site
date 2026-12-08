// The service's own answers to a form sent without JavaScript, when it cannot thank the
// visitor: invalid fields, too many messages, or no storage. Plain HTML in their language.
const copy = {
  'fr': {
    lang: 'fr',
    title: 'Message non envoyé',
    invalid: 'Votre message n’est pas parti\u00A0:',
    rateLimited: 'Vous avez déjà envoyé 5 messages dans l’heure. Réessayez un peu plus tard.',
    unavailable: contact => `Votre message n’a pas pu partir\u00A0: le service ne répond pas. Écrivez-nous à ${contact}.`,
    back: 'Revenir au formulaire',
    errors: {
      kind: 'choisissez un sujet.',
      required: 'écrivez votre message.',
      tooShort: 'le message doit faire au moins 10 caractères.',
      tooLong: 'le message doit faire au plus 2\u202F000 caractères.',
      email: 'l’adresse e-mail n’est pas valide.',
      locale: 'la langue de la page est inconnue.',
    },
  },
  'en': {
    lang: 'en',
    title: 'Message not sent',
    invalid: 'Your message was not sent:',
    rateLimited: 'You have already sent 5 messages this hour. Please try again a little later.',
    unavailable: contact => `Your message could not be sent: the service is not answering. Write to us at ${contact}.`,
    back: 'Back to the form',
    errors: {
      kind: 'pick a subject.',
      required: 'write your message.',
      tooShort: 'the message needs at least 10 characters.',
      tooLong: 'the message can have at most 2,000 characters.',
      email: 'the e-mail address is not valid.',
      locale: 'the page language is unknown.',
    },
  },
  'es': {
    lang: 'es',
    title: 'Mensaje no enviado',
    invalid: 'Tu mensaje no se ha enviado:',
    rateLimited: 'Ya has enviado 5 mensajes en esta hora. Vuelve a intentarlo un poco más tarde.',
    unavailable: contact => `Tu mensaje no se ha podido enviar: el servicio no responde. Escríbenos a ${contact}.`,
    back: 'Volver al formulario',
    errors: {
      kind: 'elige un tema.',
      required: 'escribe tu mensaje.',
      tooShort: 'el mensaje necesita al menos 10 caracteres.',
      tooLong: 'el mensaje puede tener como máximo 2000 caracteres.',
      email: 'la dirección de correo no es válida.',
      locale: 'el idioma de la página es desconocido.',
    },
  },
  'pt-br': {
    lang: 'pt-BR',
    title: 'Mensagem não enviada',
    invalid: 'Sua mensagem não foi enviada:',
    rateLimited: 'Você já enviou 5 mensagens nesta hora. Tente de novo daqui a pouco.',
    unavailable: contact => `Sua mensagem não pôde ser enviada: o serviço não está respondendo. Escreva para ${contact}.`,
    back: 'Voltar ao formulário',
    errors: {
      kind: 'escolha um assunto.',
      required: 'escreva sua mensagem.',
      tooShort: 'a mensagem precisa de pelo menos 10 caracteres.',
      tooLong: 'a mensagem pode ter no máximo 2.000 caracteres.',
      email: 'o endereço de e-mail não é válido.',
      locale: 'o idioma da página é desconhecido.',
    },
  },
  'de': {
    lang: 'de',
    title: 'Nachricht nicht gesendet',
    invalid: 'Deine Nachricht wurde nicht gesendet:',
    rateLimited: 'Du hast in dieser Stunde schon 5 Nachrichten geschickt. Versuch es etwas später noch einmal.',
    unavailable: contact => `Deine Nachricht konnte nicht gesendet werden: Der Dienst antwortet nicht. Schreib uns an ${contact}.`,
    back: 'Zurück zum Formular',
    errors: {
      kind: 'wähle ein Thema.',
      required: 'schreib deine Nachricht.',
      tooShort: 'die Nachricht braucht mindestens 10 Zeichen.',
      tooLong: 'die Nachricht darf höchstens 2.000 Zeichen haben.',
      email: 'die E-Mail-Adresse ist ungültig.',
      locale: 'die Sprache der Seite ist unbekannt.',
    },
  },
}

const escape = value => value.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])

export const localePrefix = locale => (locale === 'fr' ? '' : `/${locale}`)

function errorLines(texts, errors) {
  return Object.entries(errors).map(([field, code]) => {
    if (field === 'message') return texts.errors[code]
    return texts.errors[field]
  })
}

// kind: 'invalid' (with the field errors), 'rateLimited' or 'unavailable'.
export function errorPage({ locale, kind, errors = {}, contact }) {
  const texts = copy[locale] ?? copy.fr
  const formPath = `${localePrefix(copy[locale] ? locale : 'fr')}/feedback/`
  let body
  if (kind === 'invalid') {
    body = `<p>${escape(texts.invalid)}</p>\n<ul>${errorLines(texts, errors).map(line => `<li>${escape(line)}</li>`).join('')}</ul>`
  }
  else if (kind === 'rateLimited') {
    body = `<p>${escape(texts.rateLimited)}</p>`
  }
  else {
    body = `<p>${escape(texts.unavailable(contact))}</p>`
  }
  return `<!DOCTYPE html>
<html lang="${texts.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>${escape(texts.title)} | Caïssio</title>
<style>body{font-family:system-ui,sans-serif;background:#FBF2EB;color:#0F3040;max-width:36rem;margin:3rem auto;padding:0 1.25rem;line-height:1.6}a{color:#0F3040}</style>
</head>
<body>
<h1>${escape(texts.title)}</h1>
${body}
<p><a href="${formPath}">${escape(texts.back)}</a></p>
</body>
</html>
`
}
