# Contributing

Thanks for helping improve **The Disappearance of Jason Landry**.

## Development setup

```bash
npm ci
npm test
npm run preview
```

Use the preview to check visual changes before rendering the final video.

## Pull requests

- Keep changes focused and explain the reason for the change.
- Do not commit generated renders or files inside `out/`.
- Keep asset paths under `public/` compatible with Remotion's `staticFile()`.
- Run `npm test` before opening a pull request.
- Include a short preview description for visual or animation changes.

## Asset changes

When adding or replacing media, update the relevant mapping in `src/data.ts`
and verify that all referenced files exist.
