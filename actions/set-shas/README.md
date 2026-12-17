<a href="../../README.md"><img src="../../docs/assets/nx-extend.png" width="100%" alt="Nx Extend"></a>

# set-shas action

Set the Git commits that Nx compares when it selects affected projects. Later steps in the same job receive `NX_BASE` and `NX_HEAD` automatically.

## Check affected projects

Use these steps in a job with Node.js available. Fetch the full history so Git can resolve the commits and tags.

```yaml
- uses: actions/checkout@v7
  with:
    fetch-depth: 0
- run: npm ci
- uses: TriPSs/nx-extend/actions/set-shas@master
  id: commits
  with:
    main-branch-name: main
- run: npx nx affected -t test
```

## How the range is chosen

| Event | `base` / `NX_BASE` | `head` / `NX_HEAD` |
| --- | --- | --- |
| `pull_request` | Base SHA from the pull request payload | Workflow event SHA |
| Other events | Commit of the nearest reachable tag, falling back to the parent of the remote main branch when no tag is found | Workflow event SHA |

`main-branch-name` defaults to `main`. Set it to `master` or another branch name if needed for the fallback.

## Use the range in another job

Export `${{ steps.commits.outputs.base }}` and `${{ steps.commits.outputs.head }}` as job outputs, then set `NX_BASE` and `NX_HEAD` in the dependent job. The [plan workflow](../plan/README.md#example-workflow) shows both jobs together.
