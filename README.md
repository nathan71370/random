<div align="center">

<img src="public/icons/icon-192.png" width="96" alt="" />

# Random

**Twelve ways to let chance decide.**

A wheel, dice, a coin, teams, a short straw: one small web app to settle who goes first, what to eat or which team you are on, for a group of friends around a phone.

[![Docker image](https://github.com/nathan71370/random/actions/workflows/docker.yml/badge.svg)](https://github.com/nathan71370/random/actions/workflows/docker.yml)
[![MIT license](https://img.shields.io/badge/license-MIT-black)](LICENSE)

<a href="https://buymeacoffee.com/AzRoDoRzA"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="40"></a>

</div>

![The home screen: twelve tiles, one per way of drawing](docs/screenshots/home.png)

## What it does

- **Wheel**: type or paste your choices, spin, and optionally remove the winner after each spin.
- **Fingers**: everyone puts a finger on the screen, a countdown runs, one finger (or several) is picked. Touch screens only.
- **Heads or tails**, **dice** (1 to 8 dice, d4 to d100), **a number** or several between two bounds, with or without duplicates.
- **Teams and order**: paste a list of names, split it into teams or draw who goes first.
- **Yes or no**, **a card** from a deck of 52, **a bottle** to spin, **the short straw**, **a random colour** with its code to copy.
- **Fair draws**: every draw uses the browser's cryptographic random generator, without modulo bias.
- **Nothing on the server**: no account, no database; lists and settings stay in the browser.
- **In English or French**, light and dark themes, installable as an app and usable offline.

| The wheel | Teams |
| --- | --- |
| ![The wheel after a spin, with the list of choices and the result on a yellow sticker](docs/screenshots/wheel.png) | ![Six names split into two teams](docs/screenshots/teams.png) |

| Dark theme | Phone |
| --- | --- |
| ![Four dice rolled, in the dark theme](docs/screenshots/dice-dark.png) | <img src="docs/screenshots/phone.png" width="320" alt="The home screen on a phone, in the dark theme" /> |

## Install

All you need is Docker. The image is prebuilt for `linux/amd64` and `linux/arm64`.

```bash
docker run -d --name random -p 3000:3000 --read-only ghcr.io/nathan71370/random:latest
```

Then open http://localhost:3000. With Docker Compose, grab [`compose.yaml`](compose.yaml) and run:

```bash
docker compose up -d
```

Behind Traefik, [`compose.traefik.yaml`](compose.traefik.yaml) does the same without publishing a port. To build the image from source instead of pulling it, add [`compose.build.yaml`](compose.build.yaml).

There is nothing to back up: the server only serves files. It answers with strict security headers (same-origin content security policy, no framing) and can be exposed to the Internet as is. Installing the app and the offline mode need **https**.

| Variable | Purpose | Default |
| --- | --- | --- |
| `PORT` | port the server listens on, inside the container | `3000` |
| `RANDOM_PORT` | port published by `compose.yaml` | `3000` |
| `RANDOM_HOST` | hostname routed by `compose.traefik.yaml` | required there |

## Development

Node 26, no build step: `public/index.html`, `public/app.css` and `public/app.js` are served as they are, by a plain Node server (`server/index.js`).

```bash
npm install
npm start       # http://localhost:3000
npm run check   # syntax check of the scripts
```

The look comes from [Inkrr](https://github.com/nathan71370/inkrr), the only dependency: the server serves its stylesheet at `/inkrr/` and its browser module at `/inkrr-js/`. Each way of drawing is one function in `public/app.js`; French and English texts sit side by side in the `TEXT` dictionary at the top of that file. Contributions are welcome, new languages and new draws included.

## Support

Random is free and stays that way. If it is useful to you, you can buy me a coffee.

<a href="https://buymeacoffee.com/AzRoDoRzA"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="48"></a>

## License

[MIT](LICENSE), nathan71370 and Random contributors.
