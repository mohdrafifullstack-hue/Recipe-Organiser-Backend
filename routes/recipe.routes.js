const express = require("express");
const router = express.Router();
const { recipe, getRecipeList, recipeDelete, searchRecipe } = require("../controller/recipe.controller");

router.post("/recipe", recipe);
router.get("/recipe", getRecipeList);
router.delete("/recipe/:id", recipeDelete);
router.get("/recipe/search", searchRecipe)

module.exports = router;
