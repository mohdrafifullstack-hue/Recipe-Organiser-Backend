const Recipe = require("../models/recipe.model");

const recipe = async (req, res) => {
  try {
    const { name, ingredients, instructions, cuisineType, imageUrl } = req.body;
    if (!name || !ingredients || !instructions || !cuisineType || !imageUrl) {
      res.status(400).json({ error: "All fields are required" });
    }

    const recipe = new Recipe({ name, ingredients, instructions, cuisineType, imageUrl });
    await recipe.save();
    res.status(201).json({ message: "Recipe created successfully" });
  } catch (error) {
    console.error(`Error message ${error}`);
    res.status(500).json({ error: "Server error while create recipe" });
  }
};

const getRecipeList = async (req, res) => {
  try {
    const recipe = await Recipe.find();
    res.status(201).json(recipe);
  } catch (error) {
    res.status(500).json({ error: "Server Error while fetching recipe" });
  }
};

const recipeDelete = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      res.status(400).json({ error: "ID does not exist." });
    }
    const recipe = await Recipe.findByIdAndDelete(id);
    if (recipe) {
      res.status(201).json({ message: "Recipe delete successfully." });
    }
  } catch (error) {
    res.status(500).json({ error: "Server error while delete recipe" });
  }
};

const searchRecipe = async (req, res) => {
  try {
    const { name } = req.query;
    if (!name || name === "") {
      return res.status(400).json({ error: "Recipe name is required" });
    }

    const recipe = await Recipe.find({ name: { $regex: name, $options: "i" } });
    res
      .status(201)
      .json({ message: "Recipe search by name successfull", recipe });
  } catch (error) {
    console.error("Error message: ", error);
    res.status(500).json({ error: "Srever error while recipe search by name" });
  }
};

module.exports = { recipe, getRecipeList, recipeDelete, searchRecipe };
