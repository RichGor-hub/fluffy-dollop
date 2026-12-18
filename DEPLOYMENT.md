# Local run and Render deployment

## Run locally

Requires Node.js 22.16.0 or newer and npm.

```bash
npm install
npm run dev
```

Open the Vite URL shown in the terminal (normally `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

The build output is `dist/` and the preview URL is normally `http://localhost:4173`.

## Deploy on Render

The root `render.yaml` defines a Render Static Site. In Render choose **New → Blueprint**, connect `RichGor-hub/fluffy-dollop`, review the proposed `richard-ngatia-portfolio` service and apply the Blueprint. Render installs npm dependencies, builds the React app and publishes `dist/`.

After deployment, verify the homepage, section navigation, project case-study interactions, contact links and mobile layout. Add a custom domain only after Richard approves one.

## CI

`.github/workflows/build.yml` runs the TypeScript and Vite build on pushes and pull requests to `main`.
