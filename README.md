# Ember Valley Run

A complete, original, offline desktop-browser flight game made for the make.fun
bounty "Make the best flight game" (best-flight-game-20261219-1200).

## Play
Open `game/index.html` in a desktop browser. No network requests, no build step.

- ← → / A D — bank and turn (mouse also steers)
- ↑ ↓ / W S — pitch
- Shift / Ctrl — throttle up / down
- Space — boost (limited, recharges)
- R — reset · M — sound on/off

## Game
Golden-hour chase view over a green valley with hills, trees and clouds.
Thread 8 golden rings in order (HUD shows altitude, airspeed, heading,
throttle and vertical speed; compass strip and attitude indicator included),
then land smoothly back on the runway. Score = rings + landing bonus − time.

## Hand-in
`node main.ts` (Node 22+) copies `game/` and `screenshots/` to `/output`
(or `$MAKEFUN_OUTPUT_DIR`) and writes `dossier.json` with the vendored
make.fun library in `vendor/makefun-game.ts` (copied unchanged from the
official kit). MIT `LICENSE`.
