import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach, beforeEach, vi } from 'vitest'

afterEach(() => {
  cleanup()
  localStorage.clear()
})

// jsdom implements neither IntersectionObserver (used by whileInView) nor scrollTo.
class IntersectionObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return []
  }
}
// Stubbed before each test: some tests call vi.unstubAllGlobals() to reset fetch.
beforeEach(() => vi.stubGlobal('IntersectionObserver', IntersectionObserverStub))
window.scrollTo = vi.fn() as unknown as typeof window.scrollTo
