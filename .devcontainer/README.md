# gpass.surbey.app dev container

Open this folder in VS Code and choose **Reopen in Container**. It installs Node 22, gh, Copilot CLI
and Claude Code, then runs `npm ci` into a container-only `node_modules` volume (your Windows
`node_modules` is not touched).

- Dev server: `npm run docs:dev -- --host` then open http://localhost:5173
- Build: `npm run docs:build`, preview: `npm run docs:preview -- --host` (port 4173)

`--host` is needed so the server listens outside the container. gh, Copilot and Claude logins are
shared with the G-Pass-Stack containers. The Squad crew lives in G-Pass-Stack; use the root container
when you want the crew to work on the site.
