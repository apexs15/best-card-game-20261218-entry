// ai.js — the Keeper's readable intent: telegraphed moves the player can counter.
import { damage } from "./battle.js";
export const INTENTS = [
  { icon: "🔥", name: "Ember Slam", kind: "attack", amount: 7, counter: "Counter: play 🌊 Tide or raise shield" },
  { icon: "🌊", name: "Tidal Crush", kind: "attack", amount: 6, counter: "Counter: play 🍃 Grove or raise shield" },
  { icon: "🍃", name: "Thorn Volley", kind: "attack", amount: 8, counter: "Counter: play 🔥 Ember or raise shield" },
  { icon: "🛡️", name: "Basalt Guard", kind: "shield", amount: 8, counter: "Counter: chain big attacks now" },
  { icon: "💚", name: "Lagoon Renewal", kind: "heal", amount: 6, counter: "Counter: burst damage this turn" },
  { icon: "🌋", name: "Caldera Eruption", kind: "attack", amount: 11, counter: "Counter: shield up or finish it!" },
];
export function chooseIntent(state) {
  if (state.foe.hp <= 9 && state.round % 2 === 0) return INTENTS[4];
  if (state.round >= 6 && state.round % 3 === 0) return INTENTS[5];
  if (state.player.shield >= 8) return INTENTS[3];
  return INTENTS[(state.round * 2 + state.foe.hp) % 4];
}
export function resolveIntent(state) {
  const intent = state.intent || chooseIntent(state);
  let text = "";
  if (intent.kind === "attack") {
    const dealt = damage(state.player, intent.amount);
    text = `${intent.icon} Keeper: ${intent.name} — you take ${dealt}!`;
  } else if (intent.kind === "shield") {
    state.foe.shield += intent.amount;
    text = `${intent.icon} Keeper gains ${intent.amount} shield.`;
  } else {
    state.foe.hp = Math.min(state.foe.maxHp, state.foe.hp + intent.amount);
    text = `${intent.icon} Keeper heals ${intent.amount} HP.`;
  }
  state.log.unshift(text);
  state.foeHand = Math.max(3, Math.min(6, state.foeHand + (state.round % 2 ? -1 : 1)));
  if (state.player.hp <= 0) state.screen = "loss";
  return text;
}
