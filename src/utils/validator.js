import { existsSync } from 'fs'
import { resolve } from 'path'

// Valid npm package name pattern
const VALID_NAME_REGEX = /^(?:@[a-z0-9-*~][a-z0-9-*._~]*\/)?[a-z0-9-~][a-z0-9-._~]*$/

export function validateProjectName(name) {
  if (!name) {
    throw new Error('Project name is required')
  }

  if (!VALID_NAME_REGEX.test(name)) {
    throw new Error(
      `Invalid project name: "${name}"\n` +
      'Project name must:\n' +
      '  - Start with a lowercase letter or digit\n' +
      '  - Contain only lowercase letters, digits, hyphens, and underscores\n' +
      '  - Be a valid npm package name\n\n' +
      'Examples: my-site, my_site, mysite, my-site-123'
    )
  }

  return true
}

export function checkDirectoryExists(projectName, baseDir = process.cwd()) {
  const targetDir = resolve(baseDir, projectName)

  if (existsSync(targetDir)) {
    throw new Error(
      `Directory "${projectName}" already exists.\n` +
      'Please choose a different name or remove the existing directory.'
    )
  }

  return targetDir
}

export function titleCase(str) {
  return str
    .split(/[-_\s]+/)
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ')
}
