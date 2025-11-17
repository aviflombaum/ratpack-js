import chalk from 'chalk'

const RATPACK_BRAND = chalk.bold.cyan('Ratpack')
const CHECK = chalk.green('✓')
const CROSS = chalk.red('✗')
const ARROW = chalk.cyan('→')
const INFO = chalk.blue('ℹ')

export const logger = {
  brand: (text) => chalk.bold.cyan(text),

  success: (message) => {
    console.log(`${CHECK} ${chalk.green(message)}`)
  },

  error: (message) => {
    console.log(`${CROSS} ${chalk.red(message)}`)
  },

  info: (message) => {
    console.log(`${INFO} ${chalk.blue(message)}`)
  },

  step: (message) => {
    console.log(`${ARROW} ${message}`)
  },

  dim: (text) => chalk.dim(text),
  cmd: (text) => chalk.cyan(text),
  flag: (text) => chalk.yellow(text),

  header: () => {
    console.log('')
    console.log(`${RATPACK_BRAND} ${chalk.dim('— Modern microsite generator')}`)
    console.log('')
  },

  showSuccess: (projectName) => {
    console.log('')
    console.log(chalk.green.bold('✨ Success!'))
    console.log('')
    console.log(`Your microsite is ready at ${chalk.cyan(`./${projectName}`)}`)
    console.log('')
    console.log(chalk.dim('Next steps:'))
    console.log(`  ${chalk.cyan('cd')} ${projectName}`)
    console.log(`  ${chalk.cyan('bun run dev')}`)
    console.log('')
    console.log(chalk.dim('Build for production:'))
    console.log(`  ${chalk.cyan('bun run build')}`)
    console.log('')
    console.log(chalk.dim('Preview production build:'))
    console.log(`  ${chalk.cyan('bun run preview')}`)
    console.log('')
    console.log(`${chalk.dim('Built with')} ${RATPACK_BRAND}`)
    console.log('')
  }
}
