# Educational Management System Workspace

This workspace contains two separate folders:

- `frontend/` — the React/Vite frontend app
- `backend/` — the Express/TypeScript backend

## Run commands from the root

Install workspace dependencies:

```bash
npm install
```

Start the backend:

```bash
npm run dev:backend
```

Start the frontend:

```bash
npm run dev:frontend
```

Start both together (Windows PowerShell):

```bash
npm run dev
```

## Deploy frontend to Netlify

Use this `netlify.toml` in the repo root to deploy only the frontend app.

- Build command: `npm --prefix frontend run build`
- Publish directory: `frontend/build`

On Netlify, connect your Git repository and then use these build settings.

If you are not using Git, you can also drag the `frontend/build` folder into Netlify deploy.

If you prefer, you can also run commands directly inside each folder:

```bash
cd frontend
npm install
npm run dev
```

```bash
cd backend
npm install
npm run dev
```
