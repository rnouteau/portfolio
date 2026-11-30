import { describe, expect, it } from 'vitest'
import { validateContact } from './validateContact'

const valid = { name: 'Ada', email: 'ada@example.com', message: 'Bonjour, parlons de vision.' }

describe('validateContact', () => {
  it('accepts a complete message', () => {
    expect(validateContact(valid)).toEqual({})
  })

  it('requires every field', () => {
    expect(validateContact({ name: ' ', email: '', message: '' })).toEqual({
      name: 'contact.required',
      email: 'contact.required',
      message: 'contact.required',
    })
  })

  it('rejects a malformed e-mail and a too short message', () => {
    expect(validateContact({ ...valid, email: 'ada@', message: 'Salut' })).toEqual({
      email: 'contact.invalidEmail',
      message: 'contact.tooShort',
    })
  })
})
