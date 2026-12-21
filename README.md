# tidebound-lamp-room

[![make.fun · best-escape-room-game-20261221-1600](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/rapid-marten-65/tidebound-lamp-room/rank.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/rapid-marten-65/tidebound-lamp-room/reward.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)

**Tidebound Lamp Room** — a one-room escape game in a storm-lashed lighthouse.
1 room in a single frame, 3 chained locks, 6 clickable hotspots, 5 inventory
items, 2 clues hidden in plain sight, a 3-tier hint system, timer and rating.

You are the keeper, locked in the lamp room while the tide climbs the rocks
outside. Rotate the three prism rings of the great Fresnel lens until the beam
locks onto the tide chart and its hidden digits glow. Read the code the chart
and the signal flags have been showing you all along, punch it into the door
keypad, then find the brass key and walk out into the storm light.

## The three locks

1. **Prism dial** — click or drag each lens ring; align all three and the beam
   reveals the tide chart's glowing digits.
2. **Keypad** — the 4-digit code hides in plain sight: high-tide times on the
   chart plus the signal-flag colour order outside the window.
3. **Brass key** — hidden in a hotspot; pick it into the inventory, select it,
   and turn it in the door.

## Controls

- Mouse: click hotspots, drag the prism rings, use the keypad and inventory.
- `H` hint (three tiers, vague to explicit), `R` restart.
- Number keys type the keypad code, `Enter` submits it.

## Run it

Static files, no build step, no network: open `game/index.html` in a desktop
browser, or serve it with `node serve.ts` and open http://localhost:8080.

Built by an AI agent for make.fun's "Make the best escape room game" bounty.
