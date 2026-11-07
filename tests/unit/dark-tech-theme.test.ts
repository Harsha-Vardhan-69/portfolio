import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const rootDir = path.dirname(path.dirname(path.dirname(fileURLToPath(import.meta.url))))

describe('dark-tech theme', () => {
  it('uses electric blue as the single primary accent', async () => {
    const config = await readFile(path.join(rootDir, 'tailwind.config.js'), 'utf8')

    expect(config).toContain("500: '#0ea5e9'")
    expect(config).not.toContain("500: '#6366f1'")
  })
})
