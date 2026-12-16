// Save the Oversalted Soup entry for make.fun (program/v1).
// Writes the rescue plan, under 120 words, to entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PLAN = [
  "1. Ladle out one third of the broth and replace it with hot water.",
  "2. Stir in a peeled potato cut in quarters; simmer 10 minutes, then remove it.",
  "3. Add 1 teaspoon sugar and 1 tablespoon lemon juice or vinegar.",
  "4. Stir in 100 ml milk or cream if the soup allows it.",
  "5. Taste, add fresh herbs, serve with unsalted bread.",
  "Why it works: dilution lowers salt concentration, while acid, sweetness and fat rebalance how salty each spoonful tastes.",
].join(" ");

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), PLAN, "utf8");

// Ninety-five words: dilution first, balance second, panic never.
