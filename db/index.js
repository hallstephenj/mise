import Database from 'better-sqlite3';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Initialize database
const db = new Database(join(__dirname, 'mise.db'));
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

// Run schema
const schema = readFileSync(join(__dirname, 'schema.sql'), 'utf-8');
db.exec(schema);

// Migration: Add favorited column if it doesn't exist
try {
  db.exec('ALTER TABLE recipes ADD COLUMN favorited INTEGER DEFAULT 0');
} catch (e) {
  // Column already exists
}

// Migration: Add rating columns
const ratingColumns = [
  'effort_level INTEGER DEFAULT 3',
  'kid_score INTEGER DEFAULT 3',
  'health_score INTEGER DEFAULT 3',
  'cost_score INTEGER DEFAULT 3',
  'leftover_score INTEGER DEFAULT 3',
  'mess_level INTEGER DEFAULT 3',
  'popularity INTEGER DEFAULT 3'
];

for (const col of ratingColumns) {
  try {
    db.exec(`ALTER TABLE recipes ADD COLUMN ${col}`);
  } catch (e) {
    // Column already exists
  }
}

// ============================================
// Category Functions
// ============================================

export function getCategories() {
  return db.prepare('SELECT * FROM categories ORDER BY sort_order, name').all();
}

export function createCategory(name, icon = null) {
  const stmt = db.prepare('INSERT INTO categories (name, icon) VALUES (?, ?)');
  return stmt.run(name, icon);
}

// ============================================
// Ingredient Functions
// ============================================

export function getIngredients(filters = {}) {
  let query = `
    SELECT i.*, c.name as category_name, c.icon as category_icon
    FROM ingredients i
    LEFT JOIN categories c ON i.category_id = c.id
    WHERE 1=1
  `;
  const params = [];

  if (filters.category_id) {
    query += ' AND i.category_id = ?';
    params.push(filters.category_id);
  }
  if (filters.status) {
    query += ' AND i.status = ?';
    params.push(filters.status);
  }
  if (filters.search) {
    query += ' AND i.name LIKE ?';
    params.push(`%${filters.search}%`);
  }

  query += ' ORDER BY c.sort_order, i.name';
  return db.prepare(query).all(...params);
}

export function getIngredientById(id) {
  return db.prepare(`
    SELECT i.*, c.name as category_name
    FROM ingredients i
    LEFT JOIN categories c ON i.category_id = c.id
    WHERE i.id = ?
  `).get(id);
}

