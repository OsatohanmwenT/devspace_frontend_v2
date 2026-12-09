# DevSpace frontend

## Run locally after cloning

You’ll need Node.js 20.9 or newer and pnpm 10.14.0. If you need pnpm, install it with `npm install -g pnpm@10.14.0`.

Run these commands from the cloned `devspace_frontend_v2` folder.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). Press `Ctrl+C` in the terminal to stop the server.

## Connect the backend and sign in

Sign-in and API-backed features require the DevSpace FastAPI backend. To run it locally, follow the setup in the [backend repository](https://github.com/davidx345/DEVSPACE_NEW). You can also use a shared HTTPS backend configured for your local frontend.

1. Copy `.env.example` to `.env.local` in the project root. Use `Copy-Item .env.example .env.local` in PowerShell or `cp .env.example .env.local` on macOS or Linux.
2. Set `BACKEND_API_ORIGIN` in `.env.local` to the backend’s base URL. The example uses `http://localhost:3001`. Use HTTPS for a remote backend.
3. Stop `pnpm dev` if it’s running, then run `pnpm dev:https` and open [https://localhost:3000](https://localhost:3000). Sign-in uses secure cookies and requires the backend’s OIDC setup. See the [local sign-in guide](docs/backend-integration.md#running-it-locally-with-sign-in).
