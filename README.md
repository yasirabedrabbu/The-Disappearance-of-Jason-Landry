# The Disappearance of Jason Landry

Remotion project for a five-chapter documentary video.

## Requirements

- Node.js 20+
- npm

## Run

```bash
npm ci
npm test
npm run compositions
npm run preview
npm run render
```

Use `npm run preview` to open Remotion Studio and review the video before
rendering. Start the final render only after checking the preview.

The rendered video is written to:

```text
out/The-Disappearance-of-Jason-Landry.mp4
```

## Asset layout

All runtime assets are stored under `public/` and are referenced with
Remotion's `staticFile()` helper:

- `public/audio/a1.mp3` through `a5.mp3` — chapter narration
- `public/srt/a1.srt` through `a5.srt` — chapter captions
- `public/img/*.jpg` — the 51 numbered documentary images
- `public/sfx/*.wav` — sound effects and background drone

The image mapping is maintained in `src/data.ts`. The chapter audio and
caption mapping is also defined there, so each chapter uses matching `a1`
through `a5` files.

## GitHub Actions

The **Render video** workflow in `.github/workflows/render.yml` can be started
manually from the repository's Actions tab. It type-checks the project, renders
the video, and uploads the MP4 as a workflow artifact.
