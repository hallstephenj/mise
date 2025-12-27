import {
  createCategory,
  createIngredient,
  createRecipe,
  getCategories
} from '../db/index.js';

console.log('Seeding database...\n');

// ============================================
// Categories
// ============================================
const categories = [
  { name: 'Produce', icon: '🥬' },
  { name: 'Dairy', icon: '🥛' },
  { name: 'Meat & Protein', icon: '🥩' },
  { name: 'Pantry', icon: '🫙' },
  { name: 'Frozen', icon: '🧊' },
  { name: 'Bakery', icon: '🍞' },
  { name: 'Beverages', icon: '🥤' },
  { name: 'Condiments', icon: '🫒' },
  { name: 'Spices', icon: '🧂' },
];

for (const cat of categories) {
  try {
    createCategory(cat.name, cat.icon);
    console.log(`✓ Category: ${cat.name}`);
  } catch (e) {
    // Already exists
  }
}

const cats = getCategories();
const catMap = {};
cats.forEach(c => { catMap[c.name] = c.id; });

// ============================================
// Sample Ingredients
// ============================================
const today = new Date();
const addDays = (days) => {
  const d = new Date(today);
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
};

const ingredients = [
  // Produce
  { name: 'Spinach', category_id: catMap['Produce'], quantity: 1, unit: 'bag', decay_rate: 'fast', expiry_date: addDays(5) },
  { name: 'Carrots', category_id: catMap['Produce'], quantity: 1, unit: 'lb', decay_rate: 'slow', expiry_date: addDays(14) },
  { name: 'Onions', category_id: catMap['Produce'], quantity: 3, unit: 'count', decay_rate: 'slow', expiry_date: addDays(21) },
  { name: 'Garlic', category_id: catMap['Produce'], quantity: 1, unit: 'head', decay_rate: 'slow', expiry_date: addDays(30) },
  { name: 'Tomatoes', category_id: catMap['Produce'], quantity: 4, unit: 'count', decay_rate: 'fast', expiry_date: addDays(5) },
  { name: 'Lemons', category_id: catMap['Produce'], quantity: 3, unit: 'count', decay_rate: 'medium', expiry_date: addDays(14) },
  { name: 'Bell Peppers', category_id: catMap['Produce'], quantity: 2, unit: 'count', decay_rate: 'medium', expiry_date: addDays(7) },

  // Dairy
  { name: 'Whole Milk', category_id: catMap['Dairy'], quantity: 1, unit: 'gallon', decay_rate: 'fast', expiry_date: addDays(7) },
  { name: 'Butter', category_id: catMap['Dairy'], quantity: 1, unit: 'lb', decay_rate: 'medium', expiry_date: addDays(30) },
  { name: 'Eggs', category_id: catMap['Dairy'], quantity: 12, unit: 'count', decay_rate: 'medium', expiry_date: addDays(21) },
  { name: 'Cheddar Cheese', category_id: catMap['Dairy'], quantity: 8, unit: 'oz', decay_rate: 'medium', expiry_date: addDays(30) },
  { name: 'Greek Yogurt', category_id: catMap['Dairy'], quantity: 2, unit: 'cup', decay_rate: 'fast', expiry_date: addDays(10) },
  { name: 'Parmesan', category_id: catMap['Dairy'], quantity: 4, unit: 'oz', decay_rate: 'slow', expiry_date: addDays(60) },

  // Meat & Protein
  { name: 'Chicken Breast', category_id: catMap['Meat & Protein'], quantity: 2, unit: 'lb', decay_rate: 'fast', expiry_date: addDays(3) },
  { name: 'Ground Beef', category_id: catMap['Meat & Protein'], quantity: 1, unit: 'lb', decay_rate: 'fast', expiry_date: addDays(2) },
  { name: 'Bacon', category_id: catMap['Meat & Protein'], quantity: 1, unit: 'pack', decay_rate: 'medium', expiry_date: addDays(14) },

  // Pantry
  { name: 'Olive Oil', category_id: catMap['Pantry'], quantity: 1, unit: 'bottle', decay_rate: 'slow', expiry_date: addDays(365) },
  { name: 'Pasta', category_id: catMap['Pantry'], quantity: 2, unit: 'lb', decay_rate: 'slow', expiry_date: addDays(365) },
  { name: 'Rice', category_id: catMap['Pantry'], quantity: 2, unit: 'lb', decay_rate: 'slow', expiry_date: addDays(365) },
  { name: 'Canned Tomatoes', category_id: catMap['Pantry'], quantity: 3, unit: 'can', decay_rate: 'slow', expiry_date: addDays(365) },
  { name: 'Chicken Broth', category_id: catMap['Pantry'], quantity: 2, unit: 'carton', decay_rate: 'slow', expiry_date: addDays(180) },
  { name: 'Black Beans', category_id: catMap['Pantry'], quantity: 2, unit: 'can', decay_rate: 'slow', expiry_date: addDays(365) },
  { name: 'Flour', category_id: catMap['Pantry'], quantity: 5, unit: 'lb', decay_rate: 'slow', expiry_date: addDays(180) },

  // Frozen
  { name: 'Frozen Peas', category_id: catMap['Frozen'], quantity: 1, unit: 'bag', decay_rate: 'slow', expiry_date: addDays(180) },
  { name: 'Frozen Berries', category_id: catMap['Frozen'], quantity: 1, unit: 'bag', decay_rate: 'slow', expiry_date: addDays(180) },

  // Bakery
  { name: 'Bread', category_id: catMap['Bakery'], quantity: 1, unit: 'loaf', decay_rate: 'fast', expiry_date: addDays(5) },
  { name: 'Tortillas', category_id: catMap['Bakery'], quantity: 1, unit: 'pack', decay_rate: 'medium', expiry_date: addDays(14) },

  // Condiments
  { name: 'Soy Sauce', category_id: catMap['Condiments'], quantity: 1, unit: 'bottle', decay_rate: 'slow', expiry_date: addDays(365) },
  { name: 'Hot Sauce', category_id: catMap['Condiments'], quantity: 1, unit: 'bottle', decay_rate: 'slow', expiry_date: addDays(365) },
  { name: 'Mustard', category_id: catMap['Condiments'], quantity: 1, unit: 'bottle', decay_rate: 'slow', expiry_date: addDays(180) },

  // Spices
  { name: 'Salt', category_id: catMap['Spices'], quantity: 1, unit: 'container', decay_rate: 'slow', expiry_date: addDays(1000) },
  { name: 'Black Pepper', category_id: catMap['Spices'], quantity: 1, unit: 'container', decay_rate: 'slow', expiry_date: addDays(365) },
  { name: 'Cumin', category_id: catMap['Spices'], quantity: 1, unit: 'jar', decay_rate: 'slow', expiry_date: addDays(365) },
  { name: 'Paprika', category_id: catMap['Spices'], quantity: 1, unit: 'jar', decay_rate: 'slow', expiry_date: addDays(365) },
  { name: 'Italian Seasoning', category_id: catMap['Spices'], quantity: 1, unit: 'jar', decay_rate: 'slow', expiry_date: addDays(365) },
];

console.log('\nAdding ingredients...');
for (const ing of ingredients) {
  createIngredient(ing);
  console.log(`✓ ${ing.name}`);
}

