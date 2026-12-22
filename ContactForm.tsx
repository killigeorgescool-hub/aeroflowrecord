import { useState, type FormEvent } from 'react'
import { contactForm } from './site'
import { Icon } from './Icon'

type Status = 'idle' | 'sending' | 'sent' | 'error'

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle')
  const [topic, setTopic] = useState('Démo')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const values = new FormData(form)
    if (!contactForm.email) {
      setStatus('error')
      return
    }
    const subject = String(values.get('topic') || 'Contact')
    const body = [
      'Nom : ' + values.get('name'),
      'E-mail : ' + values.get('email'),
      'Lien : ' + (values.get('listen-url') || ''),
      '',
      String(values.get('message') || ''),
    ].join('\n')
    window.location.href = 'mailto:' + contactForm.email +
      '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body)
    setStatus('sent')
  }

  if (!contactForm.email) {
    return <div className="contact-form"><p>Le formulaire de contact sera disponible prochainement.</p></div>
  }

  return (
    <form
      className="contact-form"
      name={contactForm.name}
      action={undefined}
      method="POST"
      onSubmit={handleSubmit}
    >
      <input type="hidden" name="form-name" value={contactForm.name} />
      <p hidden>
        <label>
          Laisser vide{' '}
          <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>
      <div className="form-pair">
        <label>
          Nom ou nom d’artiste
          <input name="name" autoComplete="name" maxLength={120} required />
        </label>
        <label>
          Adresse e-mail
          <input
            name="email"
            type="email"
            autoComplete="email"
            maxLength={254}
            required
          />
        </label>
      </div>
      <label>
        Sujet
        <select
          name="topic"
          value={topic}
          onChange={(event) => setTopic(event.target.value)}
        >
          <option>Démo</option>
          <option>Presse / médias</option>
          <option>Booking</option>
          <option>Collaboration</option>
          <option>Autre</option>
        </select>
      </label>
      <label>
        Lien d’écoute{' '}
        {topic !== 'Démo' && (
          <span className="form-optional">(facultatif)</span>
        )}
        <input
          name="listen-url"
          type="url"
          placeholder="https://"
          maxLength={500}
          required={topic === 'Démo'}
        />
      </label>
      <label>
        Message
        <textarea name="message" rows={4} maxLength={3000} required />
      </label>
      <p className="form-note">
        Vos coordonnées servent à répondre à votre message.
      </p>
      <button
        className="button button-light"
        disabled={status === 'sending'}
        type="submit"
      >
        {status === 'sending' ? 'Envoi en cours…' : 'Ouvrir dans mon application e-mail'}
        <Icon name="up-right" />
      </button>
      <div aria-live="polite" className="form-status">
        {status === 'sent' && <p>Votre message est prêt dans votre application e-mail. Envoyez-le depuis celle-ci.</p>}
        {status === 'error' && (
          <p>
            L’envoi a échoué. Vos champs ont été conservés. Vous pouvez
            réessayer.
          </p>
        )}
      </div>
    </form>
  )
}


