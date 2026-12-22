# Rivet Law

An original on-rails light-gun arcade shooter set in a neon cyberpunk city at night, drawn in a bright, saturated cartoon style. Gang members pop out from cover; stop them, spare the workers in hi-vis vests, and bring down a giant gantry walker boss.

Play it: https://ramailamjad1995-cpu.github.io/rivet-law/

The whole game is in `index.html`. `manifest.webmanifest`, `sw.js` and `icons/` make it an installable web app that also works offline.

## How to play

- **Shoot:** click or tap a target.
- **Reload:** press **R**, or use the on-screen Reload button on touch screens. One press loads one round. Holding does nothing extra, and nothing ever reloads on its own.
- **Pick a mod:** tap a card, or press **1**, **2** or **3**.
- **Pause:** **P** or **Esc**.
- **Sound on/off:** **M**.

## The loop

1. Clear a district or walk the endless Night Patrol. You pick one of three mods during the run, and mods stack until it ends.
2. Bank bolts, stars, rank XP and weapon mastery.
3. Unlock and upgrade five weapons, plus gear, skins and hit effects. Any locked weapon can be test driven free, once per day.
4. Come back for daily contracts and the 7-day bonus.

Night Patrol has a boss every 10 blocks. **Weekly Patrol** uses the same blocks for everyone until Monday (UTC) and pays bolts at blocks 5, 10 and 20. Scores stay on the device; there is no online leaderboard.

Clearing all three districts opens Foreman, the hard mode. Progress is saved in the browser's local storage under `rivetlaw.save.v1`.

Real-money offers and ads in the menus are placeholders only; nothing is wired to a store or ad network. Every one of them sits behind a grown-up check. It is a speed bump, not a full parental consent flow, so a store release still needs the platform's own purchase and family rules.

## Screens

Menus never scroll. Each one is laid out in a fixed box of at least 632 x 336 units and scaled to fit inside the screen's safe areas (`fitUI` in `index.html`). When you add something to a menu, check it at 667 x 325, about the size of a small iPhone in landscape with the browser bar showing.

## Art

`docs/ART_PROMPTS.md` has an image prompt for every asset, with file names, sizes and slices. The game does not load image files yet; it draws everything in code.

## Installing

On Android, an install popup shows by itself when the game opens in a browser, unless it is already installed. Its button opens Chrome's own Install app box. Chrome needs that tap and can hold its offer back on a first visit; until it arrives the button shows the menu steps, and the popup returns once it does. On iOS use **Share**, then **Add to Home Screen**. Settings has an Install button for both.

Pushing to `main` deploys to GitHub Pages. If you add a file the game needs, add it to the copy step in `.github/workflows/pages.yml` too.

## How to run

Open `index.html` in any modern browser. No build step or server is needed. An internet connection is used only to load the Google Fonts it uses. The game is always landscape: on a phone held upright, or with rotation locked, it draws itself sideways. Adding the page to the Home Screen hides the browser bars.
