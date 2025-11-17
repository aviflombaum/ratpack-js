import { describe, it, expect, afterEach } from 'bun:test'
import { mkdtempSync, rmSync, writeFileSync, existsSync, readFileSync, mkdirSync } from 'fs'
import { join } from 'path'
import { tmpdir } from 'os'
import { copyAndRenderTemplates, renderTemplate } from './files.js'

let tempDir
const cleanup = () => {
  if (tempDir) {
    rmSync(tempDir, { recursive: true, force: true })
    tempDir = undefined
  }
}

afterEach(cleanup)

describe('renderTemplate', () => {
  it('renders ejs placeholders with provided data', () => {
    tempDir = mkdtempSync(join(tmpdir(), 'ratpack-files-'))
    const filePath = join(tempDir, 'template.ejs')
    writeFileSync(filePath, 'Hello <%= name %>!', 'utf-8')

    const output = renderTemplate(filePath, { name: 'Ratpack' })
    expect(output).toBe('Hello Ratpack!')
  })
})

describe('copyAndRenderTemplates', () => {
  it('copies non-template files and renders .ejs files', () => {
    tempDir = mkdtempSync(join(tmpdir(), 'ratpack-files-'))
    const source = join(tempDir, 'source')
    const target = join(tempDir, 'target')
    const nested = join(source, 'nested')

    mkdirSync(nested, { recursive: true })
    writeFileSync(join(source, 'plain.txt'), 'static content', 'utf-8')
    writeFileSync(join(nested, 'template.txt.ejs'), 'Name: <%= name %>', 'utf-8')

    copyAndRenderTemplates(source, target, { name: 'Ratpack' })

    expect(readFileSync(join(target, 'plain.txt'), 'utf-8')).toBe('static content')
    expect(readFileSync(join(target, 'nested', 'template.txt'), 'utf-8')).toBe('Name: Ratpack')
    expect(existsSync(join(target, 'nested', 'template.txt.ejs'))).toBe(false)
  })
})
