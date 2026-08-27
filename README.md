# Abdul Haseeb Portfolio

Next.js portfolio site for custom business software and AI solutions.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run start
```

## Troubleshooting

### Stale `/_next/static/...` 404 assets

If the browser starts returning 404s for files like:

- `/_next/static/css/app/layout.css`
- `/_next/static/css/app/page.css`
- `/_next/static/chunks/main-app.js`

the local `.next` build output is usually stale or locked by an older dev server.

Fix it with:

1. Stop the running Next.js dev server.
2. Delete the `.next` folder.
3. Start the app again with `npm run dev`.

If needed, verify the app with:

```bash
npm run build
```