export function createIngredient(data) {
  const stmt = db.prepare(`
    INSERT INTO ingredients (name, category_id, quantity, unit, purchase_date, expiry_date, decay_rate, status, notes)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const result = stmt.run(
    data.name,
    data.category_id || null,
    data.quantity || 0,
    data.unit || 'count',
    data.purchase_date || new Date().toISOString().split('T')[0],
    data.expiry_date || null,
    data.decay_rate || 'medium',
    data.status || 'fresh',
    data.notes || null
  );
  return getIngredientById(result.lastInsertRowid);
}

export function updateIngredient(id, data) {
  const fields = [];
  const params = [];

  for (const [key, value] of Object.entries(data)) {
    if (key !== 'id') {
      fields.push(`${key} = ?`);
      params.push(value);
    }
  }
  fields.push('updated_at = CURRENT_TIMESTAMP');
  params.push(id);

  const stmt = db.prepare(`UPDATE ingredients SET ${fields.join(', ')} WHERE id = ?`);
  stmt.run(...params);
  return getIngredientById(id);
}

export function deleteIngredient(id) {
  return db.prepare('DELETE FROM ingredients WHERE id = ?').run(id);
}

export function updateIngredientStatus(id, status) {
  return updateIngredient(id, { status });
}

// ============================================
// Recipe Functions
// ============================================

export function getRecipes(filters = {}) {
  let query = 'SELECT * FROM recipes WHERE 1=1';
  const params = [];

  if (filters.search) {
    query += ' AND (title LIKE ? OR description LIKE ?)';
    params.push(`%${filters.search}%`, `%${filters.search}%`);
  }
  if (filters.tag) {
    query += ' AND tags LIKE ?';
    params.push(`%${filters.tag}%`);
  }

  query += ' ORDER BY title';
  return db.prepare(query).all(...params);
}

export function getRecipeById(id) {
  const recipe = db.prepare('SELECT * FROM recipes WHERE id = ?').get(id);
  if (recipe) {
    recipe.ingredients = db.prepare('SELECT * FROM recipe_ingredients WHERE recipe_id = ?').all(id);
    if (recipe.instructions) {
      try { recipe.instructions = JSON.parse(recipe.instructions); } catch (e) { }
    }
    if (recipe.tags) {
      try { recipe.tags = JSON.parse(recipe.tags); } catch (e) { }
    }
  }
  return recipe;
}

export function createRecipe(data) {
  const stmt = db.prepare(`
    INSERT INTO recipes (title, description, servings, prep_time, cook_time, total_time, thaw_required, instructions, image_url, source, tags, effort_level, kid_score, health_score, cost_score, leftover_score, mess_level, popularity)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const result = stmt.run(
    data.title,
    data.description || null,
    data.servings || 4,
    data.prep_time || null,
    data.cook_time || null,
    data.total_time || (data.prep_time || 0) + (data.cook_time || 0),
    data.thaw_required ? 1 : 0,
    JSON.stringify(data.instructions || []),
    data.image_url || null,
    data.source || null,
    JSON.stringify(data.tags || []),
    data.effort_level || 3,
    data.kid_score || 3,
    data.health_score || 3,
    data.cost_score || 3,
    data.leftover_score || 3,
    data.mess_level || 3,
    data.popularity || 3
  );

  const recipeId = result.lastInsertRowid;

  // Insert ingredients
  if (data.ingredients && data.ingredients.length) {
    const ingredientStmt = db.prepare(`
      INSERT INTO recipe_ingredients (recipe_id, ingredient_name, amount, unit, is_key_ingredient, notes)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    for (const ing of data.ingredients) {
      ingredientStmt.run(recipeId, ing.name, ing.amount, ing.unit, ing.is_key_ingredient ? 1 : 0, ing.notes || null);
    }
  }

  return getRecipeById(recipeId);
}

export function deleteRecipe(id) {
  return db.prepare('DELETE FROM recipes WHERE id = ?').run(id);
}

export function toggleFavorite(id) {
  db.prepare('UPDATE recipes SET favorited = NOT favorited WHERE id = ?').run(id);
  return getRecipeById(id);
}

export function getFavorites() {
  return db.prepare('SELECT * FROM recipes WHERE favorited = 1 ORDER BY title').all();
}

// ============================================
// Reverse Cookbook - Recipe Matching
// ============================================

export function getRecipesByInventory(minCoverage = 0) {
  const inventory = getIngredients({ status: 'fresh' }).concat(getIngredients({ status: 'use_soon' }));
  const inventoryNames = new Set(inventory.map(i => i.name.toLowerCase()));

  const recipes = getRecipes();
  const scored = [];

  for (const recipe of recipes) {
    const fullRecipe = getRecipeById(recipe.id);
    if (!fullRecipe.ingredients || !fullRecipe.ingredients.length) continue;

    const keyIngredients = fullRecipe.ingredients.filter(i => i.is_key_ingredient);
    const allIngredients = fullRecipe.ingredients;

    let haveCount = 0;
    let haveKeyCount = 0;
    const missing = [];

    for (const ing of allIngredients) {
      const name = ing.ingredient_name.toLowerCase();
      // Simple fuzzy match - check if any inventory item contains this ingredient name or vice versa
      const found = [...inventoryNames].some(inv => inv.includes(name) || name.includes(inv));
      if (found) {
        haveCount++;
        if (ing.is_key_ingredient) haveKeyCount++;
      } else {
        missing.push(ing.ingredient_name);
      }
    }

    const coverageScore = allIngredients.length > 0 ? (haveCount / allIngredients.length) * 100 : 0;
    const keyCoverage = keyIngredients.length > 0 ? (haveKeyCount / keyIngredients.length) * 100 : 100;

    // Only include recipes that meet minimum coverage
    if (coverageScore >= minCoverage) {
      scored.push({
        ...fullRecipe,
        coverage_score: Math.round(coverageScore),
        key_coverage: Math.round(keyCoverage),
        missing_ingredients: missing,
        missing_count: missing.length
      });
    }
  }

  // Sort: favorites first (with >50% coverage), then by coverage score descending
  return scored.sort((a, b) => {
    // Favorites with good coverage come first
    const aFavBonus = a.favorited && a.coverage_score >= 50 ? 1000 : 0;
    const bFavBonus = b.favorited && b.coverage_score >= 50 ? 1000 : 0;

    // Calculate final score
    const aScore = a.coverage_score + aFavBonus;
    const bScore = b.coverage_score + bFavBonus;

    return bScore - aScore;
  });
}

// ============================================
// Meal Plan Functions
// ============================================

export function getMealPlan(startDate, endDate) {
  return db.prepare(`
    SELECT mp.*, r.title as recipe_title, r.prep_time, r.cook_time, r.image_url
    FROM meal_plan mp
    LEFT JOIN recipes r ON mp.recipe_id = r.id
    WHERE mp.planned_date >= ? AND mp.planned_date <= ?
    ORDER BY mp.planned_date,
      CASE mp.meal_type
        WHEN 'breakfast' THEN 1
        WHEN 'lunch' THEN 2
        WHEN 'dinner' THEN 3
        WHEN 'snack' THEN 4
      END
  `).all(startDate, endDate);
}

export function addToMealPlan(data) {
  const stmt = db.prepare(`
    INSERT INTO meal_plan (recipe_id, meal_type, planned_date, planned_time, servings, notes)
    VALUES (?, ?, ?, ?, ?, ?)
  `);
  return stmt.run(data.recipe_id, data.meal_type, data.planned_date, data.planned_time || null, data.servings || null, data.notes || null);
}

export function updateMealPlan(id, data) {
  const fields = [];
  const params = [];
  for (const [key, value] of Object.entries(data)) {
    if (key !== 'id') {
      fields.push(`${key} = ?`);
      params.push(value);
    }
  }
  params.push(id);
  return db.prepare(`UPDATE meal_plan SET ${fields.join(', ')} WHERE id = ?`).run(...params);
}

export function deleteMealPlan(id) {
  return db.prepare('DELETE FROM meal_plan WHERE id = ?').run(id);
}

// ============================================
// Shopping List Functions
// ============================================

export function getShoppingList() {
  return db.prepare(`
    SELECT sl.*, c.name as category_name
    FROM shopping_list sl
    LEFT JOIN categories c ON sl.category_id = c.id
    ORDER BY sl.checked, c.sort_order, sl.ingredient_name
  `).all();
}

export function addToShoppingList(data) {
  const stmt = db.prepare(`
    INSERT INTO shopping_list (ingredient_name, quantity, unit, category_id, added_from, recipe_id)
    VALUES (?, ?, ?, ?, ?, ?)
  `);
  return stmt.run(data.ingredient_name, data.quantity, data.unit, data.category_id || null, data.added_from || 'manual', data.recipe_id || null);
}

export function toggleShoppingItem(id) {
  return db.prepare('UPDATE shopping_list SET checked = NOT checked WHERE id = ?').run(id);
}

export function deleteShoppingItem(id) {
  return db.prepare('DELETE FROM shopping_list WHERE id = ?').run(id);
}

export function clearCheckedItems() {
  return db.prepare('DELETE FROM shopping_list WHERE checked = 1').run();
}

// ============================================
// Decay Engine - Status Updates
// ============================================

export function runDecayEngine() {
  const today = new Date().toISOString().split('T')[0];

  // Update to 'use_soon' - items expiring within 3 days
  db.prepare(`
    UPDATE ingredients
    SET status = 'use_soon', updated_at = CURRENT_TIMESTAMP
    WHERE status = 'fresh'
      AND expiry_date IS NOT NULL
      AND date(expiry_date) <= date(?, '+3 days')
      AND date(expiry_date) > date(?)
  `).run(today, today);

  // Update to 'expired' - past expiry date
  db.prepare(`
    UPDATE ingredients
    SET status = 'expired', updated_at = CURRENT_TIMESTAMP
    WHERE status IN ('fresh', 'use_soon')
      AND expiry_date IS NOT NULL
      AND date(expiry_date) < date(?)
  `).run(today);

  return {
    use_soon: getIngredients({ status: 'use_soon' }),
    expired: getIngredients({ status: 'expired' })
  };
}

// ============================================
// Dashboard Stats
// ============================================

export function getDashboardStats() {
  const ingredients = db.prepare('SELECT status, COUNT(*) as count FROM ingredients GROUP BY status').all();
  const recipeCount = db.prepare('SELECT COUNT(*) as count FROM recipes').get();
  const upcomingMeals = db.prepare(`
    SELECT COUNT(*) as count FROM meal_plan
    WHERE planned_date >= date('now') AND planned_date <= date('now', '+7 days')
  `).get();
  const shoppingCount = db.prepare('SELECT COUNT(*) as count FROM shopping_list WHERE checked = 0').get();

  const statusCounts = { fresh: 0, use_soon: 0, expired: 0, out: 0 };
  ingredients.forEach(row => { statusCounts[row.status] = row.count; });

  return {
    inventory: statusCounts,
    total_ingredients: Object.values(statusCounts).reduce((a, b) => a + b, 0),
    recipes: recipeCount.count,
    upcoming_meals: upcomingMeals.count,
    shopping_items: shoppingCount.count
  };
}

export default db;
