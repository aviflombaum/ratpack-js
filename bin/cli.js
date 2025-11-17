#!/usr/bin/env bun

import { generate } from '../src/index.js'
import { logger } from '../src/utils/logger.js'
import { readFileSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const pkg = JSON.parse(
  readFileSync(join(__dirname, '../package.json'), 'utf-8')
)

const args = process.argv.slice(2)
const flags = {
  help: args.includes('--help') || args.includes('-h'),
  version: args.includes('--version') || args.includes('-v'),
  yes: args.includes('--yes') || args.includes('-y'),
}

const projectName = args.find(arg => !arg.startsWith('-'))

function showHelp() {
  console.log(`
${logger.brand('Ratpack')} v${pkg.version}

${logger.dim('Usage:')}
  ${logger.cmd('bun create ratpack')} ${logger.dim('<project-name>')}

${logger.dim('Options:')}
  ${logger.flag('-h, --help')}     Show this help
  ${logger.flag('-v, --version')}  Show version
  ${logger.flag('-y, --yes')}      Skip prompts, use defaults

${logger.dim('Examples:')}
  ${logger.cmd('bun create ratpack my-site')}
  ${logger.cmd('bunx create-ratpack my-site')}
  ${logger.cmd('npx create-ratpack my-site --yes')}
`)
}

function showVersion() {
  console.log(`${logger.brand('Ratpack')} v${pkg.version}`)
}

async function main() {
  try {
    if (flags.help) {
      showHelp()
      process.exit(0)
    }

    if (flags.version) {
      showVersion()
      process.exit(0)
    }

    if (!projectName) {
      logger.error('Project name is required')
      console.log('')
      showHelp()
      process.exit(1)
    }

    await generate(projectName, { skipPrompts: flags.yes })
  } catch (error) {
    logger.error(error.message)
    process.exit(1)
  }
}

main()
