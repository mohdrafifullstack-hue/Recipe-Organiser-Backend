const mongoose = require("mongoose");

const recipeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      require: true,
    },
    ingredients: {
      type: String,
      require: true,
    },
    instructions: [
      {
        type: String,
        require: true,
      },
    ],
    cuisineType: {
      type: String,
      require: true,
    },
    imageUrl: {
      type: String,
      require: true,
    },
  },
  { timestamps: true }
);

const Recipe = mongoose.model("Recipe", recipeSchema);

module.exports = Recipe;
