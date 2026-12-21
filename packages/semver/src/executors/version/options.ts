export interface PostTarget {
  target: string
  options?: Record<string, unknown>
}

export interface VersionOptions {
  dryRun?: boolean
  releaseAs?: string
  preid?: string
  tagPrefix?: string
  trackDeps?: boolean
  syncVersions?: boolean
  skipCommit?: boolean
  skipProjectChangelog?: boolean
  commitMessageFormat?: string
  push?: boolean
  remote?: string
  postTargets?: (string | PostTarget)[]
}

export interface ReleaseValues {
  projectName: string
  version: string
  tag: string
  previousTag: string
  preid: string
  npmTag: string
  prerelease: boolean
  notes: string
  dryRun: boolean
}
