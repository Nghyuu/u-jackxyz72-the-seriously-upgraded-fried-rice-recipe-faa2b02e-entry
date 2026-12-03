import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

// Where this script lives, worked out from its own module address.
const scriptFolder = fileURLToPath(new URL(".", import.meta.url));
void scriptFolder;

// The caller must tell us where to put the result. No default is used.
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const recipe = `Smoky Gochujang-Honey Chicken Fried Rice

Sauce: 2 tbsp gochujang, 1 tbsp honey, 1 tbsp soy sauce, 1 tsp rice vinegar, 1 tsp sesame oil. Protein: 250 g chicken thigh, diced, 1 tsp soy sauce, 1/2 tsp pepper. Veg: 100 g kimchi, chopped, 100 g charred sweetcorn, 3 spring onions, sliced. Egg: 2 eggs, beaten. Aromatics: 3 garlic cloves, minced, 1 tbsp ginger, grated, 1 tsp chilli flakes.

Heat 1 tbsp oil in a wok on high 1 min. Sear chicken 4 min; remove. Fry garlic, ginger and chilli 30 sec. Scramble eggs 1 min; remove. Fry corn and kimchi 2 min on high. Add 400 g cold day-old rice; toss 3 min until grains separate. Stir in sauce; fry 2 min on high. Return chicken and egg; toss 1 min. Top with spring onions, 1 tsp sesame seeds.

Variations: 250 g prawns, seared 2 min a side; or 200 g smoked tofu, 50 g extra kimchi.

Tips: use cold day-old rice, never fresh; keep the wok smoking hot, cook in batches; spread rice thin, leave 30 sec untouched so it crisps.`;

// Make the destination folder if needed, then drop the recipe in as entry.txt.
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, recipe, "utf8");
try {
  chmodSync(target, 0o644);
} catch {
  // A platform that cannot set permissions still keeps a valid file.
}

