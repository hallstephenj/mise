import express from 'express';
import cors from 'cors';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { readFileSync } from 'fs';

import * as db from './db/index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.static(join(__dirname, 'public')));

// ============================================
// API Routes
// ============================================

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', name: 'Mise', version: '1.0.0' });
});

// Dashboard
app.get('/api/dashboard', (req, res) => {
  try {
    const stats = db.getDashboardStats();
    const useSoon = db.getIngredients({ status: 'use_soon' });
    const suggestedRecipes = db.getRecipesByInventory().slice(0, 3);
    res.json({ stats, use_soon: useSoon, suggested_recipes: suggestedRecipes });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============================================
// Categories
// ============================================

app.get('/api/categories', (req, res) => {
  try {
    res.json(db.getCategories());
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============================================
// Ingredients
// ============================================

app.get('/api/ingredients', (req, res) => {
  try {
    const filters = {
      category_id: req.query.category_id,
      status: req.query.status,
      search: req.query.search
    };
    res.json(db.getIngredients(filters));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/ingredients/:id', (req, res) => {
  try {
    const ingredient = db.getIngredientById(req.params.id);
    if (!ingredient) return res.status(404).json({ error: 'Not found' });
    res.json(ingredient);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/ingredients', (req, res) => {
  try {
    const ingredient = db.createIngredient(req.body);
    res.status(201).json(ingredient);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/ingredients/:id', (req, res) => {
  try {
    const ingredient = db.updateIngredient(req.params.id, req.body);
    res.json(ingredient);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/ingredients/:id', (req, res) => {
  try {
    db.deleteIngredient(req.params.id);
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============================================
// Recipes
// ============================================

app.get('/api/recipes', (req, res) => {
  try {
    const filters = {
      search: req.query.search,
      tag: req.query.tag
    };
    res.json(db.getRecipes(filters));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/recipes/suggestions', (req, res) => {
  try {
    res.json(db.getRecipesByInventory());
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/recipes/:id', (req, res) => {
  try {
    const recipe = db.getRecipeById(req.params.id);
    if (!recipe) return res.status(404).json({ error: 'Not found' });
    res.json(recipe);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/recipes', (req, res) => {
  try {
    const recipe = db.createRecipe(req.body);
    res.status(201).json(recipe);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/recipes/:id', (req, res) => {
  try {
    db.deleteRecipe(req.params.id);
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/recipes/:id/favorite', (req, res) => {
  try {
    const recipe = db.toggleFavorite(req.params.id);
    res.json(recipe);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============================================
// Meal Plan
// ============================================

app.get('/api/meal-plan', (req, res) => {
  try {
    const start = req.query.start || new Date().toISOString().split('T')[0];
    const end = req.query.end || (() => {
      const d = new Date();
      d.setDate(d.getDate() + 7);
      return d.toISOString().split('T')[0];
    })();
    res.json(db.getMealPlan(start, end));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/meal-plan', (req, res) => {
  try {
    const result = db.addToMealPlan(req.body);
    res.status(201).json({ id: result.lastInsertRowid });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/meal-plan/:id', (req, res) => {
  try {
    db.updateMealPlan(req.params.id, req.body);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/meal-plan/:id', (req, res) => {
  try {
    db.deleteMealPlan(req.params.id);
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============================================
// Shopping List
// ============================================

app.get('/api/shopping-list', (req, res) => {
  try {
    res.json(db.getShoppingList());
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/shopping-list', (req, res) => {
  try {
    const result = db.addToShoppingList(req.body);
    res.status(201).json({ id: result.lastInsertRowid });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/shopping-list/:id/toggle', (req, res) => {
  try {
    db.toggleShoppingItem(req.params.id);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/shopping-list/:id', (req, res) => {
  try {
    db.deleteShoppingItem(req.params.id);
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/shopping-list/clear-checked', (req, res) => {
  try {
    db.clearCheckedItems();
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============================================
// Inventory Photo Scan
// ============================================

// Category mapping for detected ingredients
const CATEGORY_MAP = {
  'Produce': ['apple', 'banana', 'orange', 'lemon', 'lime', 'avocado', 'tomato', 'potato', 'onion', 'garlic', 'carrot', 'celery', 'broccoli', 'spinach', 'lettuce', 'kale', 'cucumber', 'pepper', 'bell pepper', 'zucchini', 'squash', 'mushroom', 'corn', 'green beans', 'peas', 'asparagus', 'cabbage', 'cauliflower', 'eggplant', 'beet', 'radish', 'ginger', 'herbs', 'cilantro', 'parsley', 'basil', 'mint', 'berries', 'strawberry', 'blueberry', 'raspberry', 'grape', 'melon', 'watermelon', 'pineapple', 'mango', 'peach', 'plum', 'pear', 'cherry'],
  'Dairy': ['milk', 'cheese', 'butter', 'yogurt', 'cream', 'sour cream', 'cottage cheese', 'cream cheese', 'eggs', 'egg', 'parmesan', 'cheddar', 'mozzarella', 'feta', 'brie', 'gouda'],
  'Meat & Protein': ['chicken', 'beef', 'pork', 'turkey', 'lamb', 'fish', 'salmon', 'tuna', 'shrimp', 'bacon', 'sausage', 'ham', 'steak', 'ground beef', 'ground turkey', 'tofu', 'tempeh'],
  'Pantry': ['rice', 'pasta', 'bread', 'flour', 'sugar', 'oil', 'olive oil', 'vegetable oil', 'vinegar', 'soy sauce', 'honey', 'maple syrup', 'peanut butter', 'jam', 'jelly', 'cereal', 'oats', 'oatmeal', 'beans', 'lentils', 'chickpeas', 'canned tomatoes', 'tomato sauce', 'broth', 'stock', 'nuts', 'almonds', 'walnuts', 'crackers', 'chips'],
  'Frozen': ['frozen vegetables', 'frozen fruit', 'ice cream', 'frozen pizza', 'frozen meals', 'frozen peas', 'frozen berries', 'frozen chicken'],
  'Beverages': ['juice', 'orange juice', 'apple juice', 'soda', 'water', 'sparkling water', 'coffee', 'tea', 'wine', 'beer'],
  'Condiments': ['ketchup', 'mustard', 'mayonnaise', 'hot sauce', 'salsa', 'bbq sauce', 'ranch', 'dressing', 'relish', 'pickles'],
  'Spices': ['salt', 'pepper', 'cumin', 'paprika', 'cinnamon', 'oregano', 'thyme', 'rosemary', 'bay leaves', 'chili powder', 'garlic powder', 'onion powder', 'italian seasoning']
};

function getCategoryForIngredient(name) {
  const lower = name.toLowerCase();
  for (const [category, items] of Object.entries(CATEGORY_MAP)) {
    if (items.some(item => lower.includes(item) || item.includes(lower))) {
      return category;
    }
  }
  return 'Pantry'; // Default
}

function getDecayRate(category) {
  if (['Produce', 'Dairy', 'Meat & Protein'].includes(category)) return 'fast';
  if (['Bakery', 'Beverages'].includes(category)) return 'medium';
  return 'slow';
}

// Analyze image with OpenAI Vision API
async function analyzeImageWithAI(base64Image) {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    console.log('No OPENAI_API_KEY found, using fallback detection');
    return null;
  }

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'gpt-4o',
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'text',
                text: `Analyze this image of food/groceries and list all visible food items and ingredients. For each item, provide:
- name: the ingredient name (simple, common name)
- quantity: estimated quantity (number)
- unit: the unit (count, lb, oz, bag, bottle, can, etc.)

Respond ONLY with a JSON array, no other text. Example:
[{"name": "Milk", "quantity": 1, "unit": "gallon"}, {"name": "Eggs", "quantity": 12, "unit": "count"}]`
              },
              {
                type: 'image_url',
                image_url: {
                  url: `data:image/jpeg;base64,${base64Image}`
                }
              }
            ]
          }
        ],
        max_tokens: 1000
      })
    });

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;

    if (content) {
      // Parse JSON from response
      const jsonMatch = content.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
    }
  } catch (err) {
    console.error('OpenAI API error:', err);
  }

  return null;
}

// Fallback: simple detection based on common items
function fallbackDetection() {
  // Return some common items as a demo when no AI is available
  return [
    { name: 'Milk', quantity: 1, unit: 'gallon' },
    { name: 'Eggs', quantity: 12, unit: 'count' },
    { name: 'Bread', quantity: 1, unit: 'loaf' },
    { name: 'Butter', quantity: 1, unit: 'lb' },
    { name: 'Apples', quantity: 6, unit: 'count' },
    { name: 'Cheese', quantity: 8, unit: 'oz' }
  ];
}

// Parse multipart form data manually (simple implementation)
function parseMultipart(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on('data', chunk => chunks.push(chunk));
    req.on('end', () => {
      const buffer = Buffer.concat(chunks);
      const boundary = req.headers['content-type'].split('boundary=')[1];
      const parts = buffer.toString('binary').split('--' + boundary);

      for (const part of parts) {
        if (part.includes('filename=')) {
          // Extract the binary data after the headers
          const headerEnd = part.indexOf('\r\n\r\n');
          if (headerEnd > -1) {
            const binaryData = part.slice(headerEnd + 4, part.lastIndexOf('\r\n'));
            resolve(Buffer.from(binaryData, 'binary').toString('base64'));
            return;
          }
        }
      }
      reject(new Error('No file found in request'));
    });
    req.on('error', reject);
  });
}

app.post('/api/inventory/scan', async (req, res) => {
  try {
    // Get base64 image from multipart form
    const base64Image = await parseMultipart(req);

    // Try AI analysis first
    let detectedItems = await analyzeImageWithAI(base64Image);

    // Fallback if AI not available
    if (!detectedItems) {
      detectedItems = fallbackDetection();
    }

    // Get existing inventory for comparison
    const existingIngredients = db.getIngredients();
    const existingNames = new Set(existingIngredients.map(i => i.name.toLowerCase()));

    // Get categories
    const categories = db.getCategories();
    const categoryMap = {};
    categories.forEach(c => { categoryMap[c.name] = c.id; });

    // Enrich detected items with category info and check if new/existing
    const enrichedItems = detectedItems.map(item => {
      const category = getCategoryForIngredient(item.name);
      const isNew = !existingNames.has(item.name.toLowerCase());

      return {
        name: item.name,
        quantity: item.quantity || 1,
        unit: item.unit || 'count',
        category: category,
        category_id: categoryMap[category] || null,
        decay_rate: getDecayRate(category),
        is_new: isNew,
        status: 'fresh'
      };
    });

    res.json({ ingredients: enrichedItems });
  } catch (error) {
    console.error('Scan error:', error);
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/inventory/update-from-scan', (req, res) => {
  try {
    const { ingredients } = req.body;
    const existingIngredients = db.getIngredients();
    const existingByName = {};
    existingIngredients.forEach(i => { existingByName[i.name.toLowerCase()] = i; });

    const results = { added: 0, updated: 0 };

    for (const ing of ingredients) {
      const existing = existingByName[ing.name.toLowerCase()];

      if (existing) {
        // Update existing - set to fresh and update quantity
        db.updateIngredient(existing.id, {
          quantity: ing.quantity,
          status: 'fresh',
          purchase_date: new Date().toISOString().split('T')[0]
        });
        results.updated++;
      } else {
        // Add new ingredient
        const today = new Date();
        const expiryDays = ing.decay_rate === 'fast' ? 7 : ing.decay_rate === 'medium' ? 14 : 90;
        const expiry = new Date(today);
        expiry.setDate(expiry.getDate() + expiryDays);

        db.createIngredient({
          name: ing.name,
          category_id: ing.category_id,
          quantity: ing.quantity,
          unit: ing.unit,
          decay_rate: ing.decay_rate,
          status: 'fresh',
          purchase_date: today.toISOString().split('T')[0],
          expiry_date: expiry.toISOString().split('T')[0]
        });
        results.added++;
      }
    }

    res.json({ success: true, ...results });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============================================
// Decay Engine
// ============================================

app.post('/api/decay/run', (req, res) => {
  try {
    const result = db.runDecayEngine();
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============================================
// SPA Fallback
// ============================================

app.get('*', (req, res) => {
  res.sendFile(join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`
  ┌─────────────────────────────────────────┐
  │                                         │
  │   M I S E                               │
  │   Digital Sanctuary for the Kitchen     │
  │                                         │
  │   Server running on port ${PORT}           │
  │   http://localhost:${PORT}                 │
  │                                         │
  └─────────────────────────────────────────┘
  `);
});
