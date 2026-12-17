<a href="../../README.md"><img src="../../docs/assets/nx-extend.png" width="100%" alt="Nx Extend"></a>

# run-many action

Run one Nx target across affected projects, optionally filtering by tags or splitting projects across runners. Use [plan](../plan/README.md#example-workflow) to choose the number of jobs automatically.

## Run one job

After checking out the full history and installing workspace dependencies, add these steps.

```yaml
- uses: TriPSs/nx-extend/actions/set-shas@master
- uses: TriPSs/nx-extend/actions/run-many@master
  with:
    target: test
    parallel: 3
    tag: |
      team=store,tests=enabled
      shared
```

This runs tests for projects with both `team=store` and `tests=enabled`, plus projects tagged `shared`. Projects tagged `ci=off` are always excluded. Leave out `tag` to select every matching project.

## Inputs

| Input | Meaning |
| --- | --- |
| `target` | Required Nx target, such as `test` or `build`. |
| `affectedOnly` | Defaults to `true`. Set to `false` to include unchanged projects. |
| `tag` | One alternative per line. Combine key/value checks with commas. A condition such as `service!=vercel` also matches tagged projects without a `service` key. |
| `index`, `count` | One-based job number and total jobs. Both default to `1`. |
| `parallel` | Maximum concurrent Nx tasks in this job. Defaults to `4` for tests, `2` for deploys and Nx's default otherwise. |
| `config` | Configuration for the main target. A build without a configuration passes `--prod`. |
| `preTargets`, `postTargets` | One `target` or `target:configuration` per line. Each runs only for projects that define it. |
| `workingDirectory` | Workspace directory relative to the checkout. Defaults to the checkout root. |

## Split work across runners

Pass the same target, filters and [commit range](../set-shas/README.md) to every job. For two jobs, set `count: 2` and use `index: 1` and `index: 2`. The action sorts project names, divides them into consecutive groups and assigns any remainder to the final job. An empty group skips execution.
