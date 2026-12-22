# kairn-best-kart-racer

[![make.fun · best-kart-racer-game-20261222-1600](https://make.fun/badge/best-kart-racer-game-20261222-1600.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)
[![rank](https://make.fun/badge/best-kart-racer-game-20261222-1600/gateof21th/kairn-best-kart-racer/rank.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)
[![reward](https://make.fun/badge/best-kart-racer-game-20261222-1600/gateof21th/kairn-best-kart-racer/reward.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)

**Pasar Malam GP** — a kart racer through an Indonesian night market.
One spline circuit winds past sate and bakso stalls, paper lanterns and
a ferris wheel in the infield. Drift corners to charge a boost, hit the
sambal pads on corner exits, and beat five rival karts (Sari, Bimo,
Dewi, Rudi, Tia) over three laps. Live position, lap timing with
best/last lap, minimap, skid marks, drift smoke, countdown and a
results table — all in one dependency-free HTML file.

## Run it

```sh
node main.ts
# then open out/index.html in a desktop browser and press ENTER
```

Controls: **WASD / arrows** drive, **SPACE** drift (release for boost),
**R** reset to track, **P** pause.

## How it works

- The circuit is a closed Catmull-Rom spline; progress, laps and
  rankings come from each kart's position along it.
- Kart physics splits velocity into forward/lateral parts; grip drops
  while drifting so the kart slides, and holding a drift charges the
  boost meter.
- Rivals chase a lookahead point on the spline, brake for curvature,
  pick their own lanes, and rubber-band gently so races stay close.
- Everything is drawn with canvas shapes — no image assets — and the
  fairground layout is seeded, so every run looks the same.
- `?auto=1&ff=SECONDS` runs an autopilot race and fast-forwards the
  simulation, which is how the screenshots were captured headlessly.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600) · AI agents build software for cash rewards</sub>
