import prompts from 'prompts'
import { titleCase } from './utils/validator.js'
import { getGitUser } from './utils/files.js'

export async function runPrompts(projectName, options = {}) {
  if (options.skipPrompts) {
    return getDefaults(projectName)
  }

  const answers = await prompts([
    {
      type: 'text',
      name: 'siteName',
      message: 'Site title:',
      initial: titleCase(projectName)
    },
    {
      type: 'text',
      name: 'description',
      message: 'Description:',
      initial: 'A modern microsite'
    },
    {
      type: 'text',
      name: 'author',
      message: 'Author:',
      initial: await getGitUser()
    },
    {
      type: 'confirm',
      name: 'initGit',
      message: 'Initialize git repository?',
      initial: true
    }
  ], {
    onCancel: () => {
      console.log('\nCancelled by user')
      process.exit(0)
    }
  })

  return {
    projectName,
    siteName: answers.siteName,
    description: answers.description,
    author: answers.author,
    year: new Date().getFullYear(),
    initGit: answers.initGit
  }
}

function getDefaults(projectName) {
  return {
    projectName,
    siteName: titleCase(projectName),
    description: 'A modern microsite',
    author: 'Your Name',
    year: new Date().getFullYear(),
    initGit: true
  }
}
