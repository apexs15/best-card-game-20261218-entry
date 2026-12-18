// cards.js — the 27-card deck: 3 suits (Ember, Tide, Grove) x 9 relic cards each.
export const SUITS = {
  ember: { label: "Ember", icon: "🔥", color: "red", beats: "grove" },
  tide: { label: "Tide", icon: "🌊", color: "blue", beats: "ember" },
  grove: { label: "Grove", icon: "🍃", color: "green", beats: "tide" },
};
const c = (name, suit, cost, atk, def, heal, art) => ({ name, suit, cost, atk, def, heal, art });
export const DECK = [
  c("Cinder Imp", "ember", 1, 4, 0, 0, "👹"), c("Lava Hound", "ember", 1, 5, 1, 0, "🐺"),
  c("Ash Phoenix", "ember", 2, 7, 0, 2, "🦅"), c("Magma Golem", "ember", 2, 6, 4, 0, "🗿"),
  c("Volcano Heart", "ember", 3, 10, 2, 0, "🌋"), c("Spark Djinn", "ember", 1, 3, 0, 3, "🧞"),
  c("Ember Kraken", "ember", 3, 9, 3, 0, "🐙"), c("Coal Sprite", "ember", 0, 2, 1, 0, "✨"),
  c("Dragon Relic", "ember", 3, 11, 0, 0, "🐉"),
  c("Wave Serpent", "tide", 1, 4, 2, 0, "🐍"), c("Tide Turtle", "tide", 1, 2, 6, 1, "🐢"),
  c("Storm Manta", "tide", 2, 7, 2, 0, "🦈"), c("Pearl Oracle", "tide", 2, 3, 2, 5, "🔮"),
  c("Tsunami Idol", "tide", 3, 10, 3, 2, "🗽"), c("Bubble Crab", "tide", 0, 2, 3, 0, "🦀"),
  c("Moon Jelly", "tide", 1, 3, 1, 4, "🪼"), c("Deep Leviathan", "tide", 3, 9, 5, 0, "🐋"),
  c("Rain Shaman", "tide", 2, 5, 0, 6, "🧙"),
  c("Thorn Dryad", "grove", 1, 4, 2, 2, "🧚"), c("Moss Bear", "grove", 2, 6, 5, 0, "🐻"),
  c("Bloom Stag", "grove", 2, 5, 2, 5, "🦌"), c("Root Titan", "grove", 3, 8, 7, 0, "🌳"),
  c("Venom Bloom", "grove", 1, 6, 0, 0, "🌺"), c("Seed Sprite", "grove", 0, 1, 1, 3, "🌱"),
  c("Canopy Owl", "grove", 1, 4, 3, 1, "🦉"), c("Jungle Jaguar", "grove", 2, 8, 1, 0, "🐆"),
  c("World Tree", "grove", 3, 6, 4, 8, "🌲"),
];
export const RELICS = [
  { icon: "🪨", name: "Basalt Charm", text: "+2 shield each round" },
  { icon: "🐚", name: "Tide Shell", text: "Tide cards heal +1" },
  { icon: "🔆", name: "Sun Ember", text: "Ember chains deal +1" },
];
export function shuffledDeck(rng = Math.random) {
  const deck = DECK.map((card, id) => ({ ...card, id }));
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}
export function cardByName(name) {
  const found = DECK.find((card) => card.name === name);
  return { ...found, id: DECK.indexOf(found) };
}
