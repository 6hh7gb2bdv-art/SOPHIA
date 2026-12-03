import { describe, expect, it } from 'vitest'
import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

describe('SOPHIA design tokens', () => {
  it('retains the approved core palette', async () => {
    const cssPath = fileURLToPath(new URL('./tokens.css', import.meta.url))
    const css = await readFile(cssPath, 'utf8')
    expect(css).toContain('--color-background: #050914')
    expect(css).toContain('--color-accent: #00d5f5')
    expect(css).toContain('--color-accent-secondary: #ffd34d')
  })
})
