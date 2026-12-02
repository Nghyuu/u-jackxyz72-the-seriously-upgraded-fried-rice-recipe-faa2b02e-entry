import * as fs from "node:fs";
import * as path from "node:path";

const RECIPE = `Brown-Butter Miso Fried Rice

Serves 2. Sauce: 2 tbsp miso, 1 tbsp soy sauce, 1 tbsp mirin, 1 tsp honey. Protein: 150 g diced smoked tofu. Veg: 150 g charred sweetcorn, 80 g spring onions. Egg: 2 eggs, beaten. Aromatics: 3 garlic cloves, sliced; 1 tbsp ginger; 2 tbsp chilli-garlic oil.

1. Whisk sauce together.
2. Wok on high heat 1 min, add 1 tbsp oil, fry tofu 3 min, remove.
3. Melt 30 g butter on medium heat 2 min until brown; add garlic and ginger 30 sec.
4. Add 400 g cold rice, toss on high heat 3 min until grains separate and smoke.
5. Stir in sauce and corn, fry 2 min on high heat.
6. Push rice aside, add eggs, scramble 1 min, fold through.
7. Return tofu, add spring onions and chilli oil, toss 30 sec. Serve hot.

Variations: swap tofu for 150 g prawns; or add 100 g kimchi for tang.

Tips: use day-old cold rice so grains stay separate; keep the wok smoking hot and uncrowded so rice fries, not steams; spread rice thin and leave untouched 30 sec for smoky char.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}
fs.mkdirSync(outDir, { recursive: true });
const outPath = path.join(outDir, "entry.txt");
fs.writeFileSync(outPath, RECIPE, "utf8");
try {
  fs.chmodSync(outPath, 0o644);
} catch {
  // chmod is best-effort; the file is already written
}
