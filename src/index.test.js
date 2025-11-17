import { describe, it, expect, afterEach } from 'bun:test'
import { mkdtempSync, rmSync, existsSync, readFileSync } from 'fs'
import { join } from 'path'
import { tmpdir } from 'os'
import { generate } from './index.js'

let tempRoot

const cleanup = () => {
  if (tempRoot) {
    rmSync(tempRoot, { recursive: true, force: true })
    tempRoot = undefined
  }
}

afterEach(cleanup)

describe('generate', () => {
  it('creates a project without installing or initializing git when skipped', async () => {
    tempRoot = mkdtempSync(join(tmpdir(), 'ratpack-generate-'))
    const projectName = 'demo-site'
    const target = join(tempRoot, projectName)

    await generate(projectName, {
      skipPrompts: true,
      skipInstall: true,
      skipGit: true,
      targetRoot: tempRoot
    })

    expect(existsSync(join(target, 'src'))).toBe(true)
    expect(existsSync(join(target, 'package.json'))).toBe(true)

    const pkg = JSON.parse(readFileSync(join(target, 'package.json'), 'utf-8'))
    expect(pkg.name).toBe(projectName)

    const readme = readFileSync(join(target, 'README.md'), 'utf-8')
    expect(readme.length).toBeGreaterThan(0)
  })
})
