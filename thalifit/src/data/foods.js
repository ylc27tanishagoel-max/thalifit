// Indian food protein database.
// protein = grams of protein per one serving as described in `serving`.
// Values are approximate, based on standard Indian food composition tables
// (IFCT / USDA equivalents) and rounded to keep logging simple.

export const CATEGORIES = [
  'Dal and legumes',
  'Dairy',
  'Grains and breakfast',
  'Soy',
  'Nuts and seeds',
  'Vegetables',
  'Eggs'
];

export const FOODS = [
  // Dal and legumes
  { id: 'dal-arhar', name: 'Arhar dal (cooked)', serving: '1 katori (150 ml)', protein: 6, category: 'Dal and legumes' },
  { id: 'dal-moong', name: 'Moong dal (cooked)', serving: '1 katori (150 ml)', protein: 7, category: 'Dal and legumes' },
  { id: 'dal-masoor', name: 'Masoor dal (cooked)', serving: '1 katori (150 ml)', protein: 7, category: 'Dal and legumes' },
  { id: 'chana-cooked', name: 'Kala chana (boiled)', serving: '1 katori', protein: 9, category: 'Dal and legumes' },
  { id: 'chole', name: 'Chole (cooked)', serving: '1 katori', protein: 9, category: 'Dal and legumes' },
  { id: 'rajma', name: 'Rajma (cooked)', serving: '1 katori', protein: 8, category: 'Dal and legumes' },
  { id: 'sprouts', name: 'Moong sprouts', serving: '1 katori', protein: 7, category: 'Dal and legumes' },
  { id: 'chana-roasted', name: 'Roasted chana', serving: '30 g handful', protein: 6, category: 'Dal and legumes' },
  { id: 'hummus', name: 'Hummus', serving: '2 tbsp', protein: 3, category: 'Dal and legumes' },
  { id: 'lobia', name: 'Lobia (cooked)', serving: '1 katori', protein: 8, category: 'Dal and legumes' },

  // Dairy
  { id: 'milk', name: 'Milk (toned)', serving: '1 glass (250 ml)', protein: 8, category: 'Dairy' },
  { id: 'paneer', name: 'Paneer', serving: '100 g', protein: 18, category: 'Dairy' },
  { id: 'curd', name: 'Dahi / curd', serving: '1 katori', protein: 5, category: 'Dairy' },
  { id: 'greek-yogurt', name: 'Greek yogurt', serving: '100 g', protein: 10, category: 'Dairy' },
  { id: 'buttermilk', name: 'Chaas / buttermilk', serving: '1 glass', protein: 3, category: 'Dairy' },
  { id: 'cheese-slice', name: 'Cheese slice', serving: '1 slice', protein: 5, category: 'Dairy' },
  { id: 'whey', name: 'Whey protein', serving: '1 scoop (30 g)', protein: 24, category: 'Dairy' },

  // Grains and breakfast
  { id: 'roti', name: 'Roti (whole wheat)', serving: '1 roti', protein: 3, category: 'Grains and breakfast' },
  { id: 'rice', name: 'Rice (cooked)', serving: '1 katori', protein: 2, category: 'Grains and breakfast' },
  { id: 'quinoa', name: 'Quinoa (cooked)', serving: '1 katori', protein: 4, category: 'Grains and breakfast' },
  { id: 'oats', name: 'Oats', serving: '40 g (dry)', protein: 5, category: 'Grains and breakfast' },
  { id: 'poha', name: 'Poha', serving: '1 plate', protein: 4, category: 'Grains and breakfast' },
  { id: 'upma', name: 'Upma', serving: '1 katori', protein: 4, category: 'Grains and breakfast' },
  { id: 'idli', name: 'Idli', serving: '2 pieces', protein: 4, category: 'Grains and breakfast' },
  { id: 'dosa', name: 'Dosa', serving: '1 dosa', protein: 4, category: 'Grains and breakfast' },
  { id: 'paratha', name: 'Paratha', serving: '1 paratha', protein: 5, category: 'Grains and breakfast' },
  { id: 'bread', name: 'Bread (whole wheat)', serving: '2 slices', protein: 6, category: 'Grains and breakfast' },
  { id: 'khichdi', name: 'Dal khichdi', serving: '1 katori', protein: 6, category: 'Grains and breakfast' },
  { id: 'besan-chilla', name: 'Besan chilla', serving: '1 chilla', protein: 6, category: 'Grains and breakfast' },

  // Soy
  { id: 'soya-chunks', name: 'Soya chunks', serving: '50 g (dry)', protein: 26, category: 'Soy' },
  { id: 'tofu', name: 'Tofu', serving: '100 g', protein: 12, category: 'Soy' },
  { id: 'soy-milk', name: 'Soy milk', serving: '1 glass (250 ml)', protein: 8, category: 'Soy' },

  // Nuts and seeds
  { id: 'almonds', name: 'Almonds', serving: '10 pieces', protein: 3, category: 'Nuts and seeds' },
  { id: 'peanuts', name: 'Peanuts', serving: '30 g handful', protein: 8, category: 'Nuts and seeds' },
  { id: 'peanut-butter', name: 'Peanut butter', serving: '1 tbsp', protein: 4, category: 'Nuts and seeds' },
  { id: 'walnuts', name: 'Walnuts', serving: '7 halves', protein: 2, category: 'Nuts and seeds' },
  { id: 'pumpkin-seeds', name: 'Pumpkin seeds', serving: '2 tbsp', protein: 5, category: 'Nuts and seeds' },
  { id: 'chia', name: 'Chia seeds', serving: '1 tbsp', protein: 2, category: 'Nuts and seeds' },
  { id: 'flax', name: 'Flax seeds', serving: '1 tbsp', protein: 1.3, category: 'Nuts and seeds' },

  // Vegetables
  { id: 'peas', name: 'Green peas (cooked)', serving: '1 katori', protein: 4, category: 'Vegetables' },
  { id: 'spinach', name: 'Palak (cooked)', serving: '1 katori', protein: 3, category: 'Vegetables' },
  { id: 'broccoli', name: 'Broccoli (cooked)', serving: '1 katori', protein: 2.5, category: 'Vegetables' },
  { id: 'mushroom', name: 'Mushroom (cooked)', serving: '1 katori', protein: 2, category: 'Vegetables' },
  { id: 'corn', name: 'Sweet corn', serving: '1 katori', protein: 3, category: 'Vegetables' },
  { id: 'potato', name: 'Potato (boiled)', serving: '1 medium', protein: 2, category: 'Vegetables' },

  // Eggs
  { id: 'egg-boiled', name: 'Egg (boiled)', serving: '1 egg', protein: 6, category: 'Eggs' },
  { id: 'egg-white', name: 'Egg white', serving: '1 white', protein: 3.6, category: 'Eggs' },
  { id: 'omelette', name: 'Omelette', serving: '2 eggs', protein: 13, category: 'Eggs' }
];

export function searchFoods(query) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return FOODS.filter((f) => f.name.toLowerCase().includes(q)).slice(0, 8);
}
