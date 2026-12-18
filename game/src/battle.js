// battle.js — duel rules: energy, shields, same-suit chains, triad and relic combos.
import { SUITS, shuffledDeck } from "./cards.js";
export function newBattle() {
  const deck = shuffledDeck();
  return {
    screen: "battle", round: 1, score: 0, energy: 3, maxEnergy: 3,
    player: { hp: 30, maxHp: 30, shield: 0 }, foe: { hp: 30, maxHp: 30, shield: 0 },
    hand: deck.slice(0, 5), deck: deck.slice(5), foeHand: 5, discard: [],
    chainSuit: null, chain: 0, suitsPlayed: new Set(), played: [],
    intent: null, message: "Chain the same suit, or play all 3 suits for a TRIAD!",
    log: ["⚔️ The Keeper of the Caldera accepts your duel."],
  };
}
export function damage(target, amount) {
  const blocked = Math.min(target.shield, amount);
  target.shield -= blocked;
  target.hp = Math.max(0, target.hp - (amount - blocked));
  return amount - blocked;
}
export function comboBonus(state, card) {
  let bonus = 0, label = "";
  if (state.chainSuit === card.suit) {
    bonus = state.chain * 2 + (card.suit === "ember" ? 1 : 0);
    label = `${SUITS[card.suit].icon} CHAIN x${state.chain + 1} +${bonus} DMG!`;
  }
  const suits = new Set([...state.suitsPlayed, card.suit]);
  if (suits.size === 3 && state.suitsPlayed.size === 2) {
    bonus += 5; label = "🌈 TRIAD COMBO +5 DMG + draw a card!";
  }
  return { bonus, label, triad: suits.size === 3 && state.suitsPlayed.size === 2 };
}
export function playCard(state, index) {
  const card = state.hand[index];
  if (!card || state.screen !== "battle") return null;
  if (card.cost > state.energy) { state.message = "⚡ Not enough energy for that card!"; return null; }
  state.energy -= card.cost;
  state.hand.splice(index, 1);
  state.discard.push(card); state.played.push(card);
  const { bonus, label, triad } = comboBonus(state, card);
  const heal = card.heal + (card.suit === "tide" && card.heal > 0 ? 1 : 0);
  const dealt = damage(state.foe, card.atk + bonus);
  state.player.shield += card.def;
  state.player.hp = Math.min(state.player.maxHp, state.player.hp + heal);
  state.chain = state.chainSuit === card.suit ? state.chain + 1 : 1;
  state.chainSuit = card.suit; state.suitsPlayed.add(card.suit);
  state.score += dealt * 10 + bonus * 25;
  if (triad) drawCards(state, 1);
  state.message = label || `${card.art} ${card.name} hits for ${dealt}!`;
  state.log.unshift(`${SUITS[card.suit].icon} ${card.name}: ${dealt} dmg, +${card.def} shield, +${heal} heal.`);
  if (state.foe.hp <= 0) { state.screen = "win"; state.score += 500; }
  return card;
}
export function drawCards(state, n) {
  for (let i = 0; i < n; i++) {
    if (!state.deck.length) { state.deck = shuffledDeck(); state.log.unshift("♻️ Discard reshuffled into a new deck."); }
    if (state.hand.length < 7) state.hand.push(state.deck.pop());
  }
}
export function startPlayerTurn(state) {
  state.round++; state.energy = state.maxEnergy;
  state.chain = 0; state.chainSuit = null; state.suitsPlayed = new Set(); state.played = [];
  state.player.shield += 2;
  drawCards(state, Math.max(0, 5 - state.hand.length));
  state.message = `Round ${state.round} — read the intent, then counter it!`;
}
