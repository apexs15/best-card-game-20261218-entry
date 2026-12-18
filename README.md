# 🌋 Tidebound Relics — 27 Cards, 3 Suits, Combo Chains

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/apexs15/best-card-game-20261218-entry/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/apexs15/best-card-game-20261218-entry/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

Entry for the make.fun bounty **Make the best card game**:
https://make.fun/bounty/best-card-game-20261218-0000

Duel the Keeper of the Caldera on a volcanic archipelago. You and the Keeper
start at 30 HP with a 5-card hand and 3 energy per turn. Play 🔥 Ember,
🌊 Tide and 🍃 Grove relic cards (27 in the deck, each with a readable cost,
attack, shield and heal), chain the same suit for bonus damage, or play all
three suits in one turn for the 🌈 TRIAD combo. The Keeper's next move is
always telegraphed in the Opponent Intent panel — read it and counter it.

- Mouse: click a card, click END TURN. Keyboard: `1`–`5` play, `Space` ends turn.
- Relic inventory, quest tracker, combo chain and battle log stay on the table.
- Cards slide, flip and snap; sounds are a tiny WebAudio synth. No network, no build step.

## Run

Serve `game/` with any static HTTP server and open `game/index.html`, or hand
the entry in with Node 22:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Source layout: `game/src/cards.js` (deck), `battle.js` (rules/combos),
`ai.js` (Keeper intent), `render.js` (table/HUD), `audio.js` (synth),
`main.js` (input/turn flow).
