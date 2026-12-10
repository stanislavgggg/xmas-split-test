# christmas-wheel

Christmas fortune-wheel landing for the LT / LV / ES Telegram groups (remix of `stanislavgggg/frtnwhls`, which stays untouched).
A single file `index.html` + dependency-free `server.js` (`/health`, everything else serves index.html). Listens on `$PORT`.

Flow: each visitor gets 2 spins per day per geo (spin count saved in localStorage before the animation). Spin 1 ALWAYS stops on a snowflake sector -> short "almost, one more try" window with a "Spin again" button. Spin 2 ALWAYS wins a bonus -> win window: the bonus + "it's waiting in our Telegram group" -> one CTA button that opens the group. No casino links and no full promo codes on the page (codes are masked, the full code lives in the group), same scheme as the Christmas landings (lucky-latvia-xmas / lucky-lithuania-xmas).

## URLs
- `/lt`, `/lv`, `/es` (fallback `#lt`, `#lv`, `#es`); with no geo, LT opens.
- Test mode: `#lt-test`, `#lv-test`, `#es-test` does not read or write the saved state, so every test load starts at spin 1 (lose) then spin 2 (win).

## Edit
`CONFIG` at the top of the `<script>` in index.html:
- `geos.<geo>.tgUrl` - group invite link (LT Lucky Guru, LV Lucky Latvia, ES Suerte Guru)
- `segments` - wheel cells clockwise from the pointer. `weight: 0` = the snowflake cells never win (every spin wins a bonus). Set them back to 10 to bring back "no luck" spins (the lose window texts are in `t`).
- `code` is the already-masked code shown in the win window
- `PIXEL_IDS` - Meta Pixel IDs 2436173403503119 and 2056998484964106 are set. PageView on load, Lead on a CTA click. dataLayer events: win, cta_click.

## Run
`node server.js` -> http://localhost:3000/lt

## Deploy
Railway (gg group), project wheel-landing, service `xmaswheel`, from this repo (main). Domain https://xmaswheel.up.railway.app
