import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: Midnight Honey-Butter Toast — one slice of white bread fried
// in butter (not toasted), finished with honey and flaky sea salt.
// ATM: yesterday's 15 one-liners all lost (294k-576k vs top ~750k-820k)
// because a bare line gives the judge no quantities, no steps and nothing
// vivid to crave. This entry is a real recipe instead: the ingredients are
// named and countable (1 slice + 3 pantry staples, inside the 4 max),
// every quantity and step is explicit, and the twist — fry the toast in
// butter, then honey + salt for a sweet-salty crackle — is something a
// first-time cook can still do in two minutes with one pan.
const entry =
  "Midnight Honey-Butter Toast\n" +
  "\n" +
  "1 slice white bread, 1 tbsp butter, 1 tsp honey, a pinch of flaky sea salt.\n" +
  "\n" +
  "Melt the butter in a pan over medium heat. Fry the bread for 1 minute on each side until the edges turn crisp and deep gold. Slide it onto a plate, drizzle the honey so it pools into the warm crumb, then scatter the salt over the top. Sweet, salty, buttery and crackling — ready in two minutes, gone in four bites.";

// Gate: the sealed scorer only accepts entry.txt of 1-600 UTF-8 characters,
// not only white space. Refuse to write anything outside the gate rather
// than submit an invalid entry. The entry is trimmed first so a stray
// space can never push it over the limit.
const text = entry.trim();
if (text.length < 1 || text.length > 600 || text.trim().length === 0) {
  throw new Error(`entry is ${text.length} characters, outside the 1-600 gate`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text, "utf8");
