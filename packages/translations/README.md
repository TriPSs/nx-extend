<a href="https://github.com/TriPSs/nx-extend"><img src="https://raw.githubusercontent.com/TriPSs/nx-extend/master/docs/assets/nx-extend.png" width="100%" alt="Nx Extend"></a>

# @nx-extend/translations

Extract [FormatJS](https://formatjs.io/) messages from an Nx project and its dependencies. Keep local catalogs or sync them with a translation provider.

## Extract the first catalog

Use the name of an existing project in place of `web`.

```sh
npm install -D @nx-extend/translations
npx nx generate @nx-extend/translations:add web
npx nx run web:extract-translations
```

The generator writes `.translationsrc.json` in the project and creates a shared file at the workspace root if one is missing. By default, extraction writes `src/translations/en.json` inside the project. It works without a translation service.

Extraction includes connected libraries by default. Pass `--withLibs=false` to scan just the app. Use `libPrefix` to include a group of dependencies or `libsBlacklist` to exclude named libraries.

The default glob scans JS, JSX, TS, and TSX files and skips files such as `app.test.tsx`. Set `pattern` in the extraction target options to supply a custom glob.

## Share configuration

Put common settings in the workspace `.translationsrc.json`. For example, use the following to keep English and Dutch files locally.

```json
{
  "provider": "file",
  "defaultLanguage": "en",
  "languages": ["en", "nl"],
  "outputDirectory": "<projectRoot>/src/translations",
  "outputLanguages": "<projectRoot>/src/translations/locales.json"
}
```

The project's `extends` path is relative to its own directory. Project values override shared settings. For an app in `apps/web`, the following switches that app to SimpleLocalize.

```json
{
  "extends": "../../.translationsrc.json",
  "projectName": "web",
  "projectId": "your-project-id",
  "provider": "simplelocalize",
  "translator": "deepl",
  "translatorOptions": { "formality": "less" }
}
```

## Sync a project

Set `NX_EXTEND_SIMPLE_LOCALIZE_TOKEN` for the project above. To use a different environment variable, specify its name in `tokenFrom`. The provider can add missing languages to the remote project, so check the language list first.

| Command | Result |
| --- | --- |
| `npx nx run web:extract-translations` | Build the source catalog from the current code. |
| `npx nx run web:push-translations` | Upload the source catalog to the configured provider. |
| `npx nx run web:translate` | Translate missing messages with `deepl` or `free-deepl` using `DEEPL_API_KEY`. The target writes local files and sends translations to the provider. |
| `npx nx run web:pull-translations` | Download language files and write the locale list to `outputLanguages`. Set `skipDefaultLanguage` to preserve the source catalog. |

SimpleLocalize supports `autoTranslate` after a push and `publishAfterPush` when automatic translation is off. Other remote providers include `poeditor`, `transifex` and `traduora`. The `file` provider reads local catalogs and skips remote uploads.

## Infer targets across a workspace

Use `npx nx generate @nx-extend/translations:add web --addPlugin` during setup to register `@nx-extend/translations/plugin` in `nx.json` instead of writing four explicit targets. The plugin looks for `.translationsrc.json` alongside `project.json` and skips directories with `nx.json`.

Set `disableExtract`, `disablePush`, `disablePull` or `disableTranslate` in the translation config to omit individual inferred targets. Check the result with `npx nx show project web`.
