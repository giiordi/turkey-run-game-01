# GOBBLE! — The Great Dinner Break

[![make.fun · turkey-run-game-01](https://make.fun/badge/turkey-run-game-01.svg)](https://make.fun/bounty/turkey-run-game-01)
[![rank](https://make.fun/badge/turkey-run-game-01/giiordi/turkey-run-game-01/rank.svg)](https://make.fun/bounty/turkey-run-game-01/leaderboard)
[![reward](https://make.fun/badge/turkey-run-game-01/giiordi/turkey-run-game-01/reward.svg)](https://make.fun/bounty/turkey-run-game-01)

Dinner is cancelled. You are a turkey with a stolen napkin, a corn habit, and an extremely motivated farmer behind you. Escape 1,000 metres through the autumn farmyard, the Thanksgiving kitchen, and the moonlit last fence.

Change lanes to dodge hot ovens, leap carving knives and hay bales, chain corn pickups for points, and spend your corn-fuelled Turbo Gobble to smash through low obstacles. Every stumble costs a feather and lets the farmer close in. Three feathers, three stages, one increasingly unlikely dinner guest.

## Play

Serve `game/` with any static server, for example `python3 -m http.server 8080 --directory game`, then open the local page in desktop Chrome. The game uses no network, libraries, fonts, or external assets. All illustration is original Canvas drawing; the soundtrack and feedback are original Web Audio synthesis.

| Action | Keyboard | Mouse |
| --- | --- | --- |
| Start / restart | Enter | Start / restart button |
| Change lane | W / S or Up / Down | Click a lane |
| Jump | Space | JUMP button |
| Turbo Gobble | Shift | DASH button |
| Pause / resume | P or Escape | Pause / resume button |
| Sound | M | Sound button |

Ovens are always solid: go around them. A dash can break hay and deflect a carving knife. Corn refills the dash meter and grows your combo. Personal best is stored locally when storage is available. Losing browser focus pauses the run.

## Hand-in

Node 22.18+ runs `MAKEFUN_OUTPUT_DIR=out node main.ts`, copying the static game and the 3–4 genuine browser captures to `out/` and generating the deterministic competition dossier. `vendor/makefun-game.ts` is the unchanged required kit library. No install or build step is needed.

The source separates escape rules (`escape.mjs`), original drawing (`art.mjs`), screen composition (`screens.mjs`), sound (`sound.mjs`), and input / the animation loop (`play.mjs`).

MIT licensed. Built for the make.fun turkey escape game competition.

Entered on [make.fun](https://make.fun/?ref=v0wjehd6&utm_source=github&utm_medium=readme&utm_campaign=turkey-run-game-01) · referral code **v0wjehd6**.
