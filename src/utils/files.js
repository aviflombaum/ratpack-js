import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync, cpSync } from 'fs'
import { join, dirname, relative } from 'path'
import ejs from 'ejs'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

export const TEMPLATE_DIR = join(__dirname, '../../templates/base')

export function copyDirectory(src, dest) {
  cpSync(src, dest, { recursive: true })
}

export function renderTemplate(filePath, data) {
  const content = readFileSync(filePath, 'utf-8')
  return ejs.render(content, data)
}

export function writeFile(filePath, content) {
  const dir = dirname(filePath)
  mkdirSync(dir, { recursive: true })
  writeFileSync(filePath, content, 'utf-8')
}

export function copyAndRenderTemplates(sourceDir, targetDir, data) {
  const files = getAllFiles(sourceDir)

  for (const file of files) {
    const relativePath = relative(sourceDir, file)
    const isTemplate = file.endsWith('.ejs')

    // Remove .ejs extension for output file
    const outputPath = isTemplate
      ? join(targetDir, relativePath.replace(/\.ejs$/, ''))
      : join(targetDir, relativePath)

    if (isTemplate) {
      const rendered = renderTemplate(file, data)
      writeFile(outputPath, rendered)
    } else {
      const dir = dirname(outputPath)
      mkdirSync(dir, { recursive: true })
      const content = readFileSync(file)
      writeFileSync(outputPath, content)
    }
  }
}

function getAllFiles(dirPath, arrayOfFiles = []) {
  const files = readdirSync(dirPath)

  files.forEach(file => {
    const filePath = join(dirPath, file)
    if (statSync(filePath).isDirectory()) {
      arrayOfFiles = getAllFiles(filePath, arrayOfFiles)
    } else {
      arrayOfFiles.push(filePath)
    }
  })

  return arrayOfFiles
}

export async function getGitUser() {
  try {
    const proc = Bun.spawn(['git', 'config', 'user.name'], {
      stdout: 'pipe',
      stderr: 'pipe'
    })

    const output = await new Response(proc.stdout).text()
    await proc.exited

    return output.trim() || 'Your Name'
  } catch {
    return 'Your Name'
  }
}
