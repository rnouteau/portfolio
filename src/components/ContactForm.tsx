import { useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import {
  validateContact,
  type ContactErrors,
  type ContactField as Field,
  type ContactValues,
} from '../lib/validateContact'

/** Sends the form to Netlify Forms (the form "contact" is declared in index.html). */
async function submitToNetlify(values: ContactValues, botField: string) {
  const body = new URLSearchParams({ 'form-name': 'contact', 'bot-field': botField, ...values })
  const response = await fetch('/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: body.toString(),
  })
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
}

type Status = 'idle' | 'sending' | 'success' | 'error'

const input =
  'w-full rounded-xl border bg-canvas px-4 py-3 text-ink placeholder:text-ink-muted transition-colors focus:border-accent focus:outline-none'

export function ContactForm() {
  const { t } = useTranslation()
  const [values, setValues] = useState<ContactValues>({ name: '', email: '', message: '' })
  const [botField, setBotField] = useState('')
  const [errors, setErrors] = useState<ContactErrors>({})
  const [status, setStatus] = useState<Status>('idle')

  const update = (field: Field) => (value: string) => {
    setValues((current) => ({ ...current, [field]: value }))
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }))
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const found = validateContact(values)
    setErrors(found)
    if (Object.keys(found).length > 0) {
      const first = (Object.keys(found) as Field[])[0]
      if (first) document.getElementById(`contact-${first}`)?.focus()
      return
    }
    // A bot filled the hidden field: pretend it worked, send nothing.
    if (botField) {
      setStatus('success')
      return
    }
    setStatus('sending')
    try {
      await submitToNetlify(values, botField)
      setStatus('success')
      setValues({ name: '', email: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  const field = (
    name: Field,
    label: string,
    type: 'text' | 'email' | 'textarea',
    autoComplete?: string,
  ) => {
    const error = errors[name]
    const common = {
      id: `contact-${name}`,
      name,
      value: values[name],
      autoComplete,
      'aria-invalid': error ? true : undefined,
      'aria-describedby': error ? `contact-${name}-error` : undefined,
      className: `${input} ${error ? 'border-red-400' : 'border-line-strong'}`,
    }
    return (
      <div className="flex flex-col gap-2">
        <label htmlFor={common.id} className="text-sm font-medium text-ink">
          {label}
        </label>
        {type === 'textarea' ? (
          <textarea {...common} rows={6} onChange={(e) => update(name)(e.target.value)} />
        ) : (
          <input {...common} type={type} onChange={(e) => update(name)(e.target.value)} />
        )}
        {error && (
          <p id={`contact-${name}-error`} className="text-sm text-red-300">
            {t(error)}
          </p>
        )}
      </div>
    )
  }

  if (status === 'success') {
    return (
      <p role="status" className="rounded-2xl border border-accent bg-surface p-8 text-lg text-ink">
        {t('contact.success')}
      </p>
    )
  }

  return (
    <form
      name="contact"
      method="POST"
      noValidate
      onSubmit={handleSubmit}
      className="flex flex-col gap-6 rounded-2xl border border-line bg-surface p-6 md:p-8"
    >
      {field('name', t('contact.name'), 'text', 'name')}
      {field('email', t('contact.email'), 'email', 'email')}
      {field('message', t('contact.message'), 'textarea')}

      {/* Honeypot: hidden from people, filled by naive bots. */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="contact-bot">{t('contact.honeypot')}</label>
        <input
          id="contact-bot"
          name="bot-field"
          tabIndex={-1}
          autoComplete="off"
          value={botField}
          onChange={(e) => setBotField(e.target.value)}
        />
      </div>

      {status === 'error' && (
        <p role="alert" className="text-sm text-red-300">
          {t('contact.error')}
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="inline-flex min-h-11 w-fit items-center rounded-full bg-accent px-7 py-3 font-semibold text-on-accent transition hover:-translate-y-0.5 hover:bg-accent-strong disabled:opacity-60"
      >
        {status === 'sending' ? t('contact.sending') : t('contact.send')}
      </button>
    </form>
  )
}
