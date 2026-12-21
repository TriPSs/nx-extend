<a href="https://github.com/TriPSs/nx-extend"><img src="https://raw.githubusercontent.com/TriPSs/nx-extend/master/docs/assets/nx-extend.png" width="100%" alt="Nx Extend"></a>

# @nx-extend/changelog-notify

Send release notes to Slack or Google Chat after [@nx-extend/semver](../semver/README.md) versions an Nx project.

## Choose a destination

```sh
npm install -D @nx-extend/changelog-notify @nx-extend/semver
```

Create an incoming webhook for the destination and provide its URL through the corresponding environment variable in your release job.

| Destination | Executor | Environment variable |
| --- | --- | --- |
| Slack | `@nx-extend/changelog-notify:slack` | `SLACK_CHANGELOG_WEBHOOK` |
| Google Chat | `@nx-extend/changelog-notify:google-chat` | `GOOGLE_CHAT_CHANGELOG_WEBHOOK` |

## Connect the version target

For an existing project called `api`, merge these targets into `project.json`. Keep your existing version options and add `api:notify` to any other production `postTargets`.

```json
{
  "targets": {
    "version": {
      "executor": "@nx-extend/semver:version",
      "configurations": {
        "production": {
          "postTargets": ["api:notify"]
        }
      }
    },
    "notify": {
      "executor": "@nx-extend/changelog-notify:google-chat",
      "options": {
        "tag": "{tag}",
        "notes": "{notes}",
        "issueRepo": "my-org/my-repo"
      }
    }
  }
}
```

When you release with `npx nx run api:version:production`, semver fills in `{tag}` and `{notes}` before running `notify`. To send to Slack, change the executor and set the Slack webhook. Slack also accepts `username`, `iconEmoji` and `iconUrl`.

## Format release notes

The executor starts a section at each `###` heading. Text before the first section is skipped. Use `issueRepo` for references such as `closes [#42]` or include the repository in the reference.

```md
### Bug fixes

* Restore the login redirect, closes [my-org/my-repo#42]
```
