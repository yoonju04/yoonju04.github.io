# Yoonjoo Cheong

Personal portfolio for Yoonjoo Cheong (정윤주). A static Vite site with two pages:

- **`/`** — [`index.html`](index.html): a night-theme page with a floating 3D truck hero (Three.js, based on [make_simulator](https://github.com/yoonju04/make_simulator)), then the story, values, featured research, a year-grouped timeline and contact. It is plain HTML, CSS and JS; its text is a copy of `src/content/profile.ts`, so edit both when content changes.
- **`/academic/`** — the React academic version, rendered from `src/content/profile.ts`.

`/portfolio/` redirects to `/`. The earlier React home page (`src/App.tsx`, `src/main.tsx`) is still in the repository but no longer built.

## Run locally

```bash
npm install
npm run dev
```

The dev server is [http://127.0.0.1:4731](http://127.0.0.1:4731).

```bash
npm run build    # typecheck and write dist/
npm run preview  # serve dist/ on port 4731
npm run lint
```

## Edit the content

Content lives in [`src/content/profile.ts`](src/content/profile.ts) (used by `/academic/`). The home page `index.html` holds its own copy of the same text — update it there too.

- **Email and phone** are in `contact`. Values that are empty or start with `REPLACE_WITH_` are hidden. The current values are the ones on the resume.
- **Outside-work line.** `personal` is intentionally empty. Put one true sentence there if you want it. Leave it blank rather than inventing a hobby.
- **A job or internship.** Copy any object in `entries`, set `type` to `"Experience"`, and fill `year`, `sort` (an `YYYY-MM-DD` key; newer dates sort first), `dateLabel`, `title`, `subtitle`, `body`, `tech`, and `links`. The Experience filter appears on its own once an entry exists.
- **A new project, talk, or school line** uses the same object. `year` is the timeline header. `sort` only controls order inside that year.

Keep claims to dates, roles, and numbers you can point at. In particular, do not add:

- Westcliff University
- Accuracy or F1 figures for the CAN intrusion-detection work, until the resume and the repository agree
- Wording that she built the Alpha world model (that entry is an evaluation of an existing model)
- The Virtual Autorace final-round outcome
- Run counts, accuracy, or significance tests for the falsification paper (it is in progress)
- A second card for the same paper
- Links to the private VLA or Laya repositories, or to `cloud_based`

## Deploy

The production build is the `dist/` folder from `npm run build`. No server-side runtime.

### Vercel

1. Import the repository.
2. Framework preset: Vite.
3. Build command: `npm run build`. Output directory: `dist`.
4. Leave `base` in `vite.config.ts` as `"/"`.

### GitHub Pages

This repository is the user site at `https://yoonju04.github.io/`, so `base` in `vite.config.ts` stays `"/"`.

Pushes to `main` run [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). That workflow installs dependencies, builds `dist/`, and deploys it with the official GitHub Pages actions.

Set **Settings → Pages → Source** to **GitHub Actions**. Until that is selected, GitHub still publishes the files on `main`, so the live site is not the built `dist/`.

A project site (`https://<user>.github.io/<repo>/`) would instead set `base` to `"/<repo>/"`.
