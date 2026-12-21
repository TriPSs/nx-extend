import { ExecutorContext, readJsonFile, writeJsonFile } from '@nx/devkit'
import { resolve } from 'path'

import { getProjectRoot } from './get-project-root'

export type Extractors = 'formatjs'

export interface BaseConfigFile {
  projectRoot: string

  extends?: string

  provider?: 'transifex' | 'tranduora' | 'poeditor'

  projectName: string

  projectId?: number

  defaultLanguage: string

  skipDefaultLanguage?: boolean

  outputDirectory?: string

  outputLanguages?: string

  extractor?: Extractors

  translator?: 'free-deepl' | 'deepl'

  translatorOptions?: {
    /**
     * Sets whether the translated text should lean towards formal or informal language. This feature
     * currently only works for target languages
     * - "DE" (German)
     * - "FR" (French
     * - "IT" (Italian)
     * - "ES" (Spanish)
     * - "NL" (Dutch)
     * - "PL" (Polish)
     * - "PT-PT"
     * - "PT-BR" (Portuguese)
     * - "RU" (Russian)
     *
     * Possible options are:
     * "default" (default)
     * "more" - for a more formal language
     * "less" - for a more informal language
     */
    formality?: 'default' | 'more' | 'less'
    fallbackToGooleTranslate?: boolean
  }

  languages: string[]

  /**
   * Used by the plugin
   */
  disableExtract?: boolean
  disablePush?: boolean
  disablePull?: boolean
  disableTranslate?: boolean
}

export const getConfigFile = <Config extends BaseConfigFile>(
  context: ExecutorContext
): Config => {
  return getConfigFileInRoot(getProjectRoot(context), context.root)
}

export const getConfigFileInRoot = <Config extends BaseConfigFile>(
  projectRoot: string,
  workspaceRoot: string
): Config => {
  const projectDirectory = resolve(workspaceRoot, projectRoot)
  let configFile = readJsonFile<Config>(resolve(projectDirectory, '.translationsrc.json'))

  if (configFile.extends) {
    configFile = Object.assign(
      readJsonFile(resolve(projectDirectory, configFile.extends)),
      configFile
    )
  }

  // Add project root to the config
  configFile = Object.assign(configFile, {
    projectRoot
  })

  return configFile as Config
}

export const updateConfigFile = (context: ExecutorContext, update: object): void => {
  const fileLocation = resolve(context.root, getProjectRoot(context), '.translationsrc.json')

  writeJsonFile(fileLocation, Object.assign(readJsonFile(fileLocation), update))
}
