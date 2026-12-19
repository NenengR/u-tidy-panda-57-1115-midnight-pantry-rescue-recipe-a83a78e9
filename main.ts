import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const card = [
  'Midnight Pantry Rescue: Chili Soy Eggs on Rice (serves 1, 6 minutes)',
  'Ingredients: 1 cup cooked rice, 2 eggs, 1 tbsp oil, 1 tbsp soy sauce, 1 tsp sugar, 1 tsp chili flakes, 1 garlic clove minced, 2 tbsp water, spring onion if you have it.',
  'Ratio that matters: soy to sugar to water is 3:1:6, salty, glossy, never harsh.',
  '1. Heat oil on medium-high, fry garlic and chili flakes 20 seconds until fragrant, not brown.',
  '2. Crack in the eggs, leave 30 seconds, then scramble loosely so big soft curds remain.',
  '3. Pour in soy, sugar and water. Toss 20 seconds until the sauce shines and coats the eggs.',
  '4. Spoon over hot rice, top with spring onion, eat straight away.',
  'Pro tip: a cold splash of water in the pan at the end stops the eggs cooking and keeps them silky. No spring onion? A pinch of sesame seeds or crushed peanuts gives the same crunch.',
].join('\n');
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), card + '\n');
