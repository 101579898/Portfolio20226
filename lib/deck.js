// Builds the cards in the Working On pack, and rolls a random "pull".
// The pack holds the projects marked section: "working" in data/site.js, plus Kiwi.
import { projects, profile } from "@/data/site";

function projectCard(p) {
  return {
    id: p.slug,
    kind: "project",
    type: p.type,
    title: p.title,
    year: p.year,
    hue: p.hue,
    image: p.image,
    screen: p.screen,
    rows: [
      ["Role", p.role],
      ["Tools", (p.tools || []).join(" · ")],
    ].filter(([, v]) => v),
    summary: p.summary,
    href: `/work/${p.slug}/`,
    cta: "Open case file →",
  };
}

function bonusCards() {
  return [
    {
      id: "companion",
      kind: "star",
      type: "Companion",
      title: profile.starName,
      year: "★",
      hue: 270,
      rows: [
        ["Type", "Kitten star"],
        ["Move", "Spin attack"],
      ],
      summary: `${profile.starName} lives in the corner of the screen. Tap her and she spins.`,
      href: "/#contact",
      cta: "Say hi to Kiara →",
    },
  ];
}

export function buildDeck() {
  return [...projects.filter((p) => p.section === "working").map(projectCard), ...bonusCards()];
}

// How shiny a card is. Every pack has exactly one "cosmic" card; the rest are random.
export const RARITY_LABEL = { common: "Common", holo: "Holo", star: "Star foil", cosmic: "Cosmic" };

// Returns the deck in a random order with a random finish on each card:
//   [{ id: "cafe-finder", rarity: "holo" }, ...]
// The row opens on its middle card, so there is a card on each side of it; that card is
// always a project, so the first thing anyone sees is real work.
export const startIndex = (n) => Math.floor((n - 1) / 2);
export function rollPull(deck) {
  const ids = deck.map((c) => c.id);
  for (let i = ids.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [ids[i], ids[j]] = [ids[j], ids[i]];
  }
  const first = ids.findIndex((id) => deck.find((c) => c.id === id).kind === "project");
  ids.splice(startIndex(ids.length), 0, ...ids.splice(first, 1));
  const cosmic = Math.floor(Math.random() * ids.length);
  return ids.map((id, i) => {
    if (i === cosmic) return { id, rarity: "cosmic" };
    const r = Math.random();
    return { id, rarity: r < 0.4 ? "common" : r < 0.75 ? "holo" : "star" };
  });
}
