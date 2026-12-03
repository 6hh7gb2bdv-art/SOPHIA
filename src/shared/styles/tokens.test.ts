import { describe, expect, it } from 'vitest'
import { readFile } from 'node:fs/promises'

describe('SOPHIA design tokens', () => {
  it('retains the approved core palette', async () => {
    const css = await readFile('src/shared/styles/tokens.css', 'utf8')
    expect(css).toContain('--color-background: #050914')
    expect(css).toContain('--color-accent: #00d5f5')
    expect(css).toContain('--color-accent-secondary: #ffd34d')
  })
})
