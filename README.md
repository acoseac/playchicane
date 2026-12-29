# playchicane.com

The public website for **Chicane: Racing Manager**, an iOS racing-team management game. The game
lives in a separate repository; this one is the site, the privacy policy, the support page, the
strategy guides and the press kit.

Next.js on Vercel. **Pushing to `main` deploys to production** at
[playchicane.com](https://playchicane.com).

## Run it

```
npm install
npm run dev          # http://localhost:3000
npm run build        # prerender everything
```

No database, no API route, no environment variables and no script of our own on any page.

## Where things are

| Path | What |
|---|---|
| `app/page.tsx` | Home |
| `app/how-it-plays/` | A race weekend, step by step |
| `app/circuits/` | The eighteen circuits, from `lib/circuits.json` |
| `app/teams/` | The eleven teams, from `lib/teams.json` |
| `app/guides/` | Strategy guides. The list is `lib/guides.ts`; the frame is `components/GuidePage.tsx` |
| `app/offline-racing-manager/` | The page for people searching for a game that needs no internet |
| `app/support/`, `app/privacy/` | The words are in `lib/help.ts` and **match the app** (`Chicane/Help/HelpText.swift`). Change both. |
| `app/press/` | Press kit |
| `app/og-template/` | The social card. Not linked, `noindex`, not in the sitemap. |
| `lib/site.ts` | The facts the site repeats. **`appStoreURL` turns every button into a download button on release day.** |
| `app/globals.css` | The palette is the app's `Tokens.swift`. Don't invent colours here. |

The online series (`/series/`) was removed: it is not in version 1 of the game. Its addresses lead
home through a temporary redirect in `next.config.ts`, and its pages are in git history.

## Adding a guide

1. Add it to `lib/guides.ts`. That puts it on the home page, in the footer, in the list and in the sitemap.
2. Write `app/guides/<slug>/page.tsx` with `GuidePage`. The short answer comes first.

## The film

`public/film/chicane.mp4` is 1.1 being played in an iPhone 17 Pro simulator: 33 seconds, no sound, about
4 MB. `chicane.webp` is its first picture. `components/Film.tsx` plays it only in view, and never by itself for
a reader who asked for less motion or less data. It is on
"How it plays" and in the press kit.

## The call and the clips

`components/YourCall.tsx` is one race in the game, recorded from the same lap with each answer. The clock is the
one in the recording. When it runs out the car comes in, because the stop was in the plan and the game's button says "If you wait".
`components/Moments.tsx` is three more races. What is said about all of them is in `lib/clips.ts`: every place and lap there is in the
recordings or was read from the same race played to the end, so after a new recording write it again. The two invisible buttons over
the phone sit on the ones in the picture (`.call-tap` in `app/chrome.css`).

## Screenshots

`raw-screenshots/` holds unretouched captures from an iPhone 18 Pro simulator running a made-up
team. `python3 tools/prep-screenshots.py` makes the web versions.

**Look at the capture before writing its caption.** A race moves on between deciding to take a
picture and taking it.

## The social card

`public/og.png` is a picture of `/og-template/`. Build first, then `npm run start`, then:

```
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu \
  --hide-scrollbars --window-size=1200,630 --virtual-time-budget=10000 \
  --screenshot=public/og.png http://localhost:3000/og-template/
```

## Claims on this site are checked

Everything the site says about the game can be seen in the game or in a screenshot here. The game is free
(owner, 27 December 2026). Promised: no ads (owner, 25 December 2026), and nothing you
can buy will ever make a car faster, which is settled in the game's ADR 0004.

No real racing series, team, driver or circuit is named anywhere, and neither is any other game.

## Circuit pages

The numbers in `lib/circuits.json` come from the game. After a change to a circuit there, run
`python3 tools/circuits.py ~/dev/motorsport` and read `lib/circuit-words.ts` again: its sentences quote them.

## Team pages

`node tools/teams.mjs ~/dev/motorsport` makes `lib/teams.json`, the workshops, badges, portraits and share pictures from the game, with one
real story from each team's newspaper. It stops if the game no longer prints that story. Our own sentences are in `lib/team-words.ts`:
read them again after a run. Each paper has a good Sunday and a bad one; the outcome of the story decides its mark, as in the game.
`node tools/cars.mjs` makes the cars from screenshots of the game: how to take them is in the file.

## The way to the App Store

`components/StoreBar.tsx` shows once the page's own button has scrolled away, and not on the support, privacy and press pages.
It stores nothing. On a computer it is `public/art/app-store-qr.svg`, which holds the address in `lib/site.ts`: make both again together.
