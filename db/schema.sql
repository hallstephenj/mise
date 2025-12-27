-- Mise Database Schema
-- "Ghost" Inventory System

-- Categories for ingredients
CREATE TABLE IF NOT EXISTS categories (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL UNIQUE,
  icon TEXT,
  sort_order INTEGER DEFAULT 0
);

-- Core ingredient inventory
CREATE TABLE IF NOT EXISTS ingredients (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  category_id INTEGER REFERENCES categories(id),
  quantity REAL NOT NULL DEFAULT 0,
  unit TEXT NOT NULL DEFAULT 'count',
  purchase_date TEXT,
  expiry_date TEXT,
  decay_rate TEXT CHECK(decay_rate IN ('fast', 'medium', 'slow')) DEFAULT 'medium',
  status TEXT CHECK(status IN ('fresh', 'use_soon', 'expired', 'out')) DEFAULT 'fresh',
  burn_rate_multiplier REAL DEFAULT 1.0,
  notes TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);

-- Recipes
CREATE TABLE IF NOT EXISTS recipes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  description TEXT,
  servings INTEGER DEFAULT 4,
  prep_time INTEGER, -- minutes
  cook_time INTEGER, -- minutes
  total_time INTEGER, -- minutes
  thaw_required INTEGER DEFAULT 0,
  instructions TEXT, -- JSON array of steps
  image_url TEXT,
  source TEXT,
  tags TEXT, -- JSON array
  favorited INTEGER DEFAULT 0,
  -- Rating scores (1-5 scale)
  effort_level INTEGER DEFAULT 3, -- 1=easy, 5=complex
  kid_score INTEGER DEFAULT 3, -- 1=kids hate it, 5=kids love it
  health_score INTEGER DEFAULT 3, -- 1=indulgent, 5=very healthy
  cost_score INTEGER DEFAULT 3, -- 1=cheap, 5=expensive
  leftover_score INTEGER DEFAULT 3, -- 1=bad leftovers, 5=great leftovers
  mess_level INTEGER DEFAULT 3, -- 1=minimal mess, 5=disaster kitchen
  popularity INTEGER DEFAULT 3, -- 1=niche, 5=crowd pleaser
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

-- Recipe ingredients (junction table)
CREATE TABLE IF NOT EXISTS recipe_ingredients (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  recipe_id INTEGER REFERENCES recipes(id) ON DELETE CASCADE,
  ingredient_name TEXT NOT NULL,
  amount REAL,
  unit TEXT,
  is_key_ingredient INTEGER DEFAULT 0,
  notes TEXT
);

-- Meal plan
CREATE TABLE IF NOT EXISTS meal_plan (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  recipe_id INTEGER REFERENCES recipes(id),
  meal_type TEXT CHECK(meal_type IN ('breakfast', 'lunch', 'dinner', 'snack')),
  planned_date TEXT NOT NULL,
  planned_time TEXT,
  servings INTEGER,
  notes TEXT,
  completed INTEGER DEFAULT 0,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

-- Shopping list
CREATE TABLE IF NOT EXISTS shopping_list (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ingredient_name TEXT NOT NULL,
  quantity REAL,
  unit TEXT,
  category_id INTEGER REFERENCES categories(id),
  checked INTEGER DEFAULT 0,
  added_from TEXT, -- 'manual', 'low_stock', 'recipe'
  recipe_id INTEGER REFERENCES recipes(id),
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

-- Consumption history (for burn rate calculation)
CREATE TABLE IF NOT EXISTS consumption_log (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ingredient_id INTEGER REFERENCES ingredients(id),
  quantity_used REAL,
  used_date TEXT DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_ingredients_category ON ingredients(category_id);
CREATE INDEX IF NOT EXISTS idx_ingredients_status ON ingredients(status);
CREATE INDEX IF NOT EXISTS idx_recipe_ingredients_recipe ON recipe_ingredients(recipe_id);
CREATE INDEX IF NOT EXISTS idx_meal_plan_date ON meal_plan(planned_date);
CREATE INDEX IF NOT EXISTS idx_shopping_list_checked ON shopping_list(checked);
