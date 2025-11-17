import { mkdirSync, rmSync, readFileSync } from 'fs'
import { resolve, join, dirname } from 'path'
import { fileURLToPath } from 'url'
import { runPrompts } from './prompts.js'
import { validateProjectName, checkDirectoryExists } from './utils/validator.js'
import { copyAndRenderTemplates, TEMPLATE_DIR } from './utils/files.js'
import { logger } from './utils/logger.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const pkg = JSON.parse(
  readFileSync(join(__dirname, '../package.json'), 'utf-8')
)

export async function generate(projectName, options = {}) {
  const {
    skipPrompts = false,
    skipInstall = false,
    skipGit = false,
    targetRoot = process.cwd()
  } = options

  logger.header()

  // 1. Validate project name
  validateProjectName(projectName)

  // 2. Check directory doesn't exist
  const targetDir = checkDirectoryExists(projectName, targetRoot)

  // 3. Gather configuration
  const config = await runPrompts(projectName, { skipPrompts })

  // 4. Create target directory
  logger.step('Creating project directory...')
  mkdirSync(targetDir, { recursive: true })

  try {
    // 5. Copy and render template files
    logger.step('Generating files...')
    copyAndRenderTemplates(TEMPLATE_DIR, targetDir, config)

    // 6. Install dependencies
    if (!skipInstall) {
      logger.step('Installing dependencies...')
      await installDependencies(targetDir)
    }

    // 7. Initialize git if requested
    if (config.initGit && !skipGit) {
      logger.step('Initializing git repository...')
      await initGit(targetDir, pkg.version)
    }

    // 8. Success!
    logger.showSuccess(projectName)
  } catch (error) {
    // Rollback on error
    logger.error('Generation failed, cleaning up...')
    rmSync(targetDir, { recursive: true, force: true })
    throw error
  }
}

async function installDependencies(targetDir) {
  const proc = Bun.spawn(['bun', 'install'], {
    cwd: targetDir,
    stdout: 'inherit',
    stderr: 'inherit'
  })

  const exitCode = await proc.exited

  if (exitCode !== 0) {
    throw new Error('Failed to install dependencies')
  }
}

async function initGit(targetDir, version) {
  // Init repo
  await runCommand(['git', 'init'], targetDir)

  // Add all files
  await runCommand(['git', 'add', '.'], targetDir)

  // Commit
  const message = `Initial commit from Ratpack v${version}`
  await runCommand(['git', 'commit', '-m', message], targetDir)
}

async function runCommand(args, cwd) {
  const proc = Bun.spawn(args, {
    cwd,
    stdout: 'pipe',
    stderr: 'pipe'
  })

  const exitCode = await proc.exited

  if (exitCode !== 0) {
    const stderr = await new Response(proc.stderr).text()
    throw new Error(`Command failed: ${args.join(' ')}\n${stderr}`)
  }
}
