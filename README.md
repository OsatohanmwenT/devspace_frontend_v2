# DevSpace frontend

## Run `main` locally after cloning

Install Node.js 20.9 or newer. Install the project's pinned pnpm version with `npm install -g pnpm@10.14.0`.

From the cloned `devspace_frontend_v2` folder, run these commands.

```sh
git switch main
pnpm install --frozen-lockfile
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). Press `Ctrl+C` in the terminal to stop the server.

The `main` branch uses local mock data and runs without a backend or an `.env.local` file.