// ============================================
// Sample Recipes - 40+ recipes for variety
// ============================================
const recipes = [
  // === PASTA DISHES ===
  {
    title: 'Classic Pasta Carbonara',
    description: 'Creamy Italian pasta with eggs, cheese, and bacon. Ready in 25 minutes.',
    servings: 4,
    prep_time: 10,
    cook_time: 15,
    tags: ['Italian', 'Quick', 'Comfort Food'],
    ingredients: [
      { name: 'Pasta', amount: 1, unit: 'lb', is_key_ingredient: true },
      { name: 'Bacon', amount: 8, unit: 'oz', is_key_ingredient: true },
      { name: 'Eggs', amount: 4, unit: 'count', is_key_ingredient: true },
      { name: 'Parmesan', amount: 1, unit: 'cup', is_key_ingredient: true },
      { name: 'Black Pepper', amount: 1, unit: 'tsp', is_key_ingredient: false },
      { name: 'Garlic', amount: 2, unit: 'cloves', is_key_ingredient: false },
    ],
    instructions: [
      'Bring large pot of salted water to boil. Cook pasta according to package.',
      'While pasta cooks, cut bacon into small pieces and fry until crispy.',
      'Whisk eggs with grated Parmesan and black pepper.',
      'Reserve 1 cup pasta water, then drain pasta.',
      'Toss hot pasta with bacon, remove from heat.',
      'Quickly stir in egg mixture, adding pasta water to achieve creamy consistency.',
      'Serve immediately with extra Parmesan.'
    ]
  },
  {
    title: 'Pasta Aglio e Olio',
    description: 'Simple garlic and olive oil pasta. Classic Italian in 20 minutes.',
    servings: 4,
    prep_time: 5,
    cook_time: 15,
    tags: ['Italian', 'Quick', 'Vegetarian', 'Budget'],
    ingredients: [
      { name: 'Pasta', amount: 1, unit: 'lb', is_key_ingredient: true },
      { name: 'Garlic', amount: 8, unit: 'cloves', is_key_ingredient: true },
      { name: 'Olive Oil', amount: 0.5, unit: 'cup', is_key_ingredient: true },
      { name: 'Parmesan', amount: 0.5, unit: 'cup', is_key_ingredient: false },
      { name: 'Black Pepper', amount: 1, unit: 'tsp', is_key_ingredient: false },
    ],
    instructions: [
      'Cook pasta in salted water until al dente.',
      'Slice garlic thinly. Heat olive oil over medium-low heat.',
      'Add garlic, cook until golden (not brown), 3-4 minutes.',
      'Reserve pasta water, drain pasta.',
      'Toss pasta with garlic oil, adding pasta water as needed.',
      'Top with Parmesan and pepper.'
    ]
  },
  {
    title: 'Creamy Tomato Pasta',
    description: 'Rich and creamy tomato sauce with pasta. Family favorite.',
    servings: 4,
    prep_time: 10,
    cook_time: 20,
    tags: ['Italian', 'Comfort Food', 'Vegetarian'],
    ingredients: [
      { name: 'Pasta', amount: 1, unit: 'lb', is_key_ingredient: true },
      { name: 'Canned Tomatoes', amount: 1, unit: 'can', is_key_ingredient: true },
      { name: 'Butter', amount: 4, unit: 'tbsp', is_key_ingredient: true },
      { name: 'Parmesan', amount: 0.5, unit: 'cup', is_key_ingredient: false },
      { name: 'Garlic', amount: 3, unit: 'cloves', is_key_ingredient: false },
      { name: 'Onions', amount: 0.5, unit: 'count', is_key_ingredient: false },
    ],
    instructions: [
      'Sauté diced onion in butter until soft.',
      'Add garlic, cook 1 minute.',
      'Add tomatoes, simmer 15 minutes.',
      'Meanwhile, cook pasta.',
      'Blend sauce until smooth, return to pan.',
      'Toss with pasta and Parmesan.'
    ]
  },
  {
    title: 'Spinach Parmesan Pasta',
    description: 'Quick weeknight pasta with fresh spinach and Parmesan.',
    servings: 4,
    prep_time: 5,
    cook_time: 15,
    tags: ['Italian', 'Quick', 'Vegetarian', 'Healthy'],
    ingredients: [
      { name: 'Pasta', amount: 1, unit: 'lb', is_key_ingredient: true },
      { name: 'Spinach', amount: 6, unit: 'cups', is_key_ingredient: true },
      { name: 'Parmesan', amount: 1, unit: 'cup', is_key_ingredient: true },
      { name: 'Garlic', amount: 4, unit: 'cloves', is_key_ingredient: false },
      { name: 'Olive Oil', amount: 3, unit: 'tbsp', is_key_ingredient: false },
      { name: 'Butter', amount: 2, unit: 'tbsp', is_key_ingredient: false },
    ],
    instructions: [
      'Cook pasta, reserve 1 cup pasta water.',
      'Sauté garlic in olive oil and butter.',
      'Add spinach, cook until wilted.',
      'Toss with pasta and Parmesan.',
      'Add pasta water for creaminess.'
    ]
  },
  {
    title: 'Bacon Tomato Pasta',
    description: 'Savory bacon and tomato pasta. Ready in 25 minutes.',
    servings: 4,
    prep_time: 10,
    cook_time: 15,
    tags: ['Italian', 'Quick', 'Comfort Food'],
    ingredients: [
      { name: 'Pasta', amount: 1, unit: 'lb', is_key_ingredient: true },
      { name: 'Bacon', amount: 6, unit: 'strips', is_key_ingredient: true },
      { name: 'Tomatoes', amount: 3, unit: 'count', is_key_ingredient: true },
      { name: 'Garlic', amount: 3, unit: 'cloves', is_key_ingredient: false },
      { name: 'Parmesan', amount: 0.5, unit: 'cup', is_key_ingredient: false },
      { name: 'Olive Oil', amount: 2, unit: 'tbsp', is_key_ingredient: false },
    ],
    instructions: [
      'Cook bacon until crispy, set aside.',
      'Sauté garlic in bacon fat.',
      'Add diced tomatoes, cook 5 minutes.',
      'Cook pasta, toss with sauce.',
      'Top with crumbled bacon and Parmesan.'
    ]
  },

  // === CHICKEN DISHES ===
  {
    title: 'Chicken Stir Fry',
    description: 'Quick and healthy chicken with vegetables. High protein, ready in 20 minutes.',
    servings: 4,
    prep_time: 10,
    cook_time: 10,
    tags: ['Asian', 'Quick', 'High-Protein', 'Healthy'],
    ingredients: [
      { name: 'Chicken Breast', amount: 1.5, unit: 'lb', is_key_ingredient: true },
      { name: 'Bell Peppers', amount: 2, unit: 'count', is_key_ingredient: false },
      { name: 'Carrots', amount: 2, unit: 'count', is_key_ingredient: false },
      { name: 'Soy Sauce', amount: 3, unit: 'tbsp', is_key_ingredient: true },
      { name: 'Garlic', amount: 3, unit: 'cloves', is_key_ingredient: false },
      { name: 'Olive Oil', amount: 2, unit: 'tbsp', is_key_ingredient: false },
      { name: 'Rice', amount: 2, unit: 'cups', is_key_ingredient: false },
    ],
    instructions: [
      'Start rice according to package directions.',
      'Cut chicken into bite-sized pieces. Slice vegetables.',
      'Heat oil in large pan or wok over high heat.',
      'Cook chicken until golden, about 5 minutes. Remove.',
      'Add vegetables to pan, stir fry 3 minutes.',
      'Return chicken, add soy sauce and garlic.',
      'Serve over rice.'
    ]
  },
  {
    title: 'Lemon Garlic Chicken',
    description: 'Bright and zesty pan-seared chicken breast.',
    servings: 4,
    prep_time: 10,
    cook_time: 20,
    tags: ['Mediterranean', 'High-Protein', 'Healthy', 'Quick'],
    ingredients: [
      { name: 'Chicken Breast', amount: 1.5, unit: 'lb', is_key_ingredient: true },
      { name: 'Lemons', amount: 2, unit: 'count', is_key_ingredient: true },
      { name: 'Garlic', amount: 6, unit: 'cloves', is_key_ingredient: true },
      { name: 'Butter', amount: 3, unit: 'tbsp', is_key_ingredient: false },
      { name: 'Olive Oil', amount: 2, unit: 'tbsp', is_key_ingredient: false },
      { name: 'Chicken Broth', amount: 0.5, unit: 'cup', is_key_ingredient: false },
    ],
    instructions: [
      'Pound chicken to even thickness.',
      'Season with salt and pepper.',
      'Sear chicken in oil until golden, 5 min per side.',
      'Add garlic, cook 1 minute.',
      'Add lemon juice and broth, simmer 5 minutes.',
      'Finish with butter.'
    ]
  },
  {
    title: 'Chicken and Rice',
    description: 'One-pot comfort food classic. Easy cleanup.',
    servings: 4,
    prep_time: 10,
    cook_time: 35,
    tags: ['One-Pot', 'Comfort Food', 'Family'],
    ingredients: [
      { name: 'Chicken Breast', amount: 1.5, unit: 'lb', is_key_ingredient: true },
      { name: 'Rice', amount: 1.5, unit: 'cups', is_key_ingredient: true },
      { name: 'Chicken Broth', amount: 3, unit: 'cups', is_key_ingredient: true },
      { name: 'Onions', amount: 1, unit: 'count', is_key_ingredient: false },
      { name: 'Garlic', amount: 3, unit: 'cloves', is_key_ingredient: false },
      { name: 'Butter', amount: 2, unit: 'tbsp', is_key_ingredient: false },
    ],
    instructions: [
      'Brown chicken in butter, remove.',
      'Sauté onion and garlic.',
      'Add rice, toast 2 minutes.',
      'Add broth and chicken.',
      'Cover, simmer 25 minutes until rice is done.'
    ]
  },
  {
    title: 'Chicken Fajitas',
    description: 'Sizzling chicken fajitas with peppers. Great for tacos.',
    servings: 4,
    prep_time: 15,
    cook_time: 15,
    tags: ['Mexican', 'Quick', 'High-Protein'],
    ingredients: [
      { name: 'Chicken Breast', amount: 1.5, unit: 'lb', is_key_ingredient: true },
      { name: 'Bell Peppers', amount: 3, unit: 'count', is_key_ingredient: true },
      { name: 'Onions', amount: 1, unit: 'count', is_key_ingredient: false },
      { name: 'Tortillas', amount: 8, unit: 'count', is_key_ingredient: true },
      { name: 'Cumin', amount: 1, unit: 'tsp', is_key_ingredient: false },
      { name: 'Paprika', amount: 1, unit: 'tsp', is_key_ingredient: false },
      { name: 'Olive Oil', amount: 2, unit: 'tbsp', is_key_ingredient: false },
    ],
    instructions: [
      'Slice chicken and vegetables into strips.',
      'Season chicken with cumin and paprika.',
      'Cook chicken in hot oil until done.',
      'Add peppers and onions, cook until tender.',
      'Serve with warm tortillas.'
    ]
  },
  {
    title: 'Creamy Chicken Spinach',
    description: 'Restaurant-quality creamy chicken with spinach.',
    servings: 4,
    prep_time: 10,
    cook_time: 25,
    tags: ['Comfort Food', 'High-Protein', 'Creamy'],
    ingredients: [
      { name: 'Chicken Breast', amount: 1.5, unit: 'lb', is_key_ingredient: true },
      { name: 'Spinach', amount: 4, unit: 'cups', is_key_ingredient: true },
      { name: 'Parmesan', amount: 0.5, unit: 'cup', is_key_ingredient: true },
      { name: 'Garlic', amount: 4, unit: 'cloves', is_key_ingredient: false },
      { name: 'Butter', amount: 3, unit: 'tbsp', is_key_ingredient: false },
      { name: 'Chicken Broth', amount: 0.5, unit: 'cup', is_key_ingredient: false },
    ],
    instructions: [
      'Season and sear chicken until cooked through.',
      'Remove chicken, sauté garlic in butter.',
      'Add broth and spinach, cook until wilted.',
      'Stir in Parmesan until melted.',
      'Return chicken to pan, coat with sauce.'
    ]
  },

  // === EGG DISHES ===
  {
    title: 'Shakshuka',
    description: 'North African eggs poached in spiced tomato sauce. Perfect for breakfast or dinner.',
    servings: 4,
    prep_time: 10,
    cook_time: 20,
    tags: ['Mediterranean', 'Vegetarian', 'One-Pan', 'Breakfast'],
    ingredients: [
      { name: 'Eggs', amount: 6, unit: 'count', is_key_ingredient: true },
      { name: 'Canned Tomatoes', amount: 2, unit: 'can', is_key_ingredient: true },
      { name: 'Onions', amount: 1, unit: 'count', is_key_ingredient: false },
      { name: 'Bell Peppers', amount: 1, unit: 'count', is_key_ingredient: false },
      { name: 'Garlic', amount: 3, unit: 'cloves', is_key_ingredient: false },
      { name: 'Cumin', amount: 1, unit: 'tsp', is_key_ingredient: false },
      { name: 'Paprika', amount: 1, unit: 'tsp', is_key_ingredient: false },
      { name: 'Olive Oil', amount: 2, unit: 'tbsp', is_key_ingredient: false },
    ],
    instructions: [
      'Heat oil in large skillet over medium heat.',
      'Sauté diced onion and pepper until soft, about 5 minutes.',
      'Add garlic, cumin, paprika. Cook 1 minute.',
      'Pour in tomatoes, simmer 10 minutes until thickened.',
      'Make wells in sauce, crack eggs into wells.',
      'Cover and cook until eggs are set, 5-8 minutes.',
      'Serve with crusty bread.'
    ]
  },
  {
    title: 'Classic Scrambled Eggs',
    description: 'Perfectly creamy French-style scrambled eggs.',
    servings: 2,
    prep_time: 2,
    cook_time: 5,
    tags: ['Breakfast', 'Quick', 'Vegetarian'],
    ingredients: [
      { name: 'Eggs', amount: 4, unit: 'count', is_key_ingredient: true },
      { name: 'Butter', amount: 2, unit: 'tbsp', is_key_ingredient: true },
      { name: 'Salt', amount: 0.25, unit: 'tsp', is_key_ingredient: false },
      { name: 'Black Pepper', amount: 0.125, unit: 'tsp', is_key_ingredient: false },
    ],
    instructions: [
      'Whisk eggs with salt.',
      'Melt butter in nonstick pan over low heat.',
      'Add eggs, stir constantly with spatula.',
      'Remove from heat while still slightly wet.',
      'Season with pepper.'
    ]
  },
  {
    title: 'Cheese Omelette',
    description: 'Classic fluffy cheese omelette. Perfect breakfast.',
    servings: 1,
    prep_time: 5,
    cook_time: 5,
    tags: ['Breakfast', 'Quick', 'Vegetarian', 'High-Protein'],
    ingredients: [
      { name: 'Eggs', amount: 3, unit: 'count', is_key_ingredient: true },
      { name: 'Cheddar Cheese', amount: 0.5, unit: 'cup', is_key_ingredient: true },
      { name: 'Butter', amount: 1, unit: 'tbsp', is_key_ingredient: false },
      { name: 'Salt', amount: 0.125, unit: 'tsp', is_key_ingredient: false },
    ],
    instructions: [
      'Beat eggs with salt.',
      'Melt butter in pan over medium heat.',
      'Pour in eggs, let set slightly.',
      'Add cheese to one side.',
      'Fold omelette and slide onto plate.'
    ]
  },
  {
    title: 'Breakfast Burrito',
    description: 'Hearty breakfast wrapped in a tortilla.',
    servings: 2,
    prep_time: 10,
    cook_time: 15,
    tags: ['Breakfast', 'Mexican', 'High-Protein'],
    ingredients: [
      { name: 'Eggs', amount: 4, unit: 'count', is_key_ingredient: true },
      { name: 'Tortillas', amount: 2, unit: 'count', is_key_ingredient: true },
      { name: 'Bacon', amount: 4, unit: 'strips', is_key_ingredient: true },
      { name: 'Cheddar Cheese', amount: 0.5, unit: 'cup', is_key_ingredient: false },
      { name: 'Bell Peppers', amount: 0.5, unit: 'count', is_key_ingredient: false },
      { name: 'Hot Sauce', amount: 1, unit: 'tsp', is_key_ingredient: false },
    ],
    instructions: [
      'Cook bacon until crispy, crumble.',
      'Sauté peppers in bacon fat.',
      'Scramble eggs with peppers.',
      'Warm tortillas, fill with eggs, bacon, cheese.',
      'Roll up and serve with hot sauce.'
    ]
  },
  {
    title: 'Egg Fried Rice',
    description: 'Quick fried rice starring eggs. Ready in 15 minutes.',
    servings: 4,
    prep_time: 5,
    cook_time: 10,
    tags: ['Asian', 'Quick', 'Budget', 'Vegetarian'],
    ingredients: [
      { name: 'Rice', amount: 4, unit: 'cups', is_key_ingredient: true },
      { name: 'Eggs', amount: 3, unit: 'count', is_key_ingredient: true },
      { name: 'Soy Sauce', amount: 3, unit: 'tbsp', is_key_ingredient: true },
      { name: 'Garlic', amount: 2, unit: 'cloves', is_key_ingredient: false },
      { name: 'Olive Oil', amount: 2, unit: 'tbsp', is_key_ingredient: false },
      { name: 'Frozen Peas', amount: 1, unit: 'cup', is_key_ingredient: false },
    ],
    instructions: [
      'Scramble eggs, set aside.',
      'Stir fry peas and garlic.',
      'Add rice, cook 3 minutes.',
      'Add soy sauce and eggs, toss.',
      'Serve immediately.'
    ]
  },

  // === MEXICAN/TEX-MEX ===
  {
    title: 'Quesadillas',
    description: 'Crispy cheese quesadillas. Kid-friendly and ready in 15 minutes.',
    servings: 4,
    prep_time: 5,
    cook_time: 10,
    tags: ['Mexican', 'Quick', 'Kid-Friendly'],
    ingredients: [
      { name: 'Tortillas', amount: 8, unit: 'count', is_key_ingredient: true },
      { name: 'Cheddar Cheese', amount: 2, unit: 'cups', is_key_ingredient: true },
      { name: 'Chicken Breast', amount: 1, unit: 'cup', is_key_ingredient: false },
      { name: 'Bell Peppers', amount: 1, unit: 'count', is_key_ingredient: false },
      { name: 'Butter', amount: 2, unit: 'tbsp', is_key_ingredient: false },
    ],
    instructions: [
      'Heat butter in large skillet over medium heat.',
      'Place tortilla in pan, add cheese and any fillings to half.',
      'Fold tortilla in half, press gently.',
      'Cook until golden, about 2-3 minutes per side.',
      'Cut into wedges and serve with salsa.'
    ]
  },
  {
    title: 'Black Bean Tacos',
    description: 'Vegetarian black bean tacos with all the fixings.',
    servings: 4,
    prep_time: 10,
    cook_time: 10,
    tags: ['Mexican', 'Vegetarian', 'Quick', 'Budget'],
    ingredients: [
      { name: 'Black Beans', amount: 2, unit: 'can', is_key_ingredient: true },
      { name: 'Tortillas', amount: 8, unit: 'count', is_key_ingredient: true },
      { name: 'Cheddar Cheese', amount: 1, unit: 'cup', is_key_ingredient: false },
      { name: 'Onions', amount: 0.5, unit: 'count', is_key_ingredient: false },
      { name: 'Cumin', amount: 1, unit: 'tsp', is_key_ingredient: false },
      { name: 'Hot Sauce', amount: 2, unit: 'tbsp', is_key_ingredient: false },
    ],
    instructions: [
      'Drain and rinse beans.',
      'Sauté onion until soft.',
      'Add beans and cumin, mash slightly.',
      'Warm tortillas.',
      'Fill with beans, top with cheese and hot sauce.'
    ]
  },
  {
    title: 'Beef Tacos',
    description: 'Classic ground beef tacos. Family favorite.',
    servings: 4,
    prep_time: 10,
    cook_time: 15,
    tags: ['Mexican', 'Quick', 'Family', 'Kid-Friendly'],
    ingredients: [
      { name: 'Ground Beef', amount: 1, unit: 'lb', is_key_ingredient: true },
      { name: 'Tortillas', amount: 8, unit: 'count', is_key_ingredient: true },
      { name: 'Cheddar Cheese', amount: 1, unit: 'cup', is_key_ingredient: false },
      { name: 'Onions', amount: 0.5, unit: 'count', is_key_ingredient: false },
      { name: 'Cumin', amount: 1, unit: 'tsp', is_key_ingredient: false },
      { name: 'Paprika', amount: 0.5, unit: 'tsp', is_key_ingredient: false },
      { name: 'Garlic', amount: 2, unit: 'cloves', is_key_ingredient: false },
    ],
    instructions: [
      'Brown beef with onion, drain fat.',
      'Add garlic, cumin, paprika.',
      'Simmer 5 minutes.',
      'Warm tortillas.',
      'Fill and top with cheese.'
    ]
  },
  {
    title: 'Burrito Bowl',
    description: 'Build-your-own burrito bowl. Healthy and filling.',
    servings: 4,
    prep_time: 15,
    cook_time: 20,
    tags: ['Mexican', 'Healthy', 'High-Protein'],
    ingredients: [
      { name: 'Rice', amount: 2, unit: 'cups', is_key_ingredient: true },
      { name: 'Black Beans', amount: 1, unit: 'can', is_key_ingredient: true },
      { name: 'Chicken Breast', amount: 1, unit: 'lb', is_key_ingredient: true },
      { name: 'Bell Peppers', amount: 1, unit: 'count', is_key_ingredient: false },
      { name: 'Cheddar Cheese', amount: 0.5, unit: 'cup', is_key_ingredient: false },
      { name: 'Cumin', amount: 1, unit: 'tsp', is_key_ingredient: false },
    ],
    instructions: [
      'Cook rice.',
      'Season and cook chicken, slice.',
      'Warm beans with cumin.',
      'Build bowls: rice, beans, chicken, peppers.',
      'Top with cheese.'
    ]
  },

  // === SOUPS & STEWS ===
  {
    title: 'Simple Tomato Soup',
    description: 'Comforting homemade tomato soup. Perfect with grilled cheese.',
    servings: 6,
    prep_time: 10,
    cook_time: 30,
    tags: ['Soup', 'Comfort Food', 'Vegetarian'],
    ingredients: [
      { name: 'Canned Tomatoes', amount: 2, unit: 'can', is_key_ingredient: true },
      { name: 'Chicken Broth', amount: 2, unit: 'cups', is_key_ingredient: true },
      { name: 'Onions', amount: 1, unit: 'count', is_key_ingredient: false },
      { name: 'Garlic', amount: 2, unit: 'cloves', is_key_ingredient: false },
      { name: 'Butter', amount: 3, unit: 'tbsp', is_key_ingredient: false },
      { name: 'Italian Seasoning', amount: 1, unit: 'tsp', is_key_ingredient: false },
    ],
    instructions: [
      'Melt butter in large pot over medium heat.',
      'Sauté diced onion until translucent, 5 minutes.',
      'Add garlic and Italian seasoning, cook 1 minute.',
      'Add tomatoes and broth. Bring to simmer.',
      'Cook 20 minutes, stirring occasionally.',
      'Blend until smooth (or leave chunky).',
      'Season with salt and pepper to taste.'
    ]
  },
  {
    title: 'Chicken Soup',
    description: 'Classic chicken soup. Comfort in a bowl.',
    servings: 6,
    prep_time: 15,
    cook_time: 30,
    tags: ['Soup', 'Comfort Food', 'Healthy'],
    ingredients: [
      { name: 'Chicken Breast', amount: 1, unit: 'lb', is_key_ingredient: true },
      { name: 'Chicken Broth', amount: 6, unit: 'cups', is_key_ingredient: true },
      { name: 'Carrots', amount: 3, unit: 'count', is_key_ingredient: false },
      { name: 'Onions', amount: 1, unit: 'count', is_key_ingredient: false },
      { name: 'Garlic', amount: 3, unit: 'cloves', is_key_ingredient: false },
      { name: 'Pasta', amount: 1, unit: 'cup', is_key_ingredient: false },
    ],
    instructions: [
      'Bring broth to boil with chicken.',
      'Simmer until chicken is cooked, 15 minutes.',
      'Remove chicken, shred.',
      'Add carrots, onion, garlic to broth.',
      'Add pasta, cook until tender.',
      'Return chicken to pot.'
    ]
  },
  {
    title: 'Black Bean Soup',
    description: 'Hearty vegetarian black bean soup. High fiber and protein.',
    servings: 4,
    prep_time: 10,
    cook_time: 25,
    tags: ['Soup', 'Vegetarian', 'Healthy', 'Budget'],
    ingredients: [
      { name: 'Black Beans', amount: 2, unit: 'can', is_key_ingredient: true },
      { name: 'Chicken Broth', amount: 2, unit: 'cups', is_key_ingredient: true },
      { name: 'Onions', amount: 1, unit: 'count', is_key_ingredient: false },
      { name: 'Garlic', amount: 3, unit: 'cloves', is_key_ingredient: false },
      { name: 'Cumin', amount: 1, unit: 'tsp', is_key_ingredient: false },
      { name: 'Olive Oil', amount: 2, unit: 'tbsp', is_key_ingredient: false },
    ],
    instructions: [
      'Sauté onion and garlic in oil.',
      'Add cumin, cook 1 minute.',
      'Add beans and broth.',
      'Simmer 20 minutes.',
      'Blend half for creamier texture.'
    ]
  },
  {
    title: 'Vegetable Soup',
    description: 'Loaded vegetable soup. Use whatever veggies you have.',
    servings: 6,
    prep_time: 15,
    cook_time: 30,
    tags: ['Soup', 'Vegetarian', 'Healthy'],
    ingredients: [
      { name: 'Chicken Broth', amount: 6, unit: 'cups', is_key_ingredient: true },
      { name: 'Canned Tomatoes', amount: 1, unit: 'can', is_key_ingredient: true },
      { name: 'Carrots', amount: 2, unit: 'count', is_key_ingredient: false },
      { name: 'Onions', amount: 1, unit: 'count', is_key_ingredient: false },
      { name: 'Spinach', amount: 2, unit: 'cups', is_key_ingredient: false },
      { name: 'Garlic', amount: 3, unit: 'cloves', is_key_ingredient: false },
      { name: 'Italian Seasoning', amount: 1, unit: 'tsp', is_key_ingredient: false },
    ],
    instructions: [
      'Sauté onion, carrots, garlic.',
      'Add broth, tomatoes, seasoning.',
      'Simmer 25 minutes.',
      'Add spinach, cook until wilted.',
      'Season to taste.'
    ]
  },

  // === RICE DISHES ===
  {
    title: 'Fried Rice',
    description: 'Restaurant-style fried rice using leftover rice. Ready in 15 minutes.',
    servings: 4,
    prep_time: 5,
    cook_time: 10,
    tags: ['Asian', 'Quick', 'Use Leftovers'],
    ingredients: [
      { name: 'Rice', amount: 4, unit: 'cups', is_key_ingredient: true },
      { name: 'Eggs', amount: 3, unit: 'count', is_key_ingredient: true },
      { name: 'Frozen Peas', amount: 1, unit: 'cup', is_key_ingredient: false },
      { name: 'Carrots', amount: 2, unit: 'count', is_key_ingredient: false },
      { name: 'Soy Sauce', amount: 3, unit: 'tbsp', is_key_ingredient: true },
      { name: 'Garlic', amount: 2, unit: 'cloves', is_key_ingredient: false },
      { name: 'Olive Oil', amount: 3, unit: 'tbsp', is_key_ingredient: false },
    ],
    instructions: [
      'Heat 1 tbsp oil in wok over high heat.',
      'Scramble eggs, remove and set aside.',
      'Add remaining oil, stir fry diced carrots 2 minutes.',
      'Add peas and garlic, cook 1 minute.',
      'Add rice, breaking up clumps. Stir fry 3 minutes.',
      'Add soy sauce and scrambled eggs, toss well.',
      'Serve immediately.'
    ]
  },
  {
    title: 'Spanish Rice',
    description: 'Flavorful Mexican-style rice. Great side dish.',
    servings: 4,
    prep_time: 5,
    cook_time: 25,
    tags: ['Mexican', 'Side Dish', 'Vegetarian'],
    ingredients: [
      { name: 'Rice', amount: 1.5, unit: 'cups', is_key_ingredient: true },
      { name: 'Canned Tomatoes', amount: 1, unit: 'can', is_key_ingredient: true },
      { name: 'Chicken Broth', amount: 1.5, unit: 'cups', is_key_ingredient: true },
      { name: 'Onions', amount: 0.5, unit: 'count', is_key_ingredient: false },
      { name: 'Garlic', amount: 2, unit: 'cloves', is_key_ingredient: false },
      { name: 'Cumin', amount: 0.5, unit: 'tsp', is_key_ingredient: false },
    ],
    instructions: [
      'Sauté rice in oil until golden.',
      'Add onion and garlic.',
      'Add tomatoes, broth, cumin.',
      'Simmer covered 20 minutes.',
      'Fluff with fork.'
    ]
  },
  {
    title: 'Garlic Butter Rice',
    description: 'Simple garlic butter rice. Perfect side for any protein.',
    servings: 4,
    prep_time: 5,
    cook_time: 20,
    tags: ['Side Dish', 'Quick', 'Vegetarian'],
    ingredients: [
      { name: 'Rice', amount: 1.5, unit: 'cups', is_key_ingredient: true },
      { name: 'Butter', amount: 3, unit: 'tbsp', is_key_ingredient: true },
      { name: 'Garlic', amount: 4, unit: 'cloves', is_key_ingredient: true },
      { name: 'Chicken Broth', amount: 3, unit: 'cups', is_key_ingredient: false },
      { name: 'Parmesan', amount: 0.25, unit: 'cup', is_key_ingredient: false },
    ],
    instructions: [
      'Sauté garlic in butter.',
      'Add rice, toast 2 minutes.',
      'Add broth, bring to boil.',
      'Reduce heat, cover, cook 18 minutes.',
      'Stir in Parmesan.'
    ]
  },

  // === BEEF DISHES ===
  {
    title: 'Beef Stir Fry',
    description: 'Quick beef stir fry with vegetables.',
    servings: 4,
    prep_time: 15,
    cook_time: 10,
    tags: ['Asian', 'Quick', 'High-Protein'],
    ingredients: [
      { name: 'Ground Beef', amount: 1, unit: 'lb', is_key_ingredient: true },
      { name: 'Bell Peppers', amount: 2, unit: 'count', is_key_ingredient: false },
      { name: 'Carrots', amount: 2, unit: 'count', is_key_ingredient: false },
      { name: 'Soy Sauce', amount: 3, unit: 'tbsp', is_key_ingredient: true },
      { name: 'Garlic', amount: 3, unit: 'cloves', is_key_ingredient: false },
      { name: 'Rice', amount: 2, unit: 'cups', is_key_ingredient: false },
    ],
    instructions: [
      'Cook rice.',
      'Brown beef, drain.',
      'Add vegetables, cook until tender.',
      'Add garlic and soy sauce.',
      'Serve over rice.'
    ]
  },
  {
    title: 'Spaghetti Bolognese',
    description: 'Classic Italian meat sauce with pasta.',
    servings: 6,
    prep_time: 15,
    cook_time: 45,
    tags: ['Italian', 'Comfort Food', 'Family'],
    ingredients: [
      { name: 'Ground Beef', amount: 1, unit: 'lb', is_key_ingredient: true },
      { name: 'Pasta', amount: 1, unit: 'lb', is_key_ingredient: true },
      { name: 'Canned Tomatoes', amount: 2, unit: 'can', is_key_ingredient: true },
      { name: 'Onions', amount: 1, unit: 'count', is_key_ingredient: false },
      { name: 'Garlic', amount: 4, unit: 'cloves', is_key_ingredient: false },
      { name: 'Carrots', amount: 1, unit: 'count', is_key_ingredient: false },
      { name: 'Italian Seasoning', amount: 2, unit: 'tsp', is_key_ingredient: false },
      { name: 'Parmesan', amount: 0.5, unit: 'cup', is_key_ingredient: false },
    ],
    instructions: [
      'Brown beef with onion, drain fat.',
      'Add garlic, carrots, cook 5 minutes.',
      'Add tomatoes and seasoning.',
      'Simmer 30 minutes.',
      'Serve over pasta with Parmesan.'
    ]
  },
  {
    title: 'Beef and Broccoli',
    description: 'Chinese takeout favorite at home.',
    servings: 4,
    prep_time: 15,
    cook_time: 15,
    tags: ['Asian', 'Quick', 'High-Protein'],
    ingredients: [
      { name: 'Ground Beef', amount: 1, unit: 'lb', is_key_ingredient: true },
      { name: 'Soy Sauce', amount: 4, unit: 'tbsp', is_key_ingredient: true },
      { name: 'Garlic', amount: 4, unit: 'cloves', is_key_ingredient: false },
      { name: 'Chicken Broth', amount: 0.5, unit: 'cup', is_key_ingredient: false },
      { name: 'Rice', amount: 2, unit: 'cups', is_key_ingredient: false },
      { name: 'Olive Oil', amount: 2, unit: 'tbsp', is_key_ingredient: false },
    ],
    instructions: [
      'Cook rice.',
      'Brown beef, set aside.',
      'Sauté garlic.',
      'Add soy sauce and broth.',
      'Return beef, simmer until sauce thickens.',
      'Serve over rice.'
    ]
  },

  // === SANDWICHES & BREAD ===
  {
    title: 'Grilled Cheese',
    description: 'The ultimate comfort food. Crispy, cheesy perfection.',
    servings: 2,
    prep_time: 5,
    cook_time: 10,
    tags: ['Comfort Food', 'Quick', 'Kid-Friendly', 'Vegetarian'],
    ingredients: [
      { name: 'Bread', amount: 4, unit: 'slices', is_key_ingredient: true },
      { name: 'Cheddar Cheese', amount: 4, unit: 'slices', is_key_ingredient: true },
      { name: 'Butter', amount: 3, unit: 'tbsp', is_key_ingredient: true },
    ],
    instructions: [
      'Butter one side of each bread slice.',
      'Heat pan over medium heat.',
      'Place bread butter-side down, add cheese.',
      'Top with second slice, butter-side up.',
      'Cook until golden, flip, cook other side.'
    ]
  },
  {
    title: 'BLT Sandwich',
    description: 'Classic bacon, lettuce, and tomato sandwich.',
    servings: 2,
    prep_time: 10,
    cook_time: 10,
    tags: ['Sandwich', 'Quick', 'Classic'],
    ingredients: [
      { name: 'Bread', amount: 4, unit: 'slices', is_key_ingredient: true },
      { name: 'Bacon', amount: 6, unit: 'strips', is_key_ingredient: true },
      { name: 'Tomatoes', amount: 1, unit: 'count', is_key_ingredient: true },
      { name: 'Mustard', amount: 1, unit: 'tbsp', is_key_ingredient: false },
    ],
    instructions: [
      'Cook bacon until crispy.',
      'Toast bread.',
      'Slice tomato.',
      'Spread mustard on toast.',
      'Layer bacon and tomato. Close sandwich.'
    ]
  },
  {
    title: 'Egg Sandwich',
    description: 'Quick and satisfying egg sandwich for breakfast.',
    servings: 1,
    prep_time: 5,
    cook_time: 5,
    tags: ['Breakfast', 'Quick', 'High-Protein'],
    ingredients: [
      { name: 'Bread', amount: 2, unit: 'slices', is_key_ingredient: true },
      { name: 'Eggs', amount: 2, unit: 'count', is_key_ingredient: true },
      { name: 'Butter', amount: 1, unit: 'tbsp', is_key_ingredient: false },
      { name: 'Cheddar Cheese', amount: 1, unit: 'slice', is_key_ingredient: false },
    ],
    instructions: [
      'Toast bread.',
      'Fry eggs in butter to desired doneness.',
      'Place eggs on toast, add cheese.',
      'Close sandwich.'
    ]
  },
  {
    title: 'Garlic Bread',
    description: 'Restaurant-style garlic bread. Perfect with pasta.',
    servings: 4,
    prep_time: 10,
    cook_time: 10,
    tags: ['Side Dish', 'Italian', 'Quick'],
    ingredients: [
      { name: 'Bread', amount: 1, unit: 'loaf', is_key_ingredient: true },
      { name: 'Butter', amount: 0.5, unit: 'cup', is_key_ingredient: true },
      { name: 'Garlic', amount: 6, unit: 'cloves', is_key_ingredient: true },
      { name: 'Parmesan', amount: 0.25, unit: 'cup', is_key_ingredient: false },
    ],
    instructions: [
      'Mix soft butter with minced garlic.',
      'Slice bread, spread with garlic butter.',
      'Sprinkle with Parmesan.',
      'Broil until golden and bubbly.'
    ]
  },

  // === VEGETABLE DISHES ===
  {
    title: 'Sautéed Spinach',
    description: 'Quick garlic spinach. Healthy side in 5 minutes.',
    servings: 2,
    prep_time: 2,
    cook_time: 5,
    tags: ['Side Dish', 'Quick', 'Healthy', 'Vegetarian'],
    ingredients: [
      { name: 'Spinach', amount: 6, unit: 'cups', is_key_ingredient: true },
      { name: 'Garlic', amount: 3, unit: 'cloves', is_key_ingredient: true },
      { name: 'Olive Oil', amount: 2, unit: 'tbsp', is_key_ingredient: false },
      { name: 'Lemon', amount: 0.5, unit: 'count', is_key_ingredient: false },
    ],
    instructions: [
      'Heat oil, sauté garlic 30 seconds.',
      'Add spinach, toss until wilted.',
      'Season with salt and lemon juice.'
    ]
  },
  {
    title: 'Roasted Carrots',
    description: 'Caramelized roasted carrots. Simple and delicious.',
    servings: 4,
    prep_time: 10,
    cook_time: 30,
    tags: ['Side Dish', 'Healthy', 'Vegetarian'],
    ingredients: [
      { name: 'Carrots', amount: 1, unit: 'lb', is_key_ingredient: true },
      { name: 'Olive Oil', amount: 2, unit: 'tbsp', is_key_ingredient: false },
      { name: 'Garlic', amount: 3, unit: 'cloves', is_key_ingredient: false },
      { name: 'Butter', amount: 1, unit: 'tbsp', is_key_ingredient: false },
    ],
    instructions: [
      'Cut carrots into sticks.',
      'Toss with oil, garlic, salt.',
      'Roast at 425°F for 25-30 minutes.',
      'Toss with butter before serving.'
    ]
  },
  {
    title: 'Bell Pepper Sauté',
    description: 'Colorful sautéed peppers. Great side or taco topping.',
    servings: 4,
    prep_time: 5,
    cook_time: 10,
    tags: ['Side Dish', 'Quick', 'Vegetarian'],
    ingredients: [
      { name: 'Bell Peppers', amount: 3, unit: 'count', is_key_ingredient: true },
      { name: 'Onions', amount: 1, unit: 'count', is_key_ingredient: false },
      { name: 'Olive Oil', amount: 2, unit: 'tbsp', is_key_ingredient: false },
      { name: 'Garlic', amount: 2, unit: 'cloves', is_key_ingredient: false },
    ],
    instructions: [
      'Slice peppers and onions.',
      'Sauté in oil over medium-high heat.',
      'Add garlic, cook until tender-crisp.',
      'Season with salt.'
    ]
  },

  // === BREAKFAST EXTRAS ===
  {
    title: 'Yogurt Parfait',
    description: 'Layered yogurt with berries. Healthy breakfast or snack.',
    servings: 2,
    prep_time: 5,
    cook_time: 0,
    tags: ['Breakfast', 'Healthy', 'Quick', 'No-Cook'],
    ingredients: [
      { name: 'Greek Yogurt', amount: 2, unit: 'cups', is_key_ingredient: true },
      { name: 'Frozen Berries', amount: 1, unit: 'cup', is_key_ingredient: true },
    ],
    instructions: [
      'Thaw berries slightly.',
      'Layer yogurt and berries in glasses.',
      'Serve immediately.'
    ]
  },
  {
    title: 'Smoothie Bowl',
    description: 'Thick berry smoothie in a bowl. Filling and nutritious.',
    servings: 1,
    prep_time: 5,
    cook_time: 0,
    tags: ['Breakfast', 'Healthy', 'Quick', 'Vegetarian'],
    ingredients: [
      { name: 'Frozen Berries', amount: 1.5, unit: 'cups', is_key_ingredient: true },
      { name: 'Greek Yogurt', amount: 0.5, unit: 'cup', is_key_ingredient: true },
      { name: 'Whole Milk', amount: 0.25, unit: 'cup', is_key_ingredient: false },
    ],
    instructions: [
      'Blend berries, yogurt, and milk until thick.',
      'Pour into bowl.',
      'Add desired toppings.'
    ]
  },
  {
    title: 'French Toast',
    description: 'Classic French toast. Perfect weekend breakfast.',
    servings: 4,
    prep_time: 10,
    cook_time: 15,
    tags: ['Breakfast', 'Comfort Food', 'Vegetarian'],
    ingredients: [
      { name: 'Bread', amount: 8, unit: 'slices', is_key_ingredient: true },
      { name: 'Eggs', amount: 3, unit: 'count', is_key_ingredient: true },
      { name: 'Whole Milk', amount: 0.5, unit: 'cup', is_key_ingredient: true },
      { name: 'Butter', amount: 3, unit: 'tbsp', is_key_ingredient: false },
    ],
    instructions: [
      'Whisk eggs with milk.',
      'Dip bread in egg mixture.',
      'Cook in butter until golden on both sides.',
      'Serve with syrup.'
    ]
  },
  {
    title: 'Pancakes',
    description: 'Fluffy homemade pancakes. Saturday morning staple.',
    servings: 4,
    prep_time: 10,
    cook_time: 15,
    tags: ['Breakfast', 'Comfort Food', 'Kid-Friendly', 'Vegetarian'],
    ingredients: [
      { name: 'Flour', amount: 1.5, unit: 'cups', is_key_ingredient: true },
      { name: 'Eggs', amount: 1, unit: 'count', is_key_ingredient: true },
      { name: 'Whole Milk', amount: 1.25, unit: 'cups', is_key_ingredient: true },
      { name: 'Butter', amount: 3, unit: 'tbsp', is_key_ingredient: false },
    ],
    instructions: [
      'Mix flour, eggs, milk, and melted butter.',
      'Heat griddle over medium heat.',
      'Pour batter in circles.',
      'Flip when bubbles form.',
      'Serve with butter and syrup.'
    ]
  },

  // === SEAFOOD (NOT IN LARDER) ===
  {
    title: 'Garlic Butter Shrimp',
    description: 'Quick garlic butter shrimp. Elegant in 15 minutes.',
    servings: 4,
    prep_time: 10,
    cook_time: 5,
    tags: ['Seafood', 'Quick', 'High-Protein'],
    ingredients: [
      { name: 'Shrimp', amount: 1.5, unit: 'lb', is_key_ingredient: true },
      { name: 'Butter', amount: 4, unit: 'tbsp', is_key_ingredient: true },
      { name: 'Garlic', amount: 6, unit: 'cloves', is_key_ingredient: true },
      { name: 'Lemons', amount: 1, unit: 'count', is_key_ingredient: false },
      { name: 'Parsley', amount: 2, unit: 'tbsp', is_key_ingredient: false },
    ],
    instructions: [
      'Melt butter in large skillet over medium-high heat.',
      'Add garlic, cook 30 seconds.',
      'Add shrimp, cook 2-3 minutes per side.',
      'Squeeze lemon over shrimp.',
      'Garnish with parsley.'
    ]
  },
  {
    title: 'Salmon with Lemon Dill',
    description: 'Elegant baked salmon with lemon and dill.',
    servings: 4,
    prep_time: 10,
    cook_time: 20,
    tags: ['Seafood', 'Healthy', 'High-Protein'],
    ingredients: [
      { name: 'Salmon', amount: 1.5, unit: 'lb', is_key_ingredient: true },
      { name: 'Lemons', amount: 2, unit: 'count', is_key_ingredient: true },
      { name: 'Dill', amount: 3, unit: 'tbsp', is_key_ingredient: true },
      { name: 'Olive Oil', amount: 2, unit: 'tbsp', is_key_ingredient: false },
      { name: 'Garlic', amount: 3, unit: 'cloves', is_key_ingredient: false },
    ],
    instructions: [
      'Preheat oven to 400°F.',
      'Place salmon on baking sheet.',
      'Drizzle with olive oil, top with garlic, lemon, dill.',
      'Bake 15-20 minutes until flakes easily.'
    ]
  },
  {
    title: 'Shrimp Scampi Pasta',
    description: 'Classic Italian-American shrimp pasta with white wine.',
    servings: 4,
    prep_time: 15,
    cook_time: 15,
    tags: ['Seafood', 'Italian', 'Pasta'],
    ingredients: [
      { name: 'Shrimp', amount: 1, unit: 'lb', is_key_ingredient: true },
      { name: 'Pasta', amount: 1, unit: 'lb', is_key_ingredient: true },
      { name: 'White Wine', amount: 0.5, unit: 'cup', is_key_ingredient: true },
      { name: 'Butter', amount: 4, unit: 'tbsp', is_key_ingredient: false },
      { name: 'Garlic', amount: 6, unit: 'cloves', is_key_ingredient: false },
      { name: 'Lemons', amount: 1, unit: 'count', is_key_ingredient: false },
      { name: 'Parsley', amount: 2, unit: 'tbsp', is_key_ingredient: false },
    ],
    instructions: [
      'Cook pasta according to package.',
      'Sauté garlic in butter.',
      'Add shrimp, cook until pink.',
      'Add wine and lemon juice, simmer 2 minutes.',
      'Toss with pasta and parsley.'
    ]
  },
  {
    title: 'Fish Tacos',
    description: 'Fresh fish tacos with cabbage slaw.',
    servings: 4,
    prep_time: 20,
    cook_time: 10,
    tags: ['Seafood', 'Mexican', 'Quick'],
    ingredients: [
      { name: 'White Fish', amount: 1, unit: 'lb', is_key_ingredient: true },
      { name: 'Tortillas', amount: 8, unit: 'count', is_key_ingredient: true },
      { name: 'Cabbage', amount: 2, unit: 'cups', is_key_ingredient: true },
      { name: 'Lime', amount: 2, unit: 'count', is_key_ingredient: false },
      { name: 'Cumin', amount: 1, unit: 'tsp', is_key_ingredient: false },
      { name: 'Paprika', amount: 1, unit: 'tsp', is_key_ingredient: false },
    ],
    instructions: [
      'Season fish with cumin and paprika.',
      'Pan fry fish until cooked through.',
      'Shred cabbage, toss with lime juice.',
      'Warm tortillas, fill with fish and slaw.'
    ]
  },
  {
    title: 'Tuna Salad Sandwich',
    description: 'Classic tuna salad on bread. Great for lunch.',
    servings: 2,
    prep_time: 10,
    cook_time: 0,
    tags: ['Seafood', 'Quick', 'No-Cook', 'Sandwich'],
    ingredients: [
      { name: 'Canned Tuna', amount: 2, unit: 'can', is_key_ingredient: true },
      { name: 'Mayonnaise', amount: 3, unit: 'tbsp', is_key_ingredient: true },
      { name: 'Bread', amount: 4, unit: 'slices', is_key_ingredient: true },
      { name: 'Onions', amount: 0.25, unit: 'count', is_key_ingredient: false },
      { name: 'Lemons', amount: 0.5, unit: 'count', is_key_ingredient: false },
    ],
    instructions: [
      'Drain tuna and flake.',
      'Mix with mayo, minced onion, lemon juice.',
      'Season with salt and pepper.',
      'Serve on bread.'
    ]
  },

  // === DISHES WITH FRESH HERBS (NOT IN LARDER) ===
  {
    title: 'Caprese Salad',
    description: 'Fresh tomatoes with mozzarella and basil.',
    servings: 4,
    prep_time: 10,
    cook_time: 0,
    tags: ['Italian', 'Salad', 'No-Cook', 'Vegetarian'],
    ingredients: [
      { name: 'Tomatoes', amount: 4, unit: 'count', is_key_ingredient: true },
      { name: 'Fresh Mozzarella', amount: 8, unit: 'oz', is_key_ingredient: true },
      { name: 'Fresh Basil', amount: 1, unit: 'bunch', is_key_ingredient: true },
      { name: 'Olive Oil', amount: 3, unit: 'tbsp', is_key_ingredient: false },
    ],
    instructions: [
      'Slice tomatoes and mozzarella.',
      'Arrange on plate, alternating.',
      'Top with basil leaves.',
      'Drizzle with olive oil, season with salt.'
    ]
  },
  {
    title: 'Chimichurri Steak',
    description: 'Grilled steak with fresh herb chimichurri sauce.',
    servings: 4,
    prep_time: 15,
    cook_time: 15,
    tags: ['Argentinian', 'High-Protein', 'Grilled'],
    ingredients: [
      { name: 'Steak', amount: 1.5, unit: 'lb', is_key_ingredient: true },
      { name: 'Parsley', amount: 1, unit: 'cup', is_key_ingredient: true },
      { name: 'Cilantro', amount: 0.5, unit: 'cup', is_key_ingredient: true },
      { name: 'Olive Oil', amount: 0.5, unit: 'cup', is_key_ingredient: false },
      { name: 'Garlic', amount: 4, unit: 'cloves', is_key_ingredient: false },
    ],
    instructions: [
      'Blend parsley, cilantro, olive oil, garlic for chimichurri.',
      'Season steak with salt and pepper.',
      'Grill to desired doneness.',
      'Serve topped with chimichurri.'
    ]
  },
  {
    title: 'Pesto Pasta',
    description: 'Fresh basil pesto with pasta. Italian classic.',
    servings: 4,
    prep_time: 15,
    cook_time: 12,
    tags: ['Italian', 'Pasta', 'Vegetarian'],
    ingredients: [
      { name: 'Pasta', amount: 1, unit: 'lb', is_key_ingredient: true },
      { name: 'Fresh Basil', amount: 2, unit: 'cups', is_key_ingredient: true },
      { name: 'Pine Nuts', amount: 0.25, unit: 'cup', is_key_ingredient: true },
      { name: 'Parmesan', amount: 0.5, unit: 'cup', is_key_ingredient: false },
      { name: 'Olive Oil', amount: 0.5, unit: 'cup', is_key_ingredient: false },
      { name: 'Garlic', amount: 2, unit: 'cloves', is_key_ingredient: false },
    ],
    instructions: [
      'Blend basil, pine nuts, Parmesan, garlic, olive oil.',
      'Cook pasta according to package.',
      'Toss pasta with pesto.',
      'Serve with extra Parmesan.'
    ]
  },

  // === DISHES WITH CREAM/DAIRY NOT IN LARDER ===
  {
    title: 'Creamy Mushroom Pasta',
    description: 'Rich mushroom cream sauce with pasta.',
    servings: 4,
    prep_time: 10,
    cook_time: 20,
    tags: ['Italian', 'Pasta', 'Vegetarian', 'Comfort Food'],
    ingredients: [
      { name: 'Pasta', amount: 1, unit: 'lb', is_key_ingredient: true },
      { name: 'Mushrooms', amount: 1, unit: 'lb', is_key_ingredient: true },
      { name: 'Heavy Cream', amount: 1, unit: 'cup', is_key_ingredient: true },
      { name: 'Butter', amount: 3, unit: 'tbsp', is_key_ingredient: false },
      { name: 'Garlic', amount: 4, unit: 'cloves', is_key_ingredient: false },
      { name: 'Parmesan', amount: 0.5, unit: 'cup', is_key_ingredient: false },
    ],
    instructions: [
      'Sauté sliced mushrooms in butter until golden.',
      'Add garlic, cook 1 minute.',
      'Pour in cream, simmer until thickened.',
      'Cook pasta, toss with sauce and Parmesan.'
    ]
  },
  {
    title: 'Fettuccine Alfredo',
    description: 'Classic creamy Alfredo pasta.',
    servings: 4,
    prep_time: 10,
    cook_time: 15,
    tags: ['Italian', 'Pasta', 'Comfort Food'],
    ingredients: [
      { name: 'Pasta', amount: 1, unit: 'lb', is_key_ingredient: true },
      { name: 'Heavy Cream', amount: 1.5, unit: 'cups', is_key_ingredient: true },
      { name: 'Parmesan', amount: 1, unit: 'cup', is_key_ingredient: true },
      { name: 'Butter', amount: 4, unit: 'tbsp', is_key_ingredient: false },
      { name: 'Garlic', amount: 2, unit: 'cloves', is_key_ingredient: false },
    ],
    instructions: [
      'Cook pasta according to package.',
      'Melt butter, add garlic.',
      'Add cream, simmer 5 minutes.',
      'Stir in Parmesan until melted.',
      'Toss with pasta.'
    ]
  },
  {
    title: 'Beef Stroganoff',
    description: 'Russian-style beef in creamy mushroom sauce.',
    servings: 4,
    prep_time: 15,
    cook_time: 25,
    tags: ['Russian', 'Comfort Food', 'High-Protein'],
    ingredients: [
      { name: 'Steak', amount: 1.5, unit: 'lb', is_key_ingredient: true },
      { name: 'Mushrooms', amount: 8, unit: 'oz', is_key_ingredient: true },
      { name: 'Sour Cream', amount: 1, unit: 'cup', is_key_ingredient: true },
      { name: 'Onions', amount: 1, unit: 'count', is_key_ingredient: false },
      { name: 'Chicken Broth', amount: 1, unit: 'cup', is_key_ingredient: false },
      { name: 'Butter', amount: 3, unit: 'tbsp', is_key_ingredient: false },
    ],
    instructions: [
      'Slice beef into strips, season.',
      'Brown beef in butter, remove.',
      'Sauté onions and mushrooms.',
      'Add broth, simmer 10 minutes.',
      'Stir in sour cream, return beef, heat through.'
    ]
  },

  // === ASIAN DISHES WITH MISSING INGREDIENTS ===
  {
    title: 'Pad Thai',
    description: 'Thai stir-fried noodles with shrimp.',
    servings: 4,
    prep_time: 20,
    cook_time: 15,
    tags: ['Thai', 'Asian', 'Quick'],
    ingredients: [
      { name: 'Rice Noodles', amount: 8, unit: 'oz', is_key_ingredient: true },
      { name: 'Shrimp', amount: 1, unit: 'lb', is_key_ingredient: true },
      { name: 'Fish Sauce', amount: 3, unit: 'tbsp', is_key_ingredient: true },
      { name: 'Eggs', amount: 2, unit: 'count', is_key_ingredient: false },
      { name: 'Garlic', amount: 3, unit: 'cloves', is_key_ingredient: false },
      { name: 'Lime', amount: 2, unit: 'count', is_key_ingredient: false },
    ],
    instructions: [
      'Soak rice noodles according to package.',
      'Scramble eggs, set aside.',
      'Stir fry shrimp and garlic.',
      'Add noodles and fish sauce.',
      'Add eggs, toss, serve with lime.'
    ]
  },
  {
    title: 'Thai Green Curry',
    description: 'Creamy coconut curry with chicken.',
    servings: 4,
    prep_time: 15,
    cook_time: 20,
    tags: ['Thai', 'Asian', 'Curry'],
    ingredients: [
      { name: 'Chicken Breast', amount: 1.5, unit: 'lb', is_key_ingredient: true },
      { name: 'Coconut Milk', amount: 1, unit: 'can', is_key_ingredient: true },
      { name: 'Green Curry Paste', amount: 3, unit: 'tbsp', is_key_ingredient: true },
      { name: 'Bell Peppers', amount: 2, unit: 'count', is_key_ingredient: false },
      { name: 'Rice', amount: 2, unit: 'cups', is_key_ingredient: false },
    ],
    instructions: [
      'Cook curry paste in oil 1 minute.',
      'Add coconut milk, bring to simmer.',
      'Add sliced chicken, cook 10 minutes.',
      'Add peppers, cook 5 more minutes.',
      'Serve over rice.'
    ]
  },
  {
    title: 'Teriyaki Chicken',
    description: 'Sweet and savory Japanese glazed chicken.',
    servings: 4,
    prep_time: 10,
    cook_time: 20,
    tags: ['Japanese', 'Asian', 'Quick'],
    ingredients: [
      { name: 'Chicken Breast', amount: 1.5, unit: 'lb', is_key_ingredient: true },
      { name: 'Soy Sauce', amount: 0.5, unit: 'cup', is_key_ingredient: true },
      { name: 'Mirin', amount: 0.25, unit: 'cup', is_key_ingredient: true },
      { name: 'Rice', amount: 2, unit: 'cups', is_key_ingredient: false },
      { name: 'Garlic', amount: 2, unit: 'cloves', is_key_ingredient: false },
    ],
    instructions: [
      'Mix soy sauce with mirin.',
      'Pan fry chicken until almost done.',
      'Add teriyaki sauce, cook until glazed.',
      'Serve over rice.'
    ]
  },
  {
    title: 'Tofu Stir Fry',
    description: 'Crispy tofu with vegetables. Vegetarian protein.',
    servings: 4,
    prep_time: 15,
    cook_time: 15,
    tags: ['Asian', 'Vegetarian', 'High-Protein'],
    ingredients: [
      { name: 'Tofu', amount: 14, unit: 'oz', is_key_ingredient: true },
      { name: 'Bell Peppers', amount: 2, unit: 'count', is_key_ingredient: false },
      { name: 'Soy Sauce', amount: 3, unit: 'tbsp', is_key_ingredient: true },
      { name: 'Garlic', amount: 3, unit: 'cloves', is_key_ingredient: false },
      { name: 'Rice', amount: 2, unit: 'cups', is_key_ingredient: false },
    ],
    instructions: [
      'Press tofu, cut into cubes.',
      'Fry tofu until golden and crispy.',
      'Add vegetables and garlic.',
      'Add soy sauce, toss.',
      'Serve over rice.'
    ]
  },

  // === MEDITERRANEAN/MIDDLE EASTERN ===
  {
    title: 'Greek Salad',
    description: 'Fresh Mediterranean salad with feta.',
    servings: 4,
    prep_time: 15,
    cook_time: 0,
    tags: ['Greek', 'Salad', 'Vegetarian', 'Healthy'],
    ingredients: [
      { name: 'Tomatoes', amount: 3, unit: 'count', is_key_ingredient: true },
      { name: 'Cucumber', amount: 1, unit: 'count', is_key_ingredient: true },
      { name: 'Feta Cheese', amount: 4, unit: 'oz', is_key_ingredient: true },
      { name: 'Olive Oil', amount: 3, unit: 'tbsp', is_key_ingredient: false },
      { name: 'Lemons', amount: 1, unit: 'count', is_key_ingredient: false },
    ],
    instructions: [
      'Chop tomatoes and cucumber.',
      'Crumble feta over vegetables.',
      'Drizzle with olive oil and lemon juice.',
      'Season with salt and oregano.'
    ]
  },
  {
    title: 'Hummus',
    description: 'Creamy chickpea dip. Middle Eastern classic.',
    servings: 6,
    prep_time: 10,
    cook_time: 0,
    tags: ['Middle Eastern', 'Vegetarian', 'No-Cook', 'Dip'],
    ingredients: [
      { name: 'Chickpeas', amount: 2, unit: 'can', is_key_ingredient: true },
      { name: 'Tahini', amount: 0.25, unit: 'cup', is_key_ingredient: true },
      { name: 'Lemons', amount: 1, unit: 'count', is_key_ingredient: true },
      { name: 'Garlic', amount: 2, unit: 'cloves', is_key_ingredient: false },
      { name: 'Olive Oil', amount: 3, unit: 'tbsp', is_key_ingredient: false },
    ],
    instructions: [
      'Drain chickpeas, reserve liquid.',
      'Blend chickpeas, tahini, lemon juice, garlic.',
      'Add reserved liquid until smooth.',
      'Drizzle with olive oil, sprinkle paprika.'
    ]
  },
  {
    title: 'Lamb Gyros',
    description: 'Greek-style lamb in pita with tzatziki.',
    servings: 4,
    prep_time: 20,
    cook_time: 15,
    tags: ['Greek', 'High-Protein'],
    ingredients: [
      { name: 'Ground Lamb', amount: 1, unit: 'lb', is_key_ingredient: true },
      { name: 'Pita Bread', amount: 4, unit: 'count', is_key_ingredient: true },
      { name: 'Tzatziki', amount: 1, unit: 'cup', is_key_ingredient: true },
      { name: 'Tomatoes', amount: 2, unit: 'count', is_key_ingredient: false },
      { name: 'Onions', amount: 0.5, unit: 'count', is_key_ingredient: false },
      { name: 'Cumin', amount: 1, unit: 'tsp', is_key_ingredient: false },
    ],
    instructions: [
      'Season lamb with cumin, oregano, garlic.',
      'Form into flat patties, grill or pan fry.',
      'Slice tomatoes and onions.',
      'Warm pita, fill with lamb, vegetables, tzatziki.'
    ]
  },

  // === DISHES WITH VEGETABLES NOT IN LARDER ===
  {
    title: 'Mushroom Risotto',
    description: 'Creamy Italian rice with mushrooms.',
    servings: 4,
    prep_time: 10,
    cook_time: 30,
    tags: ['Italian', 'Vegetarian', 'Comfort Food'],
    ingredients: [
      { name: 'Arborio Rice', amount: 1.5, unit: 'cups', is_key_ingredient: true },
      { name: 'Mushrooms', amount: 12, unit: 'oz', is_key_ingredient: true },
      { name: 'White Wine', amount: 0.5, unit: 'cup', is_key_ingredient: true },
      { name: 'Chicken Broth', amount: 4, unit: 'cups', is_key_ingredient: false },
      { name: 'Parmesan', amount: 0.5, unit: 'cup', is_key_ingredient: false },
      { name: 'Butter', amount: 3, unit: 'tbsp', is_key_ingredient: false },
    ],
    instructions: [
      'Sauté mushrooms, set aside.',
      'Toast rice in butter 2 minutes.',
      'Add wine, stir until absorbed.',
      'Add broth one ladle at a time, stirring.',
      'Fold in mushrooms and Parmesan.'
    ]
  },
  {
    title: 'Broccoli Cheddar Soup',
    description: 'Creamy broccoli and cheese soup.',
    servings: 6,
    prep_time: 15,
    cook_time: 25,
    tags: ['Soup', 'Comfort Food', 'Vegetarian'],
    ingredients: [
      { name: 'Broccoli', amount: 1, unit: 'lb', is_key_ingredient: true },
      { name: 'Cheddar Cheese', amount: 2, unit: 'cups', is_key_ingredient: true },
      { name: 'Heavy Cream', amount: 1, unit: 'cup', is_key_ingredient: true },
      { name: 'Chicken Broth', amount: 3, unit: 'cups', is_key_ingredient: false },
      { name: 'Butter', amount: 3, unit: 'tbsp', is_key_ingredient: false },
      { name: 'Onions', amount: 1, unit: 'count', is_key_ingredient: false },
    ],
    instructions: [
      'Sauté onion in butter.',
      'Add broccoli and broth, simmer until tender.',
      'Blend partially for chunky texture.',
      'Stir in cream and cheese until melted.'
    ]
  },
  {
    title: 'Stuffed Bell Peppers',
    description: 'Bell peppers stuffed with rice and beef.',
    servings: 4,
    prep_time: 20,
    cook_time: 45,
    tags: ['Comfort Food', 'Family', 'One-Dish'],
    ingredients: [
      { name: 'Bell Peppers', amount: 4, unit: 'count', is_key_ingredient: true },
      { name: 'Ground Beef', amount: 1, unit: 'lb', is_key_ingredient: true },
      { name: 'Rice', amount: 1, unit: 'cup', is_key_ingredient: true },
      { name: 'Canned Tomatoes', amount: 1, unit: 'can', is_key_ingredient: false },
      { name: 'Cheddar Cheese', amount: 1, unit: 'cup', is_key_ingredient: false },
      { name: 'Onions', amount: 0.5, unit: 'count', is_key_ingredient: false },
    ],
    instructions: [
      'Cut tops off peppers, remove seeds.',
      'Cook rice, brown beef with onion.',
      'Mix beef, rice, half the tomatoes.',
      'Stuff peppers, top with remaining tomatoes.',
      'Bake at 375°F for 40 minutes, top with cheese.'
    ]
  },
  {
    title: 'Zucchini Noodles with Pesto',
    description: 'Low-carb zucchini noodles with fresh pesto.',
    servings: 4,
    prep_time: 15,
    cook_time: 5,
    tags: ['Low-Carb', 'Healthy', 'Vegetarian'],
    ingredients: [
      { name: 'Zucchini', amount: 4, unit: 'count', is_key_ingredient: true },
      { name: 'Fresh Basil', amount: 2, unit: 'cups', is_key_ingredient: true },
      { name: 'Pine Nuts', amount: 0.25, unit: 'cup', is_key_ingredient: true },
      { name: 'Parmesan', amount: 0.5, unit: 'cup', is_key_ingredient: false },
      { name: 'Olive Oil', amount: 0.5, unit: 'cup', is_key_ingredient: false },
      { name: 'Garlic', amount: 2, unit: 'cloves', is_key_ingredient: false },
    ],
    instructions: [
      'Spiralize zucchini into noodles.',
      'Make pesto: blend basil, pine nuts, Parmesan, garlic, oil.',
      'Quickly sauté zucchini noodles 2 minutes.',
      'Toss with pesto, serve immediately.'
    ]
  },
  {
    title: 'Cauliflower Fried Rice',
    description: 'Low-carb alternative to fried rice.',
    servings: 4,
    prep_time: 15,
    cook_time: 10,
    tags: ['Low-Carb', 'Asian', 'Healthy'],
    ingredients: [
      { name: 'Cauliflower', amount: 1, unit: 'head', is_key_ingredient: true },
      { name: 'Eggs', amount: 3, unit: 'count', is_key_ingredient: true },
      { name: 'Soy Sauce', amount: 3, unit: 'tbsp', is_key_ingredient: true },
      { name: 'Frozen Peas', amount: 1, unit: 'cup', is_key_ingredient: false },
      { name: 'Garlic', amount: 2, unit: 'cloves', is_key_ingredient: false },
      { name: 'Carrots', amount: 2, unit: 'count', is_key_ingredient: false },
    ],
    instructions: [
      'Pulse cauliflower in food processor until rice-sized.',
      'Scramble eggs, set aside.',
      'Stir fry carrots, peas, garlic.',
      'Add cauliflower rice, cook 5 minutes.',
      'Add soy sauce and eggs, toss.'
    ]
  },

  // === AVOCADO DISHES ===
  {
    title: 'Avocado Toast',
    description: 'Trendy but delicious avocado on toast.',
    servings: 2,
    prep_time: 5,
    cook_time: 2,
    tags: ['Breakfast', 'Quick', 'Vegetarian', 'Healthy'],
    ingredients: [
      { name: 'Avocado', amount: 1, unit: 'count', is_key_ingredient: true },
      { name: 'Bread', amount: 2, unit: 'slices', is_key_ingredient: true },
      { name: 'Eggs', amount: 2, unit: 'count', is_key_ingredient: false },
      { name: 'Lemons', amount: 0.5, unit: 'count', is_key_ingredient: false },
      { name: 'Hot Sauce', amount: 1, unit: 'tsp', is_key_ingredient: false },
    ],
    instructions: [
      'Toast bread.',
      'Mash avocado with lemon juice, salt, pepper.',
      'Spread on toast.',
      'Top with fried egg if desired.'
    ]
  },
  {
    title: 'Guacamole',
    description: 'Fresh homemade guacamole. Essential with chips.',
    servings: 4,
    prep_time: 10,
    cook_time: 0,
    tags: ['Mexican', 'Dip', 'No-Cook', 'Vegetarian'],
    ingredients: [
      { name: 'Avocado', amount: 3, unit: 'count', is_key_ingredient: true },
      { name: 'Lime', amount: 2, unit: 'count', is_key_ingredient: true },
      { name: 'Cilantro', amount: 0.25, unit: 'cup', is_key_ingredient: true },
      { name: 'Onions', amount: 0.25, unit: 'count', is_key_ingredient: false },
      { name: 'Tomatoes', amount: 1, unit: 'count', is_key_ingredient: false },
    ],
    instructions: [
      'Mash avocados.',
      'Mix in lime juice, diced onion, cilantro.',
      'Fold in diced tomato.',
      'Season with salt to taste.'
    ]
  }
];

