# Website Clone Kit

Clone of the Astuas Cartas falam funnel.

## Routes

- `/` — O Código da Prosperidade sales page
- `/tiragem` — Consulta com a Sensitiva (video quiz + 3-card picker)
- `/consulta` — A Tua Leitura · A Sensitiva (WhatsApp-style chat, offer, checkout CTA)

Quiz answers are stored in `sessionStorage`/`localStorage` (`q1`…`q5`) and reused on `/consulta`. Query parameters are preserved across the funnel.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/c7ac3865-bfe5-48bd-846c-c5ddf0bb73ed).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
