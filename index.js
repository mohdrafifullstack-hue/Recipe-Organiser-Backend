const express = require("express");
const app = express();
const cors = require("cors");
app.use(express.json());
app.use(cors());
require("dotenv").config();
const { inititalizeDatabase } = require("./db.connect/db.connect");
inititalizeDatabase();

const recipeRoutes = require("./routes/recipe.routes");

app.use("/", recipeRoutes);

app.get("/", (req, res) => {
  res.send("Hello World");
});

const PORT_ENV = process.env.PORT || 5000;
app.listen(PORT_ENV, () => {
    console.log(`Server running on ${PORT_ENV}`);
})
