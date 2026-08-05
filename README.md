# Cedar & Sage Spa

Marketing site for Cedar & Sage Spa, a luxury day spa in Allentown, PA.

## Development

You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

The dev server runs on http://localhost:8080.

## Scripts

| Command             | Description                              |
| ------------------- | ---------------------------------------- |
| `npm run dev`       | Start the dev server                      |
| `npm run build`     | Production build                          |
| `npm run build:dev` | Build with development-mode optimizations |
| `npm run preview`   | Preview the production build              |
| `npm run lint`      | Run ESLint                                |
| `npm run format`    | Format with Prettier                      |

## Deployment

The site has no server functions, loaders, or API routes, so `npm run build`
prerenders every route to static HTML. The build output in `dist/client/` is the
complete web root — `index.html`, `about/`, `services/`, `contact/`, `assets/`,
`favicon.ico` and `robots.txt` — and needs no Node process on the server.

Pushing to `main` runs [.github/workflows/deploy.yml](.github/workflows/deploy.yml),
which builds and uploads `dist/client/` to `public_html/` over FTPS. It requires
three repository secrets (Settings → Secrets and variables → Actions):

| Secret         | Value                     |
| -------------- | ------------------------- |
| `FTP_SERVER`   | FTP hostname, e.g. `ftp.example.com` |
| `FTP_USERNAME` | FTP username              |
| `FTP_PASSWORD` | FTP password              |

The first deploy uploads everything; later ones only send changed files, tracked
via a `.ftp-deploy-sync-state.json` manifest the action writes to the server.

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS
