<a href="../../README.md"><img src="../../docs/assets/nx-extend.png" width="100%" alt="Nx Extend"></a>

# plan action

Build a GitHub Actions matrix from the Nx project graph. Pair this action with [run-many](../run-many/README.md) to split work across runners without starting a job for an empty target.

## Example workflow

This example uses an npm workspace. The first job finds affected projects. The second uses the same commit range to run each slice of the plan.

```yaml
name: Check affected projects
on: [pull_request]

permissions:
  contents: read

jobs:
  plan:
    runs-on: ubuntu-latest
    outputs:
      base: ${{ steps.commits.outputs.base }}
      head: ${{ steps.commits.outputs.head }}
      matrix: ${{ steps.plan.outputs.matrix }}
      hasPlan: ${{ steps.plan.outputs.hasPlan }}
    steps:
      - uses: actions/checkout@v7
        with:
          fetch-depth: 0
      - uses: actions/setup-node@v7
        with:
          node-version: 24
      - run: npm ci
      - uses: TriPSs/nx-extend/actions/set-shas@master
        id: commits
      - uses: TriPSs/nx-extend/actions/plan@master
        id: plan
        with:
          targets: |
            test
            build
          buildMaxJobs: 3
          testMaxJobs: 2

  run:
    needs: plan
    if: needs.plan.outputs.hasPlan == 'true'
    runs-on: ubuntu-latest
    strategy:
      fail-fast: false
      matrix: ${{ fromJSON(needs.plan.outputs.matrix) }}
    env:
      NX_BASE: ${{ needs.plan.outputs.base }}
      NX_HEAD: ${{ needs.plan.outputs.head }}
    steps:
      - uses: actions/checkout@v7
        with:
          fetch-depth: 0
      - uses: actions/setup-node@v7
        with:
          node-version: 24
      - run: npm ci
      - uses: TriPSs/nx-extend/actions/run-many@master
        with:
          target: ${{ matrix.target }}
          index: ${{ matrix.index }}
          count: ${{ matrix.count }}
          tag: ${{ matrix.tag }}
          config: ${{ matrix.config }}
          parallel: ${{ matrix.parallel }}
          preTargets: ${{ matrix.preTargets }}
          postTargets: ${{ matrix.postTargets }}
```

## Select projects

`targets` is required. List one target per line. The action skips projects tagged `ci=off` and projects without the requested target. To include unchanged projects, set `affectedOnly: false` on **both** actions.

Use the target name as a prefix for extra settings. For example, add these under the plan step's `with` key to build projects tagged `service=react` or projects with `build=enabled` that match `service!=vercel`.

```yaml
buildTag: |
  build=enabled,service!=vercel
  service=react
buildConfig: production
buildPreTargets: pull-translations
buildParallel: 2
```

| Setting for `build` | Meaning |
| --- | --- |
| `buildTag` | Match any line. Comma-separated key/value conditions on a line must all match. |
| `buildMaxJobs` | Cap matrix jobs, default `1`. The planner requires at least two projects per job before splitting. Five projects and a cap of three yield two jobs. |
| `buildParallel` | Set Nx concurrency within each job. |
| `buildConfig` | Select the main target's configuration. |
| `buildPreTargets`, `buildPostTargets` | List additional targets, one per line, to run before or after the main target. |

These per-target keys are read dynamically. GitHub may warn about undeclared inputs because the action metadata lists only `targets` and `affectedOnly`.

## Outputs

`matrix` is a JSON object with an `include` array. Each entry supplies the eight fields passed to `run-many` above. Guard the downstream job with `hasPlan` so an empty array skips the job.
