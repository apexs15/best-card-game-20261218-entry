// render.js — the volcanic tide table: both hands, HP bars, intent, combo and relic panels.
import { SUITS, RELICS } from "./cards.js";
const esc = (s) => String(s).replace(/[&<>"]/g, "");
export function cardHtml(card, index, energy) {
  const suit = SUITS[card.suit];
  const off = card.cost > energy ? " disabled" : "";
  return `<article class="card ${card.suit}${off}" tabindex="0" data-play="${index}" style="animation-delay:${index * 70}ms" title="Play ${esc(card.name)}">
    <div class="cost">${card.cost}</div><div class="key">${index + 1}</div>
    <div class="suit">${suit.icon} ${suit.label}</div><div class="art">${card.art}</div>
    <div class="cname">${esc(card.name)}</div>
    <div class="stats"><span class="atk">⚔️${card.atk}<small>ATTACK</small></span>
    <span class="def">🛡️${card.def}<small>SHIELD</small></span>
    <span class="heal">💚${card.heal}<small>HEAL</small></span></div></article>`;
}
function fighterHtml(who, avatar, name, side) {
  const pct = Math.round((who.hp / who.maxHp) * 100);
  return `<section class="fighter"><div class="avatar">${avatar}</div>
    <div class="name">${name}</div>
    <div class="hpbar"><div class="hpfill ${side}" style="width:${pct}%"></div>
    <div class="hptext">❤️ ${who.hp} / ${who.maxHp} HP</div></div>
    <div class="shield">🛡️ ${who.shield}</div></section>`;
}
function sidePanels(state) {
  const intent = state.intent;
  const chainIcons = state.played.map((card) => SUITS[card.suit].icon).join(" ➜ ") || "— play a card —";
  const left = `<div>
    <section class="panel intent"><h2>👁️ Opponent Intent</h2>
      <p class="big">${intent.icon} ${intent.name}</p>
      <p><b>${intent.kind === "attack" ? `⚔️ ${intent.amount} damage next` : intent.kind === "shield" ? `🛡️ +${intent.amount} shield next` : `💚 heals ${intent.amount} next`}</b></p>
      <p>${intent.counter}</p></section>
    <section class="panel quest" style="margin-top:12px"><h2>🗺️ Quest</h2><ul>
      <li>🏆 Defeat the Keeper (HP ${state.foe.hp})</li>
      <li>🌈 Land a 3-suit TRIAD combo</li>
      <li>🔥 Chain 3 Ember cards</li></ul></section></div>`;
  const right = `<div>
    <section class="panel combo"><h2>⛓️ Combo Chain</h2>
      <p class="chain">${chainIcons}</p>
      <p><b>Chain x${Math.max(state.chain, 0)}</b> — same suit again: <b>+${state.chain * 2} bonus DMG</b></p>
      <p>🔥➜🔥 chain &nbsp; 🔥+🌊+🍃 = 🌈 TRIAD +5</p></section>
    <section class="panel" style="margin-top:12px"><h2>🎒 Relic Inventory</h2><ul>
      ${RELICS.map((r) => `<li>${r.icon} <b>${r.name}</b><br>${r.text}</li>`).join("")}</ul></section>
    <section class="panel log" style="margin-top:12px"><h2>📜 Battle Log</h2>
      ${state.log.slice(0, 3).map((line) => `<div>${esc(line)}</div>`).join("")}</section></div>`;
  return { left, right };
}
export function renderBattle(root, state) {
  const { left, right } = sidePanels(state);
  const backs = Array.from({ length: state.foeHand }, (_, i) =>
    `<div class="back" style="animation-delay:${i * 60}ms">🌀</div>`).join("");
  const gems = "◆".repeat(state.energy) + "◇".repeat(Math.max(0, state.maxEnergy - state.energy));
  root.innerHTML = `
  <header><h1>🌋 TIDEBOUND RELICS <small>27 CARDS • 3 SUITS • COMBO CHAINS</small></h1>
    <div class="hud">🏆 SCORE ${state.score} &nbsp;•&nbsp; ROUND ${state.round} &nbsp;•&nbsp; 🃏 DECK ${state.deck.length}</div></header>
  <main>${left}
    <section class="center">
      ${fighterHtml(state.foe, "🧌", "KEEPER OF THE CALDERA", "foe")}
      <div class="backs" aria-label="Opponent hand">${backs}</div>
      <div class="arena"><div class="vs">VS</div><div class="msg snap">${esc(state.message)}</div>
        <div><div class="energy" title="Energy">⚡ ${gems} ${state.energy}/${state.maxEnergy}</div>
        <button data-end="1">END TURN ⏭️</button><div style="font-size:13px;font-weight:bold">Keys 1–5 play • Space ends</div></div></div>
      ${fighterHtml(state.player, "🦸", "YOU — RELIC DUELIST", "player")}
      <div class="hand">${state.hand.map((card, i) => cardHtml(card, i, state.energy)).join("")}</div>
    </section>${right}</main>`;
}
export function renderOverlay(root, state) {
  renderBattle(root, state);
  const win = state.screen === "win", title = state.screen === "title";
  const heading = title ? "🌋 TIDEBOUND<br>RELICS" : win ? "🏆 VICTORY!" : "💀 DEFEATED";
  const text = title
    ? "Duel the Keeper of the Caldera on a volcanic archipelago. Chain 🔥 Ember, 🌊 Tide and 🍃 Grove relic cards — read his intent, counter it, and land the TRIAD combo!"
    : win ? `The caldera cools and the relics are yours! Final score ${state.score} in ${state.round} rounds.`
    : `The tide takes your relics… this time. Score ${state.score} — chain suits and shield before his big intent lands.`;
  const rules = title ? `<div class="rules"><div>🃏 27 cards, 5-card hand<br>⚡ 3 energy every turn</div>
    <div>⛓️ Same suit = chain bonus<br>🌈 3 suits = TRIAD +5 DMG</div>
    <div>👁️ Intent is telegraphed<br>⌨️ Keys 1–5 + Space, or click</div></div>` : "";
  root.insertAdjacentHTML("beforeend", `<section class="overlay ${state.screen === "loss" ? "loss" : ""}">
    <h2>${heading}</h2><p>${text}</p>${rules}
    <button data-start="1">${title ? "⚔️ START THE DUEL" : "↻ PLAY AGAIN"}</button></section>`);
}
