# MedBand X1 Pro Dashboard

A client-side dashboard prototype for the MedBand X1 Pro concept. It currently uses simulated sensor readings and local sample data; it does not connect to a medical device or provide clinical measurements.

## Run locally

Requires Node.js and npm.

```sh
npm ci
npm run dev
```

Open `http://localhost:3000`.

## Production deployment

This is a static React application with no server-side runtime or environment variables. From the `medband-dashboard` directory:

```sh
npm ci
npm run build
```

For Vercel Git deployments, use the repository containing this folder and set **Root Directory** to `medband-dashboard`. The project configuration in `vercel.json` sets the install command (`npm ci`), build command (`npm run build`), and output directory (`build`). Redeploy after changing these settings; they do not change an existing deployment.

The generated `build/` directory is already the static site root: it contains `index.html` and the matching `static/` assets. If using a manual file upload, upload the _contents_ of `build/` together so `index.html` and `static/` are at the deployed root. Do not select the HTML file from a parent folder while leaving its referenced assets under a nested directory. If the hosting provider requires a runtime command, serve the contents of `build/` with a static file server. Configure the provider to serve `index.html` for unknown paths if client-side routes are added later.

The app is configured for hosting at the domain root (`/`). If it will be hosted under a subpath, configure the CRA `homepage` setting before building.

## Project structure

- `src/App.jsx` — dashboard composition and UI state
- `src/components/` — dashboard, charts, device, and scan UI
- `src/data/mockData.js` — simulated vitals, cartridge details, and scan history
- `public/` — HTML entry point, install metadata, and static assets

## Important data note

The values and scan outcomes shown in this prototype are simulated. Replace the sample content and add appropriate backend, privacy, security, and clinical validation work before using this interface with real people or health data.
