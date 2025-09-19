const express = require('express');
const cors = require('cors');
const fs = require('fs');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const dataPath = path.join(__dirname, 'data', 'recipes.json');

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Helper function to read recipes
function readRecipes() {
  try {
    const data = fs.readFileSync(dataPath, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    return [];
  }
}

// Helper function to write recipes
function writeRecipes(recipes) {
  fs.writeFileSync(dataPath, JSON.stringify(recipes, null, 2));
}

// GET all recipes
app.get('/api/recipes', (req, res) => {
  const recipes = readRecipes();
  res.json(recipes);
});

// POST a new recipe
app.post('/api/recipes', (req, res) => {
  const { title, ingredients, instructions, cookTime, difficulty } = req.body;

  // Validate required fields
  if (!title || !ingredients || !instructions) {
    return res.status(400).json({ error: 'Title, ingredients, and instructions are required.' });
  }

  const recipes = readRecipes();
  const newRecipe = {
    id: Date.now(),
    title,
    ingredients,
    instructions,
    cookTime: cookTime || '',
    difficulty: difficulty || 'medium',
  };

  recipes.push(newRecipe);
  writeRecipes(recipes);

  res.status(201).json(newRecipe);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
