require("dotenv").config();

const path = require("path");
const express = require("express");
const mongoose = require("mongoose");
const petRoutes = require("./routes/petRoutes");

const app = express();
const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/pet-monio";

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "..", "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "..", "public")));

app.use("/", petRoutes);

mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log("MongoDB podłączone");
    app.listen(PORT, () => console.log(`Serwer działa: http://localhost:${PORT}`));
  })
  .catch((error) => {
    console.error("Błąd połączenia z MongoDB:", error.message);
  });
