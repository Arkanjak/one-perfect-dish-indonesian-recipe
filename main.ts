import { mkdirSync, writeFileSync } from "node:fs";

const text = `Sate Ayam Madura - serves 4 (20 skewers)
Smoky charred chicken in thick sweet peanut sauce, cut with lime: Madura's stall classic.

Ingredients: 500g chicken thigh, 2cm cubes; 2 tbsp kecap manis; 1 tbsp oil; 1 tsp ground coriander; 1/2 tsp salt; 2 garlic cloves, grated. Sauce: 150g roasted peanuts; 3 red chillies; 2 garlic cloves; 2 tbsp gula merah; 1 tbsp kecap manis; 1/2 tsp salt; 200ml hot water; 1 tsp tamarind juice. Plus 1 sliced shallot, 1 lime wedged, 20 skewers soaked 30 min.

1. Mix chicken with kecap manis, oil, coriander, salt and garlic; marinate 30 min. Thread 5 cubes per skewer, snug.
2. Blend sauce until smooth. Simmer low 5 min, stirring, until glossy, oil beads on top, and it coats a spoon.
3. Grill over high heat 3 min per side, turning once, until edges char and the thickest cube is opaque with clear juices. Brush with kecap manis in the last minute.
4. Spoon warm sauce over, scatter shallot, add lime. Serve at once: smoky, juicy, rich and bright.`;

if (text.length < 1 || text.length > 1000) {
  throw new Error(`entry length ${text.length} outside 1-1000`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
console.log(text.length);
