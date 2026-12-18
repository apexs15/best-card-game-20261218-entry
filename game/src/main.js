// main.js — input (mouse + keyboard), turn flow, and ?shot= states for screenshots.
import { cardByName } from "./cards.js";
import { newBattle, playCard, startPlayerTurn } from "./battle.js";
import { chooseIntent, resolveIntent } from "./ai.js";
import { renderBattle, renderOverlay } from "./render.js";
import { playSound, unlockAudio } from "./audio.js";
const root = document.getElementById("app");
let state = newBattle();
state.screen = "title";
state.intent = chooseIntent(state);
function show() {
  if (state.screen === "battle") renderBattle(root, state);
  else renderOverlay(root, state);
}
function startGame() {
  state = newBattle();
  state.intent = chooseIntent(state);
  playSound("chain");
  show();
}
function endTurn() {
  if (state.screen !== "battle") return;
  const text = resolveIntent(state);
  playSound(state.screen === "loss" ? "loss" : "hurt");
  if (state.screen === "battle") {
    startPlayerTurn(state);
    state.intent = chooseIntent(state);
    state.message = `${text} Your move!`;
  }
  show();
}
function tryPlay(index) {
  const before = state.chain;
  const card = playCard(state, index);
  if (card) playSound(state.screen === "win" ? "win" : state.chain > before ? "chain" : "snap");
  show();
}
root.addEventListener("click", (event) => {
  unlockAudio();
  const cardEl = event.target.closest("[data-play]");
  if (event.target.closest("[data-start]")) startGame();
  else if (event.target.closest("[data-end]")) endTurn();
  else if (cardEl) tryPlay(Number(cardEl.dataset.play));
});
document.addEventListener("keydown", (event) => {
  if (state.screen !== "battle" && (event.key === "Enter" || event.key === " ")) { startGame(); return; }
  if (event.key >= "1" && event.key <= "5") tryPlay(Number(event.key) - 1);
  if (event.key === " ") { event.preventDefault(); endTurn(); }
});
// Deterministic screenshot states: real game states, set through the same render path.
function shotState(kind) {
  document.body.classList.add("shot");
  state = newBattle();
  state.round = 4; state.score = 1240; state.energy = 3;
  state.player = { hp: 22, maxHp: 30, shield: 6 };
  state.foe = { hp: 17, maxHp: 30, shield: 4 };
  state.hand = ["Volcano Heart", "Tsunami Idol", "Bloom Stag", "Lava Hound", "Pearl Oracle"].map(cardByName);
  state.played = ["Cinder Imp", "Ash Phoenix"].map(cardByName);
  state.chainSuit = "ember"; state.chain = 2; state.suitsPlayed = new Set(["ember"]);
  state.intent = { icon: "🌋", name: "Caldera Eruption", kind: "attack", amount: 11, counter: "Counter: 🌊 Tide + shield, or finish it!" };
  state.message = "🔥 CHAIN x2! Play another Ember for +4 DMG — or 🌊+🍃 for the TRIAD!";
  state.log = ["🔥 Ash Phoenix: 9 dmg, +2 heal.", "🌊 Keeper: Tidal Crush — you take 2.", "🔥 Cinder Imp: 4 dmg."];
  if (kind === "title") state.screen = "title";
  if (kind === "win") { state.screen = "win"; state.foe.hp = 0; state.score = 2380; }
  if (kind === "loss") { state.screen = "loss"; state.player.hp = 0; state.player.shield = 0; }
  show();
}
const shot = new URLSearchParams(location.search).get("shot");
if (shot) shotState(shot); else show();
