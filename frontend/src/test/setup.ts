// Extends Vitest's `expect` with jest-dom matchers (toBeInTheDocument, etc.)
// and clears persisted state between tests so they stay isolated.
import '@testing-library/jest-dom'
import { afterEach } from 'vitest'

afterEach(() => {
  localStorage.clear()
})
