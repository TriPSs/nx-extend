<a href="https://github.com/TriPSs/nx-extend"><img src="https://raw.githubusercontent.com/TriPSs/nx-extend/master/docs/assets/nx-extend.png" width="100%" alt="Nx Extend"></a>

# @nx-extend/terraform

Run [Terraform](https://developer.hashicorp.com/terraform) against an Nx project. The generated targets share a working directory and pass a saved plan from `plan` to `apply`.

## Create a project

Install the Terraform CLI on your PATH before running the generator.

```sh
npm install -D @nx-extend/terraform
npx nx generate @nx-extend/terraform:init infra
```

Define the backend, providers and resources in the project's `src/main.tf`. Set any credentials required by your provider. Use `--directory` to nest the project or `--tags` for comma-separated Nx tags.

## Review and apply a plan

```sh
npx nx run infra:initialize
npx nx run infra:fmt
npx nx run infra:validate
npx nx run infra:plan
```

`initialize` runs `terraform init`. The generated `plan` target saves `defaultplan` in the Terraform working directory. Keep saved plans and state files out of version control.

**Review the plan before applying it.** Running `npx nx run infra:apply` uses that file without an additional confirmation prompt. Generate a fresh plan after changing configuration, inputs or workspaces.

## Target reference

| Target | Options and behavior |
| --- | --- |
| `initialize` | Use `upgrade` for provider and module updates. Choose `reconfigure` or `migrateState` when changing backends. |
| `fmt` | Check formatting recursively. Pass `--formatWrite` to rewrite files. |
| `validate` | Validate the initialized configuration. |
| `test` | Run Terraform tests, optionally with `varFile` or `varString`. |
| `plan` | Set `planFile`, `varFile` or `varString`. Keep state locking enabled unless you control concurrent access. |
| `apply` | Use the same `planFile` as `plan`. Only when no plan file is configured does the executor forward `varFile` and `varString`. |
| `destroy` | Remove managed resources. `autoApproval` skips confirmation for `destroy` and unsaved `apply` operations. |
| `workspace` | Use `workspaceAction` with `list`, `new`, `select` or `delete`. The generator selects `default` unless you specify another `workspace`. |
| `providers` | Update the provider lock file with `lock`, download a local copy with `mirror`, or enable both to run them in sequence. |

Generated targets set `ciMode` to `true`, which sets `TF_IN_AUTOMATION=true` and `TF_INPUT=0`. Set `--ciMode=false` if you need interactive input. For `initialize` and `plan`, `--lock=false` disables state locking and can lead to conflicting operations.

## Workspaces and variables

```sh
npx nx run infra:workspace --workspaceAction=list
npx nx run infra:workspace --workspaceAction=new --workspace=staging
npx nx run infra:workspace --workspace=staging
npx nx run infra:plan --varFile=config/staging.tfvars
```

Store `config/staging.tfvars` under the Terraform working directory. For a single input, use `--varString="region=us-east-1"`.

## Backends and provider downloads

The working directory is the first configured value of target `root`, project `terraformRoot` and project `sourceRoot`. The generator sets `sourceRoot` to the project's `src` directory.

For a backend that accepts a bucket and prefix, merge this into `targets.initialize.options`. Each entry uses `name` for the value.

```json
{
  "backendConfig": [
    { "key": "bucket", "name": "my-terraform-state" },
    { "key": "prefix", "name": "terraform/state" }
  ]
}
```

For a provider mirror, configure `targets.providers.options`.

```json
{
  "lock": true,
  "mirror": true,
  "mirrorDir": "{projectRoot}/.terraform/providers",
  "platforms": ["linux_amd64", "darwin_arm64"]
}
```

Set `cacheEnabled` and `cacheDir` together to set `TF_PLUGIN_CACHE_DIR`. Both `cacheDir` and `mirrorDir` accept absolute paths, project-relative paths and the tokens `{workspaceRoot}` and `{projectRoot}`.
