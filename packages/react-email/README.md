<a href="https://github.com/TriPSs/nx-extend"><img src="https://raw.githubusercontent.com/TriPSs/nx-extend/master/docs/assets/nx-extend.png" width="100%" alt="Nx Extend"></a>

# @nx-extend/react-email

Preview [React Email](https://react.email/) templates and export them as HTML or plain text.

## Create a template project

Run these commands in a workspace with `react` and `react-dom` installed.

```sh
npm install -D @nx-extend/react-email
npx nx generate @nx-extend/react-email:init emails
npx nx serve emails --port=3000
```

Open [localhost:3000](http://localhost:3000) and edit the default export in `src/index.tsx` inside the new project. Add more templates alongside it. Both targets read the project's `sourceRoot`, falling back to its root.

## Export templates

```sh
npx nx run emails:export
```

The generated target writes `index.html` to `dist/<project-root>`. For example, `apps/emails/src/index.tsx` becomes `dist/apps/emails/index.html`.

Use separate output directories to keep both formats.

```sh
npx nx run emails:export --outputPath=dist/mail/html --pretty
npx nx run emails:export --outputPath=dist/mail/text --plainText
```

| Target | Option | Behavior |
| --- | --- | --- |
| `serve` | `port` | Override the React Email development port. |
| `export` | `outputPath` | Required destination, set by the generator. |
| `export` | `pretty` | Format the HTML. Defaults to `false`. |
| `export` | `plainText` | Generate text instead of HTML. Defaults to `false`. |