// ============================================
// Recipe Ratings Map
// effort_level: 1=easy, 5=complex
// kid_score: 1=kids hate it, 5=kids love it
// health_score: 1=indulgent, 5=very healthy
// cost_score: 1=cheap, 5=expensive
// leftover_score: 1=bad leftovers, 5=great leftovers
// mess_level: 1=minimal mess, 5=disaster kitchen
// popularity: 1=niche, 5=crowd pleaser
// ============================================
const recipeRatings = {
  // Pasta dishes - generally kid-friendly, moderate effort
  'Classic Pasta Carbonara': { effort_level: 3, kid_score: 4, health_score: 2, cost_score: 2, leftover_score: 3, mess_level: 2, popularity: 5 },
  'Pasta Aglio e Olio': { effort_level: 1, kid_score: 3, health_score: 3, cost_score: 1, leftover_score: 3, mess_level: 1, popularity: 4 },
  'Creamy Tomato Pasta': { effort_level: 2, kid_score: 5, health_score: 3, cost_score: 1, leftover_score: 4, mess_level: 2, popularity: 5 },
  'Spinach Parmesan Pasta': { effort_level: 1, kid_score: 3, health_score: 4, cost_score: 2, leftover_score: 3, mess_level: 1, popularity: 4 },
  'Bacon Tomato Pasta': { effort_level: 2, kid_score: 5, health_score: 2, cost_score: 2, leftover_score: 3, mess_level: 2, popularity: 5 },

  // Chicken dishes - high protein, family favorites
  'Chicken Stir Fry': { effort_level: 2, kid_score: 4, health_score: 5, cost_score: 2, leftover_score: 4, mess_level: 2, popularity: 5 },
  'Lemon Garlic Chicken': { effort_level: 2, kid_score: 3, health_score: 4, cost_score: 3, leftover_score: 4, mess_level: 2, popularity: 4 },
  'Chicken and Rice': { effort_level: 2, kid_score: 5, health_score: 4, cost_score: 2, leftover_score: 5, mess_level: 1, popularity: 5 },
  'Chicken Fajitas': { effort_level: 2, kid_score: 5, health_score: 4, cost_score: 3, leftover_score: 3, mess_level: 3, popularity: 5 },
  'Creamy Chicken Spinach': { effort_level: 3, kid_score: 3, health_score: 3, cost_score: 3, leftover_score: 4, mess_level: 2, popularity: 4 },

  // Egg dishes - quick and easy
  'Shakshuka': { effort_level: 2, kid_score: 2, health_score: 4, cost_score: 1, leftover_score: 2, mess_level: 2, popularity: 3 },
  'Classic Scrambled Eggs': { effort_level: 1, kid_score: 5, health_score: 4, cost_score: 1, leftover_score: 1, mess_level: 1, popularity: 5 },
  'Cheese Omelette': { effort_level: 1, kid_score: 5, health_score: 3, cost_score: 1, leftover_score: 1, mess_level: 1, popularity: 5 },
  'Breakfast Burrito': { effort_level: 2, kid_score: 5, health_score: 3, cost_score: 2, leftover_score: 3, mess_level: 2, popularity: 5 },
  'Egg Fried Rice': { effort_level: 2, kid_score: 5, health_score: 3, cost_score: 1, leftover_score: 4, mess_level: 2, popularity: 5 },

  // Mexican/Tex-Mex - crowd pleasers
  'Quesadillas': { effort_level: 1, kid_score: 5, health_score: 2, cost_score: 1, leftover_score: 2, mess_level: 1, popularity: 5 },
  'Black Bean Tacos': { effort_level: 1, kid_score: 4, health_score: 4, cost_score: 1, leftover_score: 3, mess_level: 2, popularity: 4 },
  'Beef Tacos': { effort_level: 2, kid_score: 5, health_score: 3, cost_score: 2, leftover_score: 3, mess_level: 3, popularity: 5 },
  'Burrito Bowl': { effort_level: 2, kid_score: 4, health_score: 4, cost_score: 2, leftover_score: 4, mess_level: 1, popularity: 5 },

  // Soups - great leftovers
  'Simple Tomato Soup': { effort_level: 2, kid_score: 4, health_score: 4, cost_score: 1, leftover_score: 5, mess_level: 2, popularity: 4 },
  'Chicken Soup': { effort_level: 2, kid_score: 5, health_score: 5, cost_score: 2, leftover_score: 5, mess_level: 2, popularity: 5 },
  'Black Bean Soup': { effort_level: 2, kid_score: 3, health_score: 5, cost_score: 1, leftover_score: 5, mess_level: 1, popularity: 3 },
  'Vegetable Soup': { effort_level: 2, kid_score: 3, health_score: 5, cost_score: 1, leftover_score: 5, mess_level: 2, popularity: 4 },

  // Rice dishes
  'Fried Rice': { effort_level: 2, kid_score: 5, health_score: 3, cost_score: 1, leftover_score: 4, mess_level: 2, popularity: 5 },
  'Spanish Rice': { effort_level: 2, kid_score: 4, health_score: 3, cost_score: 1, leftover_score: 4, mess_level: 1, popularity: 4 },
  'Garlic Butter Rice': { effort_level: 1, kid_score: 4, health_score: 3, cost_score: 1, leftover_score: 4, mess_level: 1, popularity: 4 },

  // Beef dishes
  'Beef Stir Fry': { effort_level: 2, kid_score: 4, health_score: 4, cost_score: 3, leftover_score: 4, mess_level: 2, popularity: 5 },
  'Spaghetti Bolognese': { effort_level: 3, kid_score: 5, health_score: 3, cost_score: 2, leftover_score: 5, mess_level: 3, popularity: 5 },
  'Beef and Broccoli': { effort_level: 2, kid_score: 3, health_score: 4, cost_score: 3, leftover_score: 4, mess_level: 2, popularity: 4 },

  // Sandwiches & bread
  'Grilled Cheese': { effort_level: 1, kid_score: 5, health_score: 2, cost_score: 1, leftover_score: 1, mess_level: 1, popularity: 5 },
  'BLT Sandwich': { effort_level: 1, kid_score: 4, health_score: 3, cost_score: 2, leftover_score: 1, mess_level: 1, popularity: 5 },
  'Egg Sandwich': { effort_level: 1, kid_score: 5, health_score: 3, cost_score: 1, leftover_score: 1, mess_level: 1, popularity: 5 },
  'Garlic Bread': { effort_level: 1, kid_score: 5, health_score: 2, cost_score: 1, leftover_score: 2, mess_level: 1, popularity: 5 },

  // Vegetable sides
  'Sautéed Spinach': { effort_level: 1, kid_score: 2, health_score: 5, cost_score: 1, leftover_score: 2, mess_level: 1, popularity: 3 },
  'Roasted Carrots': { effort_level: 1, kid_score: 3, health_score: 5, cost_score: 1, leftover_score: 3, mess_level: 1, popularity: 4 },
  'Bell Pepper Sauté': { effort_level: 1, kid_score: 3, health_score: 5, cost_score: 1, leftover_score: 2, mess_level: 1, popularity: 3 },

  // Breakfast extras
  'Yogurt Parfait': { effort_level: 1, kid_score: 5, health_score: 5, cost_score: 2, leftover_score: 1, mess_level: 1, popularity: 4 },
  'Smoothie Bowl': { effort_level: 1, kid_score: 5, health_score: 5, cost_score: 2, leftover_score: 1, mess_level: 2, popularity: 4 },
  'French Toast': { effort_level: 2, kid_score: 5, health_score: 2, cost_score: 1, leftover_score: 2, mess_level: 2, popularity: 5 },
  'Pancakes': { effort_level: 2, kid_score: 5, health_score: 2, cost_score: 1, leftover_score: 2, mess_level: 3, popularity: 5 },

  // Seafood - higher effort/cost
  'Garlic Butter Shrimp': { effort_level: 2, kid_score: 3, health_score: 4, cost_score: 4, leftover_score: 2, mess_level: 2, popularity: 4 },
  'Salmon with Lemon Dill': { effort_level: 2, kid_score: 2, health_score: 5, cost_score: 5, leftover_score: 3, mess_level: 2, popularity: 4 },
  'Shrimp Scampi Pasta': { effort_level: 3, kid_score: 3, health_score: 3, cost_score: 4, leftover_score: 2, mess_level: 2, popularity: 4 },
  'Fish Tacos': { effort_level: 3, kid_score: 3, health_score: 4, cost_score: 4, leftover_score: 2, mess_level: 3, popularity: 4 },
  'Tuna Salad Sandwich': { effort_level: 1, kid_score: 3, health_score: 4, cost_score: 2, leftover_score: 2, mess_level: 1, popularity: 4 },

  // Fresh herb dishes
  'Caprese Salad': { effort_level: 1, kid_score: 2, health_score: 4, cost_score: 3, leftover_score: 1, mess_level: 1, popularity: 4 },
  'Chimichurri Steak': { effort_level: 3, kid_score: 2, health_score: 3, cost_score: 5, leftover_score: 3, mess_level: 3, popularity: 4 },
  'Pesto Pasta': { effort_level: 2, kid_score: 3, health_score: 3, cost_score: 3, leftover_score: 4, mess_level: 2, popularity: 4 },

  // Cream-based dishes
  'Creamy Mushroom Pasta': { effort_level: 2, kid_score: 3, health_score: 2, cost_score: 3, leftover_score: 3, mess_level: 2, popularity: 4 },
  'Fettuccine Alfredo': { effort_level: 2, kid_score: 5, health_score: 1, cost_score: 2, leftover_score: 3, mess_level: 2, popularity: 5 },
  'Beef Stroganoff': { effort_level: 3, kid_score: 3, health_score: 2, cost_score: 4, leftover_score: 4, mess_level: 3, popularity: 4 },

  // Asian dishes
  'Pad Thai': { effort_level: 4, kid_score: 3, health_score: 3, cost_score: 3, leftover_score: 2, mess_level: 3, popularity: 4 },
  'Thai Green Curry': { effort_level: 3, kid_score: 2, health_score: 4, cost_score: 3, leftover_score: 4, mess_level: 2, popularity: 4 },
  'Teriyaki Chicken': { effort_level: 2, kid_score: 5, health_score: 3, cost_score: 2, leftover_score: 4, mess_level: 2, popularity: 5 },
  'Tofu Stir Fry': { effort_level: 2, kid_score: 2, health_score: 5, cost_score: 2, leftover_score: 3, mess_level: 2, popularity: 3 },

  // Mediterranean/Middle Eastern
  'Greek Salad': { effort_level: 1, kid_score: 2, health_score: 5, cost_score: 3, leftover_score: 2, mess_level: 1, popularity: 4 },
  'Hummus': { effort_level: 2, kid_score: 3, health_score: 5, cost_score: 1, leftover_score: 5, mess_level: 2, popularity: 4 },
  'Lamb Gyros': { effort_level: 3, kid_score: 3, health_score: 3, cost_score: 4, leftover_score: 3, mess_level: 3, popularity: 4 },

  // Vegetable-forward
  'Mushroom Risotto': { effort_level: 4, kid_score: 2, health_score: 3, cost_score: 3, leftover_score: 3, mess_level: 2, popularity: 4 },
  'Broccoli Cheddar Soup': { effort_level: 2, kid_score: 4, health_score: 3, cost_score: 2, leftover_score: 5, mess_level: 2, popularity: 5 },
  'Stuffed Bell Peppers': { effort_level: 3, kid_score: 3, health_score: 4, cost_score: 2, leftover_score: 4, mess_level: 2, popularity: 4 },
  'Zucchini Noodles with Pesto': { effort_level: 2, kid_score: 2, health_score: 5, cost_score: 3, leftover_score: 2, mess_level: 2, popularity: 3 },
  'Cauliflower Fried Rice': { effort_level: 2, kid_score: 3, health_score: 5, cost_score: 2, leftover_score: 3, mess_level: 2, popularity: 3 },

  // Avocado
  'Avocado Toast': { effort_level: 1, kid_score: 3, health_score: 5, cost_score: 3, leftover_score: 1, mess_level: 1, popularity: 4 },
  'Guacamole': { effort_level: 1, kid_score: 4, health_score: 5, cost_score: 3, leftover_score: 1, mess_level: 1, popularity: 5 },
};

// Apply ratings to recipes
for (const recipe of recipes) {
  const ratings = recipeRatings[recipe.title];
  if (ratings) {
    Object.assign(recipe, ratings);
  }
}

console.log('\nAdding recipes...');
for (const recipe of recipes) {
  createRecipe(recipe);
  console.log(`✓ ${recipe.title}`);
}

console.log('\n✅ Database seeded successfully!');
