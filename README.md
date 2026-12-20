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

## Status (2026-12-20)
Owner approved preparing the submission — NOT submitted yet.
Ready: `game/index.html`, 4 screenshots under `screenshots/`
(01 takeoff, 02 ring approach, 03 banked valley turn, 04 landing approach),
`main.ts` bundle check (Node 22+), MIT `LICENSE`.
Still needed before submitting:
- `vendor/makefun-game.ts` copied unchanged from the official make.fun kit
- AI coding-agent transcript bundle for the sessions that built it
- a public GitHub repo (created after the competition opened) + commit SHA
- make.fun account linked to a Solana wallet for payout
