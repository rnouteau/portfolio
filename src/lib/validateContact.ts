export interface ContactValues {
  name: string
  email: string
  message: string
}

export type ContactField = keyof ContactValues
export type ContactErrorKey = 'contact.required' | 'contact.invalidEmail' | 'contact.tooShort'
export type ContactErrors = Partial<Record<ContactField, ContactErrorKey>>

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** Client-side validation. Returns one translation key per invalid field. */
export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {}
  if (!values.name.trim()) errors.name = 'contact.required'
  if (!values.email.trim()) errors.email = 'contact.required'
  else if (!EMAIL.test(values.email.trim())) errors.email = 'contact.invalidEmail'
  if (!values.message.trim()) errors.message = 'contact.required'
  else if (values.message.trim().length < 10) errors.message = 'contact.tooShort'
  return errors
}
