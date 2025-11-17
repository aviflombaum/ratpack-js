import { describe, it, expect } from 'bun:test'
import { mkdtempSync, rmSync, mkdirSync } from 'fs'
import { join } from 'path'
import { tmpdir } from 'os'
import {
  validateProjectName,
  checkDirectoryExists,
  titleCase
} from './validator.js'

const makeTmp = () => mkdtempSync(join(tmpdir(), 'ratpack-validator-'))

describe('validateProjectName', () => {
  it('accepts valid package-style names', () => {
    expect(validateProjectName('my-site')).toBe(true)
    expect(validateProjectName('@scope/pkg-name')).toBe(true)
  })

  it('rejects invalid names', () => {
    expect(() => validateProjectName('InvalidName')).toThrow('Invalid project name')
    expect(() => validateProjectName('')).toThrow('Project name is required')
  })
})

describe('checkDirectoryExists', () => {
  it('returns a resolved target path when directory is free', () => {
    const tmp = makeTmp()
    const target = checkDirectoryExists('project', tmp)
    expect(target).toBe(join(tmp, 'project'))
    rmSync(tmp, { recursive: true, force: true })
  })

  it('throws when target already exists', () => {
    const tmp = makeTmp()
    const existing = join(tmp, 'project')
    mkdirSync(existing, { recursive: true })
    expect(() => checkDirectoryExists('project', tmp)).toThrow('already exists')
    rmSync(tmp, { recursive: true, force: true })
  })
})

describe('titleCase', () => {
  it('converts dashed and underscored names to title case', () => {
    expect(titleCase('my-site')).toBe('My Site')
    expect(titleCase('my_site_name')).toBe('My Site Name')
  })
})
