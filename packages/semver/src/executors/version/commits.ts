import type { Options as WriterOptions } from 'conventional-changelog-writer'
import type { Commit, ParserOptions } from 'conventional-commits-parser'

import { loadFilter, loadParser, loadPreset, loadWriter } from './conventional-imports.cjs'

export type Bump = 'major' | 'minor' | 'patch'

interface ConventionalPreset {
  parser: ParserOptions
  writer: WriterOptions<Commit>
  whatBump(commits: Commit[]): { level: 0 | 1 | 2 } | null
}

const preset = loadPreset()
  .then(({ default: createPreset }) => createPreset() as ConventionalPreset)

export async function parseCommits(log: string): Promise<Commit[]> {
  const { CommitParser } = await loadParser()
  const { filterRevertedCommitsSync } = await loadFilter()
  const parser = new CommitParser((await preset).parser)
  const fields = log.split('\0')
  const commits: Commit[] = []

  for (let index = 0; index + 1 < fields.length; index += 2) {
    const commit = parser.parse(fields[index + 1].trim())

    commit.hash = fields[index].trim()
    commit.type = commit.type?.toLowerCase() || (commit.revert ? 'revert' : null)
    commits.push(commit)
  }

  return [...filterRevertedCommitsSync(commits)]
}

export async function recommendedBump(commits: Commit[]): Promise<Bump | undefined> {
  const recommendation = (await preset).whatBump(commits)
  const bumps: Bump[] = ['major', 'minor', 'patch']

  return recommendation ? bumps[recommendation.level] : undefined
}

export async function releaseNotes(version: string, commits: Commit[], date: string): Promise<string> {
  const { writeChangelogString } = await loadWriter()

  return writeChangelogString(commits, { version, date, linkCompare: false, linkReferences: false }, {
    ...(await preset).writer,
    ignoreReverted: false
  })
}

export function prependChangelog(previous: string, notes: string): string {
  const body = previous.replace(/^# Changelog\s*\n/i, '').trim()
  return `# Changelog\n\n${notes.trim()}\n${body ? `\n${body}\n` : ''}`
}
