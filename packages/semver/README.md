# @nx-extend/semver

Version Nx projects from Conventional Commits and generate changelogs. The release flow follows the [Isox semver plugin](https://isox.sh/docs/semver).

```sh
npm install -D @nx-extend/semver
```

In the package project's `project.json`, add a version target.

```json
{
  "targets": {
    "version": {
      "executor": "@nx-extend/semver:version"
    }
  }
}
```

Run `npx nx version my-package --dryRun` to preview a release. The executor looks at commits touching the project since its highest reachable version tag. A breaking change bumps major, `feat` bumps minor, and `fix`, `perf`, and `revert` bump patch. A commit and its revert in the same range cancel out.

A release updates `package.json` and `CHANGELOG.md`, commits them, and creates an annotated tag such as `my-package@1.2.0`. Use a clean working tree and a full Git checkout. An existing `chore(my-package): release version 1.2.0` commit can supply the baseline for that manifest version when its tag is missing. Run multiple version targets with `--parallel=1`.

| Option | Behavior |
| --- | --- |
| `releaseAs` | Select `major`, `minor`, `patch`, or an exact version. |
| `preid` | Generate prereleases such as `1.2.0-alpha.0`. An exact version takes precedence. |
| `tagPrefix` | Customize the tag prefix using `{projectName}` where needed. |
| `trackDeps` | Include newer versions of workspace dependencies in release notes. A dependency-only update triggers a patch release. Run dependency version targets first. |
| `syncVersions` | Version all versioned workspace manifests together, using a shared `v` tag and root changelog. Configure this on one coordinating target. |
| `skipCommit` | Stage the release files and tag the existing commit. |
| `skipProjectChangelog` | Omit project changelog writes while generating release notes for post targets. |
| `commitMessageFormat` | Customize the release commit message using `{projectName}` and `{version}`. |
| `push` | Opt into pushing the release to `remote`, which defaults to `origin`. |

## Build and publish after versioning

Install [@nx-extend/npm](../npm/README.md) and add a publish target. Keep the project's build target and configure it to copy the versioned manifest into the build output.

```json
{
  "targets": {
    "version": {
      "executor": "@nx-extend/semver:version",
      "options": {
        "preid": "alpha",
        "postTargets": ["build", "publish"]
      }
    },
    "publish": {
      "executor": "@nx-extend/npm:publish",
      "options": {
        "access": "public",
        "tag": "{npmTag}"
      }
    }
  }
}
```

Post targets run in order after the tag is created and after the optional push. Use a local target name, `project:target`, or `project:target:configuration`. An entry can also set overrides with `{ "target": "publish", "options": { "access": "public" } }`.

Executor options can use `{projectName}`, `{version}`, `{tag}`, `{previousTag}`, `{preid}`, `{npmTag}`, `{prerelease}`, `{notes}`, and `{dryRun}`. Pass release values to shell commands through the target's `env` options. `npmTag` is derived from the final version and resolves to `latest` for stable releases.

Dry runs preview the release and validate post-target references. If a post target fails after a tag is created, retry that target using the recorded release version.
