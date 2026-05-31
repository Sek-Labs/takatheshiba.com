# takatheshiba.com

Public website for Taka the Shiba at `https://takatheshiba.com`.

## Local development

```sh
npm install
npm run dev
npm run lint
npm run typecheck
npm run test
npm run build
```

## Deployment

Canonical production target: Fly.io app `taka-the-shiba-site`, served at `https://takatheshiba.com`.

GitHub Pages and Cloudflare Pages are intentionally not deploy targets for this repo. The old GitHub Pages workflow was removed to avoid duplicate production paths.

This is a Vite static site. Build output is `dist/`.

```sh
npm run build
fly deploy
```

Before changing deployment config, verify production with:

```sh
curl -sSI https://takatheshiba.com | sed -n '1,20p'
fly status -a taka-the-shiba-site
```
